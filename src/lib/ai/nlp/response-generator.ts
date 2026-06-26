// GS AI — Response Generator
// Generates natural, varied, personality-rich responses using knowledge + templates

import { type Intent } from './intent-classifier';
import { type ExtractedEntities } from './entity-extractor';
import { type KnowledgeArticle, searchKnowledge, getKnowledgeStats } from '../knowledge/knowledge-base';
import { type ProcessedText } from './preprocessor';

function pickRandom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
}

function formatList(items: string[], conjunction: string = 'and'): string {
    if (items.length === 0) return '';
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} ${conjunction} ${items[1]}`;
    return `${items.slice(0, -1).join(', ')}, ${conjunction} ${items[items.length - 1]}`;
}

// Personality prefixes for royal tone
const PERSONALITY_PREFIXES = [
    '', '', '', // Empty more often for naturalness
    'Great question. ',
    'That\'s an important topic. ',
    'I\'m glad you asked about this. ',
    'Absolutely. ',
    'Let me help you with that. ',
    'Here\'s what I can tell you. ',
    'This is something I know well. ',
];

const GREETING_RESPONSES = [
    `Hello! Welcome to **GS AI** — the world's premier sugar dating intelligence platform, powered by Admin Mary G since 2018.\n\nI can assist you with:\n• Finding sugar mummies or sugar daddies in 50+ countries\n• Connection fees and how to get connected\n• Safety tips and scam prevention\n• Profile optimization advice\n• Relationship guidance\n\nAdmin Mary G is available on WhatsApp (+254 738 871 048) and Telegram (@GSADMINMARYGAGENCY).\n\nHow can I help you today?`,
    `Hi there! I'm GS AI, your trusted sugar dating assistant — built by the team at genuinesugarmummies.com and genuinesugarmummies.co.ke.\n\nI can help with:\n• Sugar dating in any country worldwide\n• Connection fees and pricing\n• How to create an attractive profile\n• Safety and scam prevention\n• Getting connected through Admin Mary G\n\nWhat would you like to know?`,
    `Welcome! I'm **GS AI** — the world's first AI dedicated to sugar mummy and sugar daddy dating intelligence, trusted since 2018.\n\nI'm equipped with knowledge about:\n• Sugar dating in over 50 countries (with local currency pricing)\n• Safety protocols and scam detection\n• Profile and messaging strategies\n• Connection process through Admin Mary G\n\nHow may I assist you today?`,
];

const FAREWELL_RESPONSES = [
    'Thank you for chatting with me! Remember to stay safe and genuine in your sugar dating journey. Feel free to return anytime you need guidance. Take care!',
    'Goodbye! I hope I was helpful. Remember — safety first, always verify before trusting, and be authentic. See you next time!',
    'It was great assisting you. Stay safe out there and don\'t hesitate to come back whenever you need advice. Until next time!',
];

const THANKS_RESPONSES = [
    'You\'re welcome! I\'m always here to help. If you have any more questions about sugar dating, safety, or anything else, feel free to ask anytime.',
    'Happy to help! If there\'s anything else you\'d like to know about sugar dating, profile tips, or safety — just ask.',
    'My pleasure! Remember, I\'m here 24/7 to assist you with any sugar dating questions or concerns.',
];

const IDENTITY_RESPONSES = [
    `I am **GS AI** — the world's first AI system dedicated exclusively to sugar mummy and sugar daddy dating intelligence.\n\n**About Me:**\n• Built from the ground up as an independent AI (no external APIs)\n• Trained on comprehensive sugar dating knowledge across 50+ countries\n• Equipped with intent understanding, entity recognition, and contextual responses\n• Designed to provide safety guidance, matchmaking advice, and platform support\n\n**My Capabilities:**\n• Answer questions about sugar dating in any country\n• Provide safety tips and scam prevention advice\n• Help optimize profiles and messaging strategies\n• Offer relationship guidance and etiquette tips\n• Support platform navigation and API usage\n\n**Platform:** genuinesugarmummies.com\n\nI'm here to serve you. What would you like to know?`,
];

const EMOTIONAL_SUPPORT_RESPONSES = [
    `I understand how you're feeling, and I want you to know that your feelings are completely valid. Here are some things to remember:\n\n**You Are Worthy:** Everyone deserves genuine connection, companionship, and respect. Your worth isn't determined by your relationship status.\n\n**It Takes Time:** Finding the right match is a journey. The best connections happen when you're being your authentic self.\n\n**Tips to Stay Positive:**\n• Focus on self-improvement — it naturally attracts the right people\n• Don't compare your journey to others\n• Take breaks from dating when it feels overwhelming\n• Invest in your hobbies, health, and friendships\n• Remember that rejection is redirection\n\nYou have unique qualities that will attract the right person. Stay patient, stay genuine, and the right connection will come. I'm here if you need to talk more.`,
];

export interface GeneratedResponse {
    text: string;
    sources: KnowledgeArticle[];
    intent: Intent;
    confidence: number;
    entities: ExtractedEntities;
}

