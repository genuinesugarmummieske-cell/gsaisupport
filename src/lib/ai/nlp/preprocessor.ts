// GS AI — Text Preprocessor
// Tokenization, normalization, stopword removal

const STOPWORDS = new Set([
    'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
    'should', 'may', 'might', 'shall', 'can', 'need', 'dare', 'ought',
    'used', 'to', 'of', 'in', 'for', 'on', 'with', 'at', 'by', 'from',
    'as', 'into', 'through', 'during', 'before', 'after', 'above', 'below',
    'between', 'out', 'off', 'over', 'under', 'again', 'further', 'then',
    'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'each',
    'every', 'both', 'few', 'more', 'most', 'other', 'some', 'such', 'no',
    'nor', 'not', 'only', 'own', 'same', 'so', 'than', 'too', 'very',
    'just', 'because', 'but', 'and', 'or', 'if', 'while', 'that', 'this',
    'these', 'those', 'am', 'it', 'its', 'i', 'me', 'my', 'myself', 'we',
    'our', 'ours', 'you', 'your', 'yours', 'he', 'him', 'his', 'she', 'her',
    'hers', 'they', 'them', 'their', 'what', 'which', 'who', 'whom',
    'up', 'about', 'also', 'really', 'please', 'thanks', 'thank',
]);

export interface ProcessedText {
    original: string;
    normalized: string;
    tokens: string[];
    keywords: string[];
    bigrams: string[];
    length: number;
    questionType: 'what' | 'how' | 'where' | 'when' | 'why' | 'who' | 'which' | 'can' | 'do' | 'is' | 'none';
    sentiment: 'positive' | 'negative' | 'neutral';
}

export function preprocess(text: string): ProcessedText {
    const original = text.trim();
    const normalized = original
        .toLowerCase()
        .replace(/['']/g, "'")
        .replace(/[""]/g, '"')
        .replace(/[^\w\s'?!.,@-]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    const tokens = normalized
        .replace(/[?!.,]/g, '')
        .split(' ')
        .filter(t => t.length > 0);

    const keywords = tokens.filter(t => !STOPWORDS.has(t) && t.length > 1);

    // Generate bigrams for better phrase matching
    const bigrams: string[] = [];
    for (let i = 0; i < keywords.length - 1; i++) {
        bigrams.push(`${keywords[i]} ${keywords[i + 1]}`);
    }

    // Detect question type
    const questionType = detectQuestionType(normalized);

    // Basic sentiment
    const sentiment = detectSentiment(normalized, tokens);

    return { original, normalized, tokens, keywords, bigrams, length: tokens.length, questionType, sentiment };
}

function detectQuestionType(text: string): ProcessedText['questionType'] {
    if (/^what\b/.test(text) || /what[\s?]/.test(text)) return 'what';
    if (/^how\b/.test(text) || /how[\s?]/.test(text)) return 'how';
    if (/^where\b/.test(text) || /where[\s?]/.test(text)) return 'where';
    if (/^when\b/.test(text) || /when[\s?]/.test(text)) return 'when';
    if (/^why\b/.test(text) || /why[\s?]/.test(text)) return 'why';
    if (/^who\b/.test(text) || /who[\s?]/.test(text)) return 'who';
    if (/^which\b/.test(text) || /which[\s?]/.test(text)) return 'which';
    if (/^(can|could)\b/.test(text)) return 'can';
    if (/^(do|does|did)\b/.test(text)) return 'do';
    if (/^(is|are|am|was|were)\b/.test(text)) return 'is';
    return 'none';
}

const POSITIVE_WORDS = new Set(['good', 'great', 'awesome', 'love', 'amazing', 'wonderful', 'happy', 'excellent', 'fantastic', 'nice', 'perfect', 'best', 'helpful', 'beautiful', 'genuine', 'real', 'safe', 'trust', 'verified']);
const NEGATIVE_WORDS = new Set(['bad', 'terrible', 'hate', 'scam', 'fake', 'fraud', 'awful', 'horrible', 'worst', 'dangerous', 'spam', 'cheat', 'lie', 'steal', 'abuse', 'threat', 'unsafe', 'suspicious', 'report', 'block']);

function detectSentiment(text: string, tokens: string[]): ProcessedText['sentiment'] {
    let score = 0;
    for (const token of tokens) {
        if (POSITIVE_WORDS.has(token)) score++;
        if (NEGATIVE_WORDS.has(token)) score--;
    }
    if (score > 0) return 'positive';
    if (score < 0) return 'negative';
    return 'neutral';
}

export function cosineSimilarity(a: number[], b: number[]): number {
    if (a.length !== b.length) return 0;
    let dotProduct = 0, magA = 0, magB = 0;
    for (let i = 0; i < a.length; i++) {
        dotProduct += a[i] * b[i];
        magA += a[i] * a[i];
        magB += b[i] * b[i];
    }
    const magnitude = Math.sqrt(magA) * Math.sqrt(magB);
    return magnitude === 0 ? 0 : dotProduct / magnitude;
}
