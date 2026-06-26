// GS AI — Main AI Engine Orchestrator
// Ties together all NLP components into a single processing pipeline

import { preprocess, type ProcessedText } from './nlp/preprocessor';
import { classifyIntent, type Intent } from './nlp/intent-classifier';
import { extractEntities, type ExtractedEntities } from './nlp/entity-extractor';
import { generateResponse, type GeneratedResponse } from './nlp/response-generator';
import { findBestTrainingMatch } from './training-data';
import {
    buildImageDisclaimerResponse,
    buildOffTopicResponse,
    enrichGsResponse,
    isImageUpload,
    isLikelyGsTopic,
    normalizeGsModel,
    type GsModelId,
} from './gs-policy';

export interface ConversationMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    metadata?: {
        intent?: Intent;
        confidence?: number;
        entities?: ExtractedEntities;
        processingTimeMs?: number;
    };
}

export interface AIResponse {
    response: string;
    intent: Intent;
    confidence: number;
    entities: ExtractedEntities;
    processed: ProcessedText;
    sources: { id: string; title: string; category: string }[];
    processingTimeMs: number;
}

export interface ProcessOptions {
    model?: string;
    userName?: string;
    fileName?: string;
    history?: { role: 'user' | 'assistant'; content: string }[];
    userMemories?: { key: string; value: string }[];
    dbKnowledge?: string;
    trustScore?: number;
}

// In-memory conversation store (per session)
const conversationStore = new Map<string, ConversationMessage[]>();

export function processMessage(
    message: string,
    conversationId?: string,
    options: ProcessOptions = {},
): AIResponse {
    const startTime = Date.now();
    const model = normalizeGsModel(options.model);

    // Step 1: Detect if this is a document analysis request
    const isDocumentAnalysis = message.startsWith('[Document:');
    const isImage = isImageUpload(options.fileName);

    // Step 2: Preprocess the text
    const processed = preprocess(message);
    processed.original = message;

    if (isImage) {
        return quickResponse(
            buildImageDisclaimerResponse(),
            'photo_tips',
            processed,
            startTime,
            message,
            conversationId,
            model,
            options
        );
    }

    if (!isDocumentAnalysis && !isLikelyGsTopic(message)) {
        return quickResponse(
            buildOffTopicResponse(),
            'unknown',
            processed,
            startTime,
            message,
            conversationId,
            model,
            options
        );
    }

    // Step 3: Try training data first (for non-document queries)
    if (!isDocumentAnalysis) {
        const trainingMatch = findBestTrainingMatch(message);
        if (trainingMatch && trainingMatch.confidence >= 0.4) {
            const entities = extractEntities(processed.normalized, processed.tokens);
            const processingTimeMs = Date.now() - startTime;

            const shapedAnswer = enrichGsResponse(trainingMatch.answer, model, { userName: options.userName, userMessage: message, userMemories: options.userMemories, dbKnowledge: options.dbKnowledge, trustScore: options.trustScore });

            // Store conversation
            if (conversationId) {
                storeConversation(conversationId, message, shapedAnswer, trainingMatch.intent as Intent, trainingMatch.confidence, entities);
            }

            return {
                response: shapedAnswer,
                intent: trainingMatch.intent as Intent,
                confidence: trainingMatch.confidence,
                entities,
                processed,
                sources: [{ id: 'training', title: 'GS AI Training Data', category: 'knowledge' }],
                processingTimeMs,
            };
        }
    }

    // Step 4: Classify intent (force document_analysis if file detected)
    let intent: Intent;
    let confidence: number;

    if (isDocumentAnalysis) {
        intent = 'document_analysis';
        confidence = 1.0;
    } else {
        const result = classifyIntent(
            processed.normalized,
            processed.keywords,
            processed.bigrams
        );
        intent = result.intent;
        confidence = result.confidence;
    }

    // Step 5: Extract entities
    const entities = extractEntities(processed.normalized, processed.tokens);

    // Step 6: Get conversation history
    const memoryHistory = conversationId ? (conversationStore.get(conversationId) || []) : [];
    const dbHistory = options.history || [];
    const history = [...dbHistory, ...memoryHistory.map(m => ({ role: m.role, content: m.content }))].slice(-20);

    // Step 7: Generate response using NLP pipeline
    const result = generateResponse(
        processed,
        intent,
        confidence,
        entities,
        history
    );
    let generatedText = result.text;
    if (options.dbKnowledge && confidence < 0.75 && model !== 'owner-4.1') {
        const excerpt = options.dbKnowledge.slice(0, model === 'gs-5.2' ? 1200 : 650);
        generatedText += `\n\nFrom Admin-added GS knowledge:\n${excerpt}`;
    }

    const finalText = enrichGsResponse(generatedText, model, { userName: options.userName, isDocument: isDocumentAnalysis, userMessage: message, userMemories: options.userMemories, dbKnowledge: options.dbKnowledge, trustScore: options.trustScore });

    // Step 8: Store conversation
    if (conversationId) {
        storeConversation(conversationId, message, finalText, intent, confidence, entities);
    }

    const processingTimeMs = Date.now() - startTime;

    return {
        response: finalText,
        intent: result.intent,
        confidence: result.confidence,
        entities: result.entities,
        processed,
        sources: result.sources.map(s => ({
            id: s.id,
            title: s.title,
            category: s.category,
        })),
        processingTimeMs,
    };
}

function quickResponse(
    response: string,
    intent: Intent,
    processed: ProcessedText,
    startTime: number,
    userMessage: string,
    conversationId: string | undefined,
    model: GsModelId,
    options: ProcessOptions
): AIResponse {
    const entities = extractEntities(processed.normalized, processed.tokens);
    const text = enrichGsResponse(response, model, { userName: options.userName, userMessage: userMessage, userMemories: options.userMemories, dbKnowledge: options.dbKnowledge, trustScore: options.trustScore });
    if (conversationId) {
        storeConversation(conversationId, userMessage, text, intent, 1, entities);
    }
    return {
        response: text,
        intent,
        confidence: 1,
        entities,
        processed,
        sources: [{ id: 'gs-policy', title: 'GS AI Topic Policy', category: 'guardrail' }],
        processingTimeMs: Date.now() - startTime,
    };
}

// Helper: store conversation messages in memory
function storeConversation(
    conversationId: string,
    userMessage: string,
    assistantResponse: string,
    intent: Intent,
    confidence: number,
    entities: ExtractedEntities
) {
    if (!conversationStore.has(conversationId)) {
        conversationStore.set(conversationId, []);
    }
    const store = conversationStore.get(conversationId)!;
    store.push({
        role: 'user',
        content: userMessage,
        timestamp: new Date(),
        metadata: { intent, confidence, entities },
    });
    store.push({
        role: 'assistant',
        content: assistantResponse,
        timestamp: new Date(),
    });
    // Keep max 50 messages per conversation in memory
    if (store.length > 50) {
        conversationStore.set(conversationId, store.slice(-50));
    }
}

export function getConversationHistory(conversationId: string): ConversationMessage[] {
    return conversationStore.get(conversationId) || [];
}

export function clearConversation(conversationId: string): void {
    conversationStore.delete(conversationId);
}

export function getActiveConversations(): string[] {
    return Array.from(conversationStore.keys());
}