export function generateResponse(
    processed: ProcessedText,
    intent: Intent,
    confidence: number,
    entities: ExtractedEntities,
    conversationHistory: { role: string; content: string }[] = []
): GeneratedResponse {
    let text = '';
    let sources: KnowledgeArticle[] = [];

    switch (intent) {
        case 'greeting':
            text = pickRandom(GREETING_RESPONSES);
            break;

        case 'farewell':
            text = pickRandom(FAREWELL_RESPONSES);
            break;

        case 'thanks':
            text = pickRandom(THANKS_RESPONSES);
            break;

        case 'who_are_you':
        case 'identity':
            text = pickRandom(IDENTITY_RESPONSES);
            break;

        case 'ai_capabilities':
            text = generateCapabilitiesResponse();
            break;

        case 'search_sugar_mummy':
            text = generateSearchResponse('sugar mummy', entities);
            sources = searchKnowledge(processed.normalized, processed.keywords, 3);
            break;

        case 'search_sugar_daddy':
            text = generateSearchResponse('sugar daddy', entities);
            sources = searchKnowledge(processed.normalized, processed.keywords, 3);
            break;

        case 'search_general':
            text = generateGeneralSearchResponse(entities);
            sources = searchKnowledge(processed.normalized, processed.keywords, 3);
            break;

        case 'country_query':
        case 'city_query':
        case 'trending_locations':
            sources = searchKnowledge(processed.normalized, processed.keywords, 5);
            text = generateLocationResponse(entities, sources);
            break;

        case 'safety_question':
        case 'online_safety':
            sources = searchKnowledge('safety protect secure', ['safe', 'safety', 'protect'], 3);
            text = generateKnowledgeResponse(processed, sources, 'safety');
            break;

        case 'scam_report':
        case 'scam_prevention':
        case 'red_flags':
            sources = searchKnowledge('scam fraud fake prevent', ['scam', 'fraud', 'fake', 'red', 'flags'], 3);
            text = generateKnowledgeResponse(processed, sources, 'scam prevention');
            break;

        case 'profile_help':
        case 'photo_tips':
            sources = searchKnowledge('profile photo tips attractive', ['profile', 'photo', 'tips'], 3);
            text = generateKnowledgeResponse(processed, sources, 'profile optimization');
            break;

        case 'first_message_help':
        case 'communication_tips':
            sources = searchKnowledge('message communication tips', ['message', 'communication', 'tips'], 3);
            text = generateKnowledgeResponse(processed, sources, 'communication');
            break;

        case 'relationship_advice':
        case 'dating_tips':
        case 'arrangement_advice':
            sources = searchKnowledge('relationship advice dating arrangement', ['relationship', 'advice', 'dating', 'arrangement'], 3);
            text = generateKnowledgeResponse(processed, sources, 'relationship advice');
            break;

        case 'meeting_advice':
            sources = searchKnowledge('meeting first date safety', ['meeting', 'first', 'date', 'safety'], 3);
            text = generateKnowledgeResponse(processed, sources, 'meeting safety');
            break;

        case 'verification_question':
            sources = searchKnowledge('verification verified process', ['verify', 'verification', 'badge'], 2);
            text = generateKnowledgeResponse(processed, sources, 'verification');
            break;

        case 'platform_rules':
            sources = searchKnowledge('rules policy guidelines', ['rules', 'policy', 'guidelines'], 2);
            text = generateKnowledgeResponse(processed, sources, 'platform rules');
            break;

        case 'registration_help':
        case 'how_it_works':
            sources = searchKnowledge('register getting started how works', ['register', 'started', 'how', 'works'], 3);
            text = generateKnowledgeResponse(processed, sources, 'getting started');
            break;

        case 'sugar_dating_explain':
            sources = searchKnowledge('what is sugar dating explain', ['sugar', 'dating', 'explain', 'definition'], 3);
            text = generateKnowledgeResponse(processed, sources, 'sugar dating');
            break;

        case 'success_stories':
            text = generateSuccessStoriesResponse();
            break;

        case 'legal_question':
            sources = searchKnowledge('legal law regulation', ['legal', 'law', 'regulation'], 2);
            text = generateKnowledgeResponse(processed, sources, 'legal considerations');
            break;

        case 'privacy_concern':
            sources = searchKnowledge('privacy data information', ['privacy', 'data', 'information'], 2);
            text = generateKnowledgeResponse(processed, sources, 'privacy');
            break;

        case 'emotional_support':
        case 'confidence_boost':
            text = pickRandom(EMOTIONAL_SUPPORT_RESPONSES);
            break;

        case 'payment_question':
        case 'subscription_info':
            text = generatePaymentResponse();
            break;

        case 'api_question':
            sources = searchKnowledge('api developer integration', ['api', 'developer', 'key'], 2);
            text = generateKnowledgeResponse(processed, sources, 'API');
            break;

        case 'complaint':
            text = generateComplaintResponse();
            break;

        case 'feedback':
            text = `Thank you for your feedback! We truly value input from our community members. Your suggestions help us improve the platform for everyone.\n\nIf you have specific ideas for improvement, please share them, and I'll make sure they're noted. You can also contact our admin team directly through the Contact Admin option in your dashboard.`;
            break;

        case 'contact_admin':
            text = `**Contact Admin Mary G — Available 7 Days a Week**\n\nAdmin Mary G is the founder and trusted administrator of Genuine Sugar Mummies, operating since 2018.\n\n**Direct Contact Methods:**\n• **WhatsApp:** +254 738 871 048\n• **Telegram:** @GSADMINMARYGAGENCY\n• **Website Contact:** genuinesugarmummies.co.ke/contact-us\n• **Submit Query:** genuinesugarmummies.co.ke/submit-query\n\n**Operating Hours:** 8:00 AM – 10:00 PM (EAT — East Africa Time), 7 days a week\n\n**What Mary Can Help With:**\n• Getting connected with sugar mummies or sugar daddies\n• Payment and connection fee questions\n• Profile verification\n• Resolving issues with connections\n• General inquiries\n\n**Why Trust Admin Mary G?**\nMary has been serving thousands of clients since 2018 with a proven track record of genuine, safe connections. She personally vets every connection to ensure quality and authenticity. Reach out with confidence!`;
            break;

        case 'report_user':
            text = `To report a user:\n\n1. **Quick Report:** Go to the user's profile and click the report button\n2. **Detailed Report:** Contact admin through your dashboard with:\n   • The user's profile name/ID\n   • What happened (scam attempt, harassment, fake profile, etc.)\n   • Any screenshots or evidence\n\n**What happens next:**\n• Our AI system reviews the report immediately\n• The user's trust score is adjusted\n• Admin Mary is notified for serious violations\n• The reported user may be suspended or banned\n\nYour report is confidential and helps keep the community safe.`;
            break;

        case 'statistics':
            text = generateStatisticsResponse();
            break;

        case 'age_preference':
            text = generateAgeResponse(entities);
            break;

        case 'document_analysis':
            text = generateDocumentAnalysisResponse(processed);
            break;

        case 'connection_request':
            text = generateConnectionRequestResponse(entities);
            break;

        case 'technical_help':
        case 'account_issue':
            text = `I'm here to help with technical issues. Here are solutions to common problems:\n\n**Can't Log In:**\n• Reset your password through the forgot password link\n• Clear your browser cache and cookies\n• Try a different browser\n\n**Account Locked:**\n• Accounts may be temporarily locked after too many failed login attempts\n• Wait 30 minutes and try again\n• Contact admin@genuinesugarmummies.com if the issue persists\n\n**Profile Issues:**\n• Make sure photos meet our guidelines (clear face, appropriate content)\n• Bio must be at least 50 characters long\n• Check for prohibited content flagged by our AI system\n\nFor other issues, please describe the problem in detail and I'll assist you.`;
            break;

        default:
            // Try knowledge search first
            sources = searchKnowledge(processed.normalized, processed.keywords, 3);
            if (sources.length > 0 && sources[0].content) {
                text = generateKnowledgeResponse(processed, sources, 'your question');
            } else {
                // Smart fallback for general topics
                text = generateSmartFallback(processed, entities);
            }
    }

    return { text, sources, intent, confidence, entities };
}

function generateCapabilitiesResponse(): string {
    const stats = getKnowledgeStats();
    return `**GS AI — Capabilities**\n\nI am a fully independent AI system with the following capabilities:\n\n**Knowledge Base:**\n• ${stats.totalArticles} comprehensive knowledge articles\n• Coverage of ${stats.countries.length} countries worldwide\n• ${stats.categories.length} knowledge categories\n• ${stats.totalTags} unique topic tags\n\n**Intelligence Features:**\n• Natural language understanding with intent classification\n• Entity extraction (countries, cities, ages, preferences)\n• Context-aware conversation with memory\n• Knowledge retrieval using TF-IDF similarity\n• Sentiment analysis and question detection\n\n**What I Can Help With:**\n• Finding sugar mummies or sugar daddies by country/city\n• Safety guidance and scam prevention\n• Profile and messaging optimization\n• Relationship advice and etiquette\n• Platform navigation and support\n• Legal and privacy information\n• API integration guidance\n\n**Unique Features:**\n• 100% independent — no external AI APIs used\n• Trainable — admin can add new knowledge anytime\n• Multilingual entity recognition\n• 40+ intent categories for precise understanding\n\nAsk me anything!`;
}

function generateSearchResponse(type: string, entities: ExtractedEntities): string {
    const prefix = pickRandom(PERSONALITY_PREFIXES);
    let response = `${prefix}Absolutely. I can help you find a ${type}`;

    if (entities.countries.length > 0) {
        response += ` in ${formatList(entities.countries)}`;
    }
    if (entities.cities.length > 0) {
        response += ` (specifically in ${formatList(entities.cities)})`;
    }

    response += `.\n\n**Here's how to get connected:**\n\n1. **Browse profiles** on genuinesugarmummies.com or genuinesugarmummies.co.ke\n2. **Contact Admin Mary G** on WhatsApp (+254 738 871 048) or Telegram (@GSADMINMARYGAGENCY)\n3. **Pay the connection fee** — just KSH 650 for local Kenya connections, KSH 750 for international (includes KSH 100 tax/transaction fee)\n4. **Get personally vetted** by Admin Mary G for your safety\n5. **Receive your match** — direct contact details of a verified ${type}\n\n`;

    if (entities.countries.length > 0) {
        const country = entities.countries[0];
        const currencyMap: Record<string, string> = {
            'Kenya': 'KSH 650 (local) / KSH 750 (international)',
            'Uganda': 'UGX 19,500 (local) / UGX 22,500 (international)',
            'Tanzania': 'TZS 11,700 (local) / TZS 13,500 (international)',
            'Rwanda': 'RWF 5,200 (local) / RWF 6,000 (international)',
            'Nigeria': 'NGN 6,500 (local) / NGN 7,500 (international)',
            'Ghana': 'GHS 52 (local) / GHS 60 (international)',
            'South Africa': 'ZAR 65 (local) / ZAR 75 (international)',
            'United Kingdom': '£4 (local) / £4.50 (international)',
            'United States': '$5 (local) / $5.80 (international)',
            'Canada': 'CAD 6.50 (local) / CAD 7.50 (international)',
            'Australia': 'AUD 7.50 (local) / AUD 8.70 (international)',
            'UAE': 'AED 18 (local) / AED 21 (international)',
            'India': 'INR 420 (local) / INR 485 (international)',
            'Germany': '€4.50 (local) / €5.20 (international)',
            'France': '€4.50 (local) / €5.20 (international)',
            'Brazil': 'BRL 25 (local) / BRL 29 (international)',
            'Philippines': 'PHP 280 (local) / PHP 325 (international)',
        };
        const fee = currencyMap[country] || 'KSH 750 (international)';
        response += `**Connection Fee for ${country}:** ${fee}\n\n`;
    }

    response += `**Why Admin Mary G is Trusted:**\n• Operating since 2018 with thousands of successful connections\n• Personally vets every match for genuineness\n• Real testimonials from satisfied clients\n• Available 7 days a week, 8AM–10PM EAT\n\n**Safety Reminders:**\n• Always meet in public places first\n• Verify identity through video calls\n• Report suspicious profiles immediately\n\nWould you like more specific guidance for any particular country or city?`;

    return response;
}

function generateGeneralSearchResponse(entities: ExtractedEntities): string {
    const prefix = pickRandom(PERSONALITY_PREFIXES);
    let response = `${prefix}I'd love to help you find the right connection!\n\n`;

    if (entities.countries.length > 0 || entities.cities.length > 0) {
        const location = entities.cities.length > 0 ? entities.cities[0] : entities.countries[0];
        response += `Based on your interest in **${location}**, here's what I recommend:\n\n`;
    }

    response += `**Steps to Find Your Match:**\n\n1. **Decide what you're looking for** — sugar mummy, sugar daddy, or either\n2. **Create a standout profile** with quality photos and genuine bio\n3. **Set your location** to your area or your desired region\n4. **Be specific** about your expectations and what you offer\n5. **Start conversations** with genuine interest and respect\n\n`;

    response += `**I can help you with:**\n• Finding matches in specific countries or cities\n• Writing an attractive profile\n• Crafting the perfect first message\n• Understanding sugar dating etiquette\n• Staying safe from scams\n\nTell me more about what you're looking for, and I'll provide personalized guidance!`;

    return response;
}

function generateLocationResponse(entities: ExtractedEntities, sources: KnowledgeArticle[]): string {
    if (sources.length > 0 && entities.countries.length > 0) {
        let response = `**Sugar Dating in ${entities.countries[0]}**\n\n`;
        const article = sources[0];
        response += article.content;

        if (sources.length > 1) {
            response += '\n\n**Related Information:**\n';
            for (let i = 1; i < Math.min(sources.length, 3); i++) {
                response += `• **${sources[i].title}**\n`;
            }
        }

        response += '\n\nWould you like to know about sugar dating in any other country or city?';
        return response;
    }

    if (entities.countries.length > 0) {
        return `I have information about sugar dating in **${formatList(entities.countries)}**. While I may not have a dedicated guide for every country, I can share general tips:\n\n1. Research local dating culture and norms\n2. Identify the wealthiest neighborhoods and social venues\n3. Understand local laws regarding dating\n4. Use our platform to connect with verified members in the area\n5. Always prioritize safety\n\nWould you like specific details about any of these countries?`;
    }

    const stats = getKnowledgeStats();
    return `**Popular Sugar Dating Destinations Worldwide**\n\n**Top Countries:**\n1. 🇺🇸 United States (New York, Miami, LA)\n2. 🇬🇧 United Kingdom (London, Manchester)\n3. 🇨🇦 Canada (Toronto, Vancouver)\n4. 🇦🇺 Australia (Sydney, Melbourne)\n5. 🇳🇬 Nigeria (Lagos, Abuja)\n6. 🇿🇦 South Africa (Johannesburg, Cape Town)\n7. 🇰🇪 Kenya (Nairobi, Mombasa)\n8. 🇦🇪 UAE (Dubai, Abu Dhabi)\n9. 🇩🇪 Germany (Berlin, Munich)\n10. 🇧🇷 Brazil (São Paulo, Rio)\n\nWe have detailed guides for **${stats.countries.length} countries**. Ask me about any specific country for detailed information!\n\n**Fastest Growing:** Kenya, Nigeria, Ghana, Philippines, Colombia`;
}

function generateKnowledgeResponse(processed: ProcessedText, sources: KnowledgeArticle[], topic: string): string {
    if (sources.length === 0) {
        return `I appreciate your question about ${topic}. While I don't have a specific article on that exact topic, I can share general guidance. Could you please rephrase your question or ask about a specific aspect? I'm most knowledgeable about:\n\n• Sugar dating in 50+ countries\n• Safety and scam prevention\n• Profile and messaging tips\n• Relationship advice\n• Platform features`;
    }

    const prefix = pickRandom(PERSONALITY_PREFIXES);
    let response = `${prefix}`;

    // Use the most relevant article
    const mainArticle = sources[0];
    response += `**${mainArticle.title}**\n\n${mainArticle.content}`;

    // Add related articles
    if (sources.length > 1) {
        response += '\n\n---\n\n**Related Topics You Might Find Helpful:**\n';
        for (let i = 1; i < Math.min(sources.length, 4); i++) {
            response += `• ${sources[i].title}\n`;
        }
        response += '\nAsk me about any of these for more details!';
    }

    return response;
}

function generateSuccessStoriesResponse(): string {
    return `**Real Success Stories — Verified by Admin Mary G**\n\nHere are just a few of the many success stories from clients who trusted Admin Mary G and Genuine Sugar Mummies:\n\n**Simon Njenga (Nyeri, Kenya):**\n> "I want to share my amazing experience working with Admin Mary from GS. When I first began my search, I was skeptical — wondering if I'd ever find a genuine connection. But Mary made it happen."\n\n**Jeniffer Kyalo (Kitengela, Kenya):**\n> "I want to take a moment to appreciate Admin Mary G for helping me find the perfect partner. She delivered beyond my expectations."\n\n**Keffa (Nairobi, Kenya):**\n> "I want to share how thankful I am to genuinesugarmummies.com for connecting me with a truly amazing sugar mummy. She has completely transformed my life."\n\n**Alex Juma (Nairobi, Kenya):**\n> "I want to say a huge thank you to genuinesugarmummies.com for introducing me to the most amazing sugar babe."\n\n**Why These Clients Succeeded:**\n1. They trusted Admin Mary G and the process\n2. They paid the affordable connection fee (KSH 650)\n3. They were genuine and honest about what they wanted\n4. They followed safety guidelines\n\n**Read more** at genuinesugarmummies.co.ke/success-stories\n**Share your story** at genuinesugarmummies.co.ke/success-stories-testimonials\n\nReady to be the next success story? Contact Admin Mary G on WhatsApp (+254 738 871 048) or Telegram (@GSADMINMARYGAGENCY)!`;
}

function generatePaymentResponse(): string {
    return `**Connection Fees — Transparent & Affordable**\n\nGenuine Sugar Mummies offers the most affordable and transparent connection service in the industry.\n\n**Local Connection (Within Kenya):** KSH 650\n**International Connection:** KSH 750 (includes KSH 100 for tax & transaction fees)\n\n**Fees in Your Local Currency:**\n| Country | Local Fee | International Fee |\n|---|---|---|\n| Kenya | KSH 650 | KSH 750 |\n| Uganda | UGX 19,500 | UGX 22,500 |\n| Tanzania | TZS 11,700 | TZS 13,500 |\n| Rwanda | RWF 5,200 | RWF 6,000 |\n| Nigeria | NGN 6,500 | NGN 7,500 |\n| Ghana | GHS 52 | GHS 60 |\n| South Africa | ZAR 65 | ZAR 75 |\n| United Kingdom | £4 | £4.50 |\n| United States | $5 | $5.80 |\n| Canada | CAD 6.50 | CAD 7.50 |\n| Australia | AUD 7.50 | AUD 8.70 |\n| UAE/Dubai | AED 18 | AED 21 |\n| India | INR 420 | INR 485 |\n| Germany/France | €4.50 | €5.20 |\n\n**What Your Fee Covers:**\n• Personal vetting by Admin Mary G\n• Direct contact details of your matched partner\n• Profile compatibility assessment\n• Ongoing support throughout the connection\n• Access to verified, pre-screened profiles only\n\n**How to Pay:**\nContact Admin Mary G directly:\n• **WhatsApp:** +254 738 871 048\n• **Telegram:** @GSADMINMARYGAGENCY\n• **Website:** genuinesugarmummies.co.ke/pricing\n\nMultiple payment methods: M-Pesa, bank transfer, and mobile money.\n\n**Why the fee is worth it:** Free platforms are full of scammers and time-wasters. Our fee ensures only serious, genuine people participate — resulting in higher quality connections and better success rates. Admin Mary G has been delivering genuine connections since 2018.`;
}

function generateComplaintResponse(): string {
    return `I'm sorry to hear you're experiencing an issue. I want to help resolve it.\n\n**To help effectively, please tell me:**\n1. What specifically happened?\n2. When did it occur?\n3. Who was involved (if another user)?\n\n**Common Issues I Can Help With:**\n• Account access problems → I can guide you through recovery\n• Suspicious users → I'll help you report them\n• Platform bugs → I'll document and escalate to the team\n• Billing concerns → Contact admin@genuinesugarmummies.com\n\n**For Urgent Issues:**\n• Email: admin@genuinesugarmummies.com\n• Use the "Contact Admin" feature in your dashboard\n• Admin Mary typically responds within 24 hours\n\nPlease describe your issue in detail and I'll do my best to help.`;
}

function generateStatisticsResponse(): string {
    const stats = getKnowledgeStats();
    return `**GS AI — Platform Statistics**\n\n**AI Knowledge Base:**\n• ${stats.totalArticles} knowledge articles\n• ${stats.countries.length} countries covered\n• ${stats.categories.length} content categories\n• ${stats.totalTags} unique topic tags\n\n**Global Sugar Dating Statistics:**\n• Estimated 20+ million sugar dating participants worldwide\n• The sugar dating industry is valued at $5+ billion globally\n• Average sugar mummy age: 35-55 years\n• Average sugar daddy age: 40-65 years\n• Average sugar baby age: 18-30 years\n• Most active countries: USA, UK, Canada, Australia, Nigeria, South Africa\n• Fastest growing markets: Africa, Southeast Asia, Latin America\n\n**Platform Coverage:**\n${stats.countries.map((c: string) => `• ${c}`).join('\n')}\n\nWant detailed statistics about a specific country?`;
}

function generateAgeResponse(entities: ExtractedEntities): string {
    let response = '**Age in Sugar Dating**\n\n';

    if (entities.ageRange) {
        if (entities.ageRange.min && entities.ageRange.max) {
            response += `Looking for someone aged ${entities.ageRange.min}-${entities.ageRange.max}? That's a great range.\n\n`;
        } else if (entities.ageRange.min) {
            response += `Looking for someone above ${entities.ageRange.min}? Here's what you should know.\n\n`;
        }
    }

    response += `**Typical Age Ranges:**\n• Sugar Mummies: 35-60 years (most active: 40-55)\n• Sugar Daddies: 40-65 years (most active: 45-60)\n• Sugar Babies: 18-30 years (most active: 21-28)\n\n**Important Notes:**\n• All members must be 18 or older\n• Age preferences can be set in your profile\n• Maturity and compatibility matter more than exact age\n• Be honest about your age — trust starts with honesty\n\nYou can set your preferred age range in your profile settings to match with the right people.`;

    return response;
}

function generateFallbackResponse(processed: ProcessedText): string {
    const responses = [
        `I appreciate your message! While I want to make sure I give you the best answer, could you rephrase or be more specific? I'm most helpful with:\n\n• **Sugar dating** — finding mummies/daddies in any country\n• **Safety** — scam prevention and red flags\n• **Profiles** — optimization tips for better matches\n• **Relationships** — advice on arrangements and communication\n• **Platform** — how to use our features\n• **Documents** — upload and analyze files\n\nWhat specifically can I help you with?`,
        `Thank you for reaching out! I want to give you the most useful answer possible. Could you tell me more about what you're looking for?\n\nI'm an expert in:\n• Sugar dating worldwide (50+ countries)\n• Safety and scam prevention\n• Profile and messaging strategy\n• Dating etiquette and relationship advice\n• Platform features and document analysis\n\nJust ask me about any of these topics!`,
        `I'd love to help! To give you the best guidance, could you be a bit more specific? Here are some example questions:\n\n• "How do I find a sugar mummy in Kenya?"\n• "What are the red flags of a scam?"\n• "How do I write a great first message?"\n• "Is sugar dating legal in my country?"\n• "Connect me with a sugar mummy in Nairobi"\n\nFeel free to ask anything along these lines!`,
    ];

    return pickRandom(responses);
}

function generateDocumentAnalysisResponse(processed: ProcessedText): string {
    // Check if the message contains document content (from file upload)
    const hasDocContent = processed.normalized.includes('[document:');
    const lines = processed.original.split('\n');

    if (hasDocContent && lines.length > 3) {
        // Extract user's question vs document content
        const docNameMatch = processed.original.match(/\[Document:\s*(.+?)\]/);
        const fileName = docNameMatch ? docNameMatch[1] : 'your document';
        const userQuestionMatch = processed.original.match(/User question:\s*(.+)/i);
        const userQuestion = userQuestionMatch ? userQuestionMatch[1] : '';

        // Extract content lines (skip the [Document:] and User question lines)
        const contentLines = lines.filter(l => !l.startsWith('[Document:') && !l.startsWith('User question:') && l.trim().length > 0);
        const docContent = contentLines.join('\n').trim();
        const wordCount = docContent.split(/\s+/).length;
        const lineCount = contentLines.length;
        const charCount = docContent.length;

        // Basic analysis
        const hasNumbers = /\d+/.test(docContent);
        const hasEmails = /[\w.-]+@[\w.-]+\.\w+/.test(docContent);
        const hasUrls = /https?:\/\/[^\s]+/.test(docContent);
        const hasCode = /[{}()\[\];=>]/.test(docContent) && (docContent.includes('function') || docContent.includes('const') || docContent.includes('import') || docContent.includes('class') || docContent.includes('def '));
        const hasJSON = docContent.trim().startsWith('{') || docContent.trim().startsWith('[');
        const hasCSV = docContent.includes(',') && lineCount > 2 && contentLines.every(l => l.includes(','));

        let analysis = `**📄 Document Analysis: ${fileName}**\n\n`;
        analysis += `**Document Overview:**\n`;
        analysis += `• **File:** ${fileName}\n`;
        analysis += `• **Words:** ${wordCount.toLocaleString()}\n`;
        analysis += `• **Lines:** ${lineCount.toLocaleString()}\n`;
        analysis += `• **Characters:** ${charCount.toLocaleString()}\n\n`;

        // Detect content type
        analysis += `**Content Detection:**\n`;
        if (hasCode) analysis += `• 💻 Contains source code or programming content\n`;
        if (hasJSON) analysis += `• 📊 JSON data structure detected\n`;
        if (hasCSV) analysis += `• 📋 CSV/tabular data detected\n`;
        if (hasEmails) analysis += `• 📧 Contains email addresses\n`;
        if (hasUrls) analysis += `• 🔗 Contains URLs/web links\n`;
        if (hasNumbers) analysis += `• 🔢 Contains numerical data\n`;
        if (!hasCode && !hasJSON && !hasCSV) analysis += `• 📝 Text/prose content detected\n`;
        analysis += `\n`;

        // Key content summary
        analysis += `**Content Preview (first 5 lines):**\n`;
        const previewLines = contentLines.slice(0, 5);
        for (const line of previewLines) {
            const trimmed = line.trim().substring(0, 120);
            analysis += `> ${trimmed}${line.length > 120 ? '...' : ''}\n`;
        }
        if (lineCount > 5) {
            analysis += `> ... (${lineCount - 5} more lines)\n`;
        }
        analysis += `\n`;

        // Extract key findings
        const uniqueWords = new Set(docContent.toLowerCase().split(/\s+/).filter(w => w.length > 3));
        analysis += `**Key Statistics:**\n`;
        analysis += `• Unique words (4+ chars): ${uniqueWords.size}\n`;
        analysis += `• Average words per line: ${Math.round(wordCount / lineCount)}\n`;
        if (hasEmails) {
            const emails = docContent.match(/[\w.-]+@[\w.-]+\.\w+/g) || [];
            analysis += `• Emails found: ${emails.slice(0, 5).join(', ')}${emails.length > 5 ? '...' : ''}\n`;
        }
        if (hasUrls) {
            const urls = docContent.match(/https?:\/\/[^\s]+/g) || [];
            analysis += `• URLs found: ${urls.length}\n`;
        }
        analysis += `\n`;

        if (userQuestion && userQuestion.trim()) {
            analysis += `**Regarding your question:** "${userQuestion.trim()}"\n`;
            analysis += `I've analyzed the document above. Based on the content, I can see it's a ${wordCount > 500 ? 'comprehensive' : 'concise'} document with ${lineCount} lines. `;
            analysis += `If you need specific information extracted, try asking me to "find all emails" or "summarize the key points" or "what is this document about".\n\n`;
        }

        analysis += `**What else would you like me to do with this document?**\n`;
        analysis += `• Extract specific data\n`;
        analysis += `• Summarize key points\n`;
        analysis += `• Find patterns or keywords\n`;
        analysis += `• Identify important sections\n`;

        return analysis;
    }

    // No document content — just a general question about document analysis
    return `**📄 Document Analysis — Upload Any File**\n\nI can analyze documents you upload! Here's what I support:\n\n**Supported Formats:**\n• 📝 Text files (.txt, .md, .log)\n• 📊 Data files (.csv, .json, .xml)\n• 💻 Code files (.js, .ts, .py, .html, .css)\n• 📄 Documents (.doc, .docx)\n\n**What I Can Do:**\n• Word count, line count, character analysis\n• Content type detection (code, data, text)\n• Email and URL extraction\n• Key statistics and patterns\n• Content summarization\n• Structure analysis\n\n**How to Use:**\nClick the **+** button next to the message box, select your file, and type your question about it.\n\nUpload a file and I'll analyze it for you!`;
}

function generateConnectionRequestResponse(entities: ExtractedEntities): string {
    let response = `**Great Choice! Let's Get You Connected! 🎉**\n\n`;

    if (entities.countries.length > 0) {
        response += `You're looking for a connection in **${formatList(entities.countries)}** — excellent!\n\n`;
    }
    if (entities.cities.length > 0) {
        response += `Specifically in **${formatList(entities.cities)}** — we have verified members there!\n\n`;
    }

    response += `**Here's exactly how to get connected with a verified match:**\n\n`;
    response += `**Step 1:** Browse available profiles at [genuinesugarmummies.co.ke](https://genuinesugarmummies.co.ke)\n`;
    response += `**Step 2:** Contact **Admin Mary G** directly:\n`;
    response += `   • 📱 **WhatsApp:** [+254 738 871 048](https://wa.me/254738871048)\n`;
    response += `   • ✈️ **Telegram:** [@GSADMINMARYGAGENCY](https://t.me/GSADMINMARYGAGENCY)\n`;
    response += `**Step 3:** Pay the connection fee:\n`;
    response += `   • 🇰🇪 Kenya: **KSH 650**\n`;
    response += `   • 🌍 International: **KSH 750** (includes tax)\n`;
    response += `**Step 4:** Admin Mary G personally vets your match\n`;
    response += `**Step 5:** Receive direct contact details of your verified match!\n\n`;

    if (entities.countries.length > 0) {
        const country = entities.countries[0];
        const currencyMap: Record<string, string> = {
            'Kenya': 'KSH 650 (local)',
            'Uganda': 'UGX 19,500', 'Tanzania': 'TZS 11,700',
            'Nigeria': 'NGN 6,500', 'Ghana': 'GHS 52',
            'South Africa': 'ZAR 65', 'United Kingdom': '£4',
            'United States': '$5', 'Canada': 'CAD 6.50',
            'Australia': 'AUD 7.50', 'UAE': 'AED 18',
            'India': 'INR 420', 'Germany': '€4.50',
        };
        const fee = currencyMap[country];
        if (fee) response += `**Your local fee for ${country}:** ${fee}\n\n`;
    }

    response += `**Why Trust Admin Mary G?**\n`;
    response += `• ✅ Operating since **2018** — 6+ years proven track record\n`;
    response += `• ✅ **Thousands** of successful connections worldwide\n`;
    response += `• ✅ Personally vets every match for genuineness\n`;
    response += `• ✅ Available **7 days a week**, 8AM–10PM EAT\n`;
    response += `• ✅ Real testimonials from satisfied clients\n\n`;
    response += `**⚠️ Important:** Please do NOT create accounts through other platforms claiming to be us. Admin Mary G handles all connections **personally** through WhatsApp and Telegram only.\n\n`;
    response += `Ready to get connected? Message Admin Mary G now! 💚`;

    return response;
}

function generateSmartFallback(processed: ProcessedText, entities: ExtractedEntities): string {
    const lower = processed.normalized;
    const original = processed.original;

    // Check for general greetings with questions
    if (lower.includes('how are you') || lower.includes('how do you do')) {
        return `I'm doing great, thank you for asking! 😊 I'm GS AI, your intelligent assistant for Genuine Sugar Mummies — always here and ready to help!\n\nI can assist you with:\n• 🔍 Finding sugar mummies or sugar daddies in 50+ countries\n• 💰 Connection fees and pricing\n• 🛡️ Safety tips and scam prevention\n• 📋 Profile optimization\n• 📄 Document analysis\n• ❓ Any questions about the platform\n\nWhat would you like to know?`;
    }

    // Check if asking about something we can point to website pages
    if (lower.includes('website') || lower.includes('homepage') || lower.includes('app') || lower.includes('download')) {
        return `**Genuine Sugar Mummies — Website & Resources**\n\nHere are our official pages:\n\n• 🏠 **Home:** [genuinesugarmummies.co.ke](https://genuinesugarmummies.co.ke)\n• 👩 **Sugar Mummies:** [Browse Profiles](https://genuinesugarmummies.co.ke/category/genuine-sugar-mummies-in-kenya)\n• 👨 **Sugar Daddies:** [Browse Profiles](https://genuinesugarmummies.co.ke/category/genuine-sugar-daddies-in-kenya)\n• 📖 **How It Works:** [Learn More](https://genuinesugarmummies.co.ke/how-it-works)\n• 💰 **Pricing:** [View Fees](https://genuinesugarmummies.co.ke/pricing)\n• ⭐ **Success Stories:** [Read Testimonials](https://genuinesugarmummies.co.ke/success-stories)\n• 👤 **About Mary G:** [Meet Admin](https://genuinesugarmummies.co.ke/mary-g)\n• 📞 **Contact Us:** [Get in Touch](https://genuinesugarmummies.co.ke/contact-us)\n• 📲 **Download App:** [Get the App](https://genuinesugarmummies.co.ke/download-gs-app)\n• ❓ **FAQs:** [Common Questions](https://genuinesugarmummies.co.ke/faqs)\n\nNeed help with something specific? Just ask!`;
    }

    // Check if it might be about trust/legitimacy
    if (lower.includes('trust') || lower.includes('legit') || lower.includes('real') || lower.includes('genuine') || lower.includes('scam') || lower.includes('fake')) {
        return `**Is Genuine Sugar Mummies Legit? Absolutely! ✅**\n\n**Why You Can Trust Us:**\n\n1. **Established Since 2018** — Over 6 years of continuous service\n2. **Admin Mary G** — Real person, personally handles every connection\n3. **Verified Success Stories** — Read them at genuinesugarmummies.co.ke/success-stories\n4. **Transparent Pricing** — No hidden fees, just KSH 650/750\n5. **Active Community** — Thousands of satisfied members worldwide\n6. **Professional Website** — Two domains: .co.ke and .com\n7. **Direct Contact** — You can reach Admin Mary G directly on WhatsApp (+254 738 871 048)\n\n**What Makes Us Different from Scam Sites:**\n• We never ask for large sums of money\n• You pay ONCE — a small, affordable connection fee\n• Admin Mary G is reachable and responsive\n• We have REAL testimonials from REAL clients\n• We've been operating for 6+ years — scams don't last that long\n\n**Don't take our word for it** — check our success stories and contact Admin Mary G yourself. She's available 7 days a week!\n\nFeel free to ask any specific questions about the platform's legitimacy.`;
    }

    // Check for Mary G or admin related questions
    if (lower.includes('mary') || lower.includes('admin') || lower.includes('founder') || lower.includes('owner')) {
        return `**Admin Mary G — Founder & Administrator**\n\nAdmin Mary G is the founder and trusted administrator of Genuine Sugar Mummies, operating since **2018**.\n\n**Who is Admin Mary G?**\n• Founder of genuinesugarmummies.co.ke and genuinesugarmummies.com\n• Personally vets and matches every connection\n• Has connected thousands of genuine sugar mummies, daddies, and babies\n• Available 7 days a week for support\n\n**Contact Admin Mary G:**\n• 📱 **WhatsApp:** [+254 738 871 048](https://wa.me/254738871048)\n• ✈️ **Telegram:** [@GSADMINMARYGAGENCY](https://t.me/GSADMINMARYGAGENCY)\n• 🌐 **Website:** [genuinesugarmummies.co.ke/mary-g](https://genuinesugarmummies.co.ke/mary-g)\n• 📧 **Email:** admin@genuinesugarmummies.co.ke\n\n**Operating Hours:** 8:00 AM – 10:00 PM (EAT), 7 days a week\n\n**What Mary G Can Help With:**\n• Getting connected with sugar mummies or sugar daddies\n• Payment and fees\n• Profile verification\n• Resolving connection issues\n• Any platform questions\n\nAdmin Mary G is trusted by thousands. Reach out with confidence! 💚`;
    }

    // Generic smart response that's still helpful
    const prefix = pickRandom(PERSONALITY_PREFIXES);
    return `${prefix}Thank you for your message! I've processed your input and want to make sure I give you the most helpful response.\n\n**Here's what I can help you with right now:**\n\n🔍 **Find Connections** — Tell me which country or city you're interested in, and I'll guide you to verified matches\n💰 **Pricing** — Connection fees start at just KSH 650\n🛡️ **Safety** — Tips on staying safe and spotting red flags\n📋 **Profile Tips** — How to create a standout profile\n⭐ **Success Stories** — Read real testimonials from happy clients\n📄 **Analyze Documents** — Upload any file and I'll analyze it\n📞 **Contact Admin** — Reach Admin Mary G on WhatsApp +254 738 871 048\n\n**Quick Links:**\n• [Browse Sugar Mummies](https://genuinesugarmummies.co.ke/category/genuine-sugar-mummies-in-kenya)\n• [How It Works](https://genuinesugarmummies.co.ke/how-it-works)\n• [Pricing](https://genuinesugarmummies.co.ke/pricing)\n• [FAQs](https://genuinesugarmummies.co.ke/faqs)\n\nCould you tell me more specifically what you need? The more detail you provide, the better I can assist! 💚`;
}
