// GS AI — Intent Classifier
// 40+ intent categories with pattern matching and keyword scoring

export type Intent =
    | 'greeting' | 'farewell' | 'thanks' | 'identity'
    | 'search_sugar_mummy' | 'search_sugar_daddy' | 'search_general'
    | 'country_query' | 'city_query' | 'age_preference'
    | 'safety_question' | 'scam_report' | 'scam_prevention'
    | 'profile_help' | 'verification_question' | 'photo_tips'
    | 'relationship_advice' | 'first_message_help' | 'dating_tips'
    | 'platform_rules' | 'registration_help' | 'account_issue'
    | 'payment_question' | 'subscription_info'
    | 'success_stories' | 'testimonial'
    | 'legal_question' | 'privacy_concern'
    | 'general_question' | 'how_it_works'
    | 'complaint' | 'feedback'
    | 'contact_admin' | 'report_user'
    | 'ai_capabilities' | 'who_are_you'
    | 'sugar_dating_explain' | 'arrangement_advice'
    | 'communication_tips' | 'red_flags'
    | 'meeting_advice' | 'online_safety'
    | 'emotional_support' | 'confidence_boost'
    | 'trending_locations' | 'statistics'
    | 'api_question' | 'technical_help'
    | 'document_analysis' | 'connection_request'
    | 'unknown';

interface IntentPattern {
    intent: Intent;
    patterns: RegExp[];
    keywords: string[];
    weight: number;
}

const INTENT_PATTERNS: IntentPattern[] = [
    {
        intent: 'greeting',
        patterns: [/^(hi|hey|hello|hola|greetings|good\s*(morning|afternoon|evening|day)|sup|yo|howdy|what'?s?\s*up)/i],
        keywords: ['hi', 'hello', 'hey', 'greetings', 'morning', 'afternoon', 'evening'],
        weight: 1.5,
    },
    {
        intent: 'farewell',
        patterns: [/^(bye|goodbye|goodnight|see\s*you|take\s*care|later|farewell|gotta\s*go)/i],
        keywords: ['bye', 'goodbye', 'later', 'farewell', 'goodnight'],
        weight: 1.5,
    },
    {
        intent: 'thanks',
        patterns: [/(thank|thanks|thx|appreciated|grateful)/i],
        keywords: ['thank', 'thanks', 'appreciated', 'grateful'],
        weight: 1.3,
    },
    {
        intent: 'who_are_you',
        patterns: [/(who\s*are\s*you|what\s*are\s*you|your\s*name|tell\s*me\s*about\s*yourself|what\s*can\s*you\s*do|introduce\s*yourself)/i],
        keywords: ['who', 'name', 'yourself', 'introduce'],
        weight: 2,
    },
    {
        intent: 'ai_capabilities',
        patterns: [/(what\s*can\s*you|your\s*capabilities|what\s*do\s*you\s*do|how\s*can\s*you\s*help|features|abilities|functions)/i],
        keywords: ['capabilities', 'features', 'abilities', 'functions', 'help'],
        weight: 1.8,
    },
    {
        intent: 'search_sugar_mummy',
        patterns: [/(find|search|looking\s*for|want|need|get|connect|match|meet)\s*(a\s*)?(sugar\s*mum|sugarmum|rich\s*wom|older\s*wom|wealthy\s*wom|cougar|mature\s*wom)/i,
            /(sugar\s*mum|sugarmum|rich\s*woman|wealthy\s*lady|cougar)\s*(near|in|from|around)/i,
            /i\s*(want|need|looking)\s*(for\s*)?(a\s*)?sugar\s*mum/i],
        keywords: ['sugar', 'mummy', 'mummies', 'sugarmummy', 'rich', 'woman', 'wealthy', 'cougar', 'mature', 'older', 'lady', 'find', 'search', 'connect'],
        weight: 2.5,
    },
    {
        intent: 'search_sugar_daddy',
        patterns: [/(find|search|looking\s*for|want|need|get|connect|match|meet)\s*(a\s*)?(sugar\s*dad|sugardad|rich\s*man|older\s*man|wealthy\s*man)/i,
            /(sugar\s*dad|sugardad|rich\s*man|wealthy\s*man)\s*(near|in|from|around)/i,
            /i\s*(want|need|looking)\s*(for\s*)?(a\s*)?sugar\s*dad/i],
        keywords: ['sugar', 'daddy', 'daddies', 'sugardaddy', 'rich', 'man', 'wealthy', 'older', 'gentleman', 'find', 'search'],
        weight: 2.5,
    },
    {
        intent: 'search_general',
        patterns: [/(find|search|looking|connect|match|hookup|hook\s*up|meet|date|link)\s*(me\s*)?(up\s*)?(with)?/i],
        keywords: ['find', 'search', 'looking', 'connect', 'match', 'hookup', 'meet', 'date', 'link'],
        weight: 1.5,
    },
    {
        intent: 'country_query',
        patterns: [/(sugar\s*(mum|dad|dating|hookup)).*\b(in|from|near|around)\s+\w+/i,
            /\b(which|what)\s*(countr|region|continent)/i,
            /(available|active|popular)\s*(in|countries|locations|regions)/i],
        keywords: ['country', 'countries', 'region', 'location', 'available', 'active', 'popular', 'where', 'continent', 'africa', 'europe', 'asia', 'america'],
        weight: 2,
    },
    {
        intent: 'city_query',
        patterns: [/(sugar\s*(mum|dad|dating)).*\b(in|from|near)\s+\w+/i, /(city|cities|town|area|neighborhood)/i],
        keywords: ['city', 'cities', 'town', 'area', 'neighborhood', 'capital', 'urban'],
        weight: 1.8,
    },
    {
        intent: 'safety_question',
        patterns: [/(is\s*it\s*safe|safety|protect|secure|safe\s*dating|stay\s*safe|precautions)/i],
        keywords: ['safe', 'safety', 'protect', 'protection', 'secure', 'security', 'precaution', 'precautions', 'careful'],
        weight: 2,
    },
    {
        intent: 'scam_report',
        patterns: [/(scam|fraud|fake|stolen|impersonat|cheat|swindle|con\s*artist|catfish)/i],
        keywords: ['scam', 'scammed', 'fraud', 'fake', 'stolen', 'impersonator', 'cheat', 'catfish', 'con'],
        weight: 2.5,
    },
    {
        intent: 'scam_prevention',
        patterns: [/(how\s*to\s*(avoid|prevent|detect|spot|identify)\s*(scam|fraud|fake))/i, /(red\s*flag|warning\s*sign)/i],
        keywords: ['avoid', 'prevent', 'detect', 'spot', 'identify', 'recognize', 'warning', 'signs'],
        weight: 2,
    },
    {
        intent: 'red_flags',
        patterns: [/(red\s*flag|warning\s*sign|be\s*careful|watch\s*out|danger\s*sign|suspicious)/i],
        keywords: ['red', 'flag', 'flags', 'warning', 'signs', 'careful', 'suspicious', 'danger'],
        weight: 2,
    },
    {
        intent: 'profile_help',
        patterns: [/(profile|bio|description|about\s*me|headline|photo|picture|image|selfie|improve\s*my)/i],
        keywords: ['profile', 'bio', 'description', 'headline', 'photo', 'picture', 'image', 'improve', 'optimize', 'better'],
        weight: 2,
    },
    {
        intent: 'verification_question',
        patterns: [/(verif|authentic|genuine|real|legit|legitimate|badge|certified|confirm|validated)/i],
        keywords: ['verify', 'verification', 'verified', 'authentic', 'genuine', 'real', 'legit', 'legitimate', 'badge', 'certified'],
        weight: 2,
    },
    {
        intent: 'relationship_advice',
        patterns: [/(relationship|advice|guidance|counsel|help\s*me\s*with|tips\s*(for|on|about))/i,
            /(how\s*to\s*(keep|maintain|build|start|improve)\s*(a\s*)?(relation|connection|bond))/i],
        keywords: ['relationship', 'advice', 'guidance', 'counsel', 'tips', 'maintain', 'build', 'improve', 'connection'],
        weight: 2,
    },
    {
        intent: 'first_message_help',
        patterns: [/(first\s*message|ice\s*breaker|conversation\s*starter|what\s*to\s*say|how\s*to\s*(start|begin|open))/i],
        keywords: ['first', 'message', 'icebreaker', 'starter', 'opening', 'begin', 'approach', 'introduction'],
        weight: 2,
    },
    {
        intent: 'dating_tips',
        patterns: [/(dating\s*tip|dating\s*advice|date\s*idea|first\s*date|meeting\s*tip)/i],
        keywords: ['dating', 'tips', 'date', 'ideas', 'advice', 'meeting', 'first'],
        weight: 1.8,
    },
    {
        intent: 'meeting_advice',
        patterns: [/(meet|meeting)\s*(in\s*person|face|real\s*life|offline|first\s*time)/i, /(first\s*meet|arrange\s*meeting)/i],
        keywords: ['meet', 'meeting', 'person', 'face', 'offline', 'arrange', 'plan'],
        weight: 2,
    },
    {
        intent: 'online_safety',
        patterns: [/(online\s*safety|internet\s*safety|digital\s*safety|cyber|privacy\s*online)/i],
        keywords: ['online', 'internet', 'digital', 'cyber', 'privacy', 'data', 'information'],
        weight: 2,
    },
    {
        intent: 'platform_rules',
        patterns: [/(rules|policy|policies|terms|conditions|guidelines|prohibited|allowed|banned)/i],
        keywords: ['rules', 'policy', 'policies', 'terms', 'conditions', 'guidelines', 'prohibited', 'allowed'],
        weight: 1.8,
    },
    {
        intent: 'registration_help',
        patterns: [/(register|sign\s*up|create\s*account|join|membership|new\s*account)/i],
        keywords: ['register', 'signup', 'account', 'join', 'create', 'membership', 'new'],
        weight: 1.8,
    },
    {
        intent: 'how_it_works',
        patterns: [/(how\s*(does|do)\s*(it|this|the\s*(platform|site|app))\s*work)/i, /(explain|tell\s*me\s*about)\s*(the\s*)?(platform|site|service)/i],
        keywords: ['works', 'work', 'explain', 'platform', 'process', 'steps', 'procedure'],
        weight: 2,
    },
    {
        intent: 'sugar_dating_explain',
        patterns: [/(what\s*is\s*(sugar\s*dating|sugar\s*relationship|arrangement)|explain\s*sugar|define\s*sugar)/i],
        keywords: ['sugar', 'dating', 'arrangement', 'explain', 'define', 'meaning', 'definition'],
        weight: 2.2,
    },
    {
        intent: 'arrangement_advice',
        patterns: [/(arrangement|mutual\s*benefit|expectation|allowance|agreement|terms\s*of)/i],
        keywords: ['arrangement', 'benefit', 'mutual', 'expectation', 'allowance', 'agreement', 'terms', 'negotiate'],
        weight: 2,
    },
    {
        intent: 'communication_tips',
        patterns: [/(communicat|talk|convers|chat|messag)\s*(tip|advice|strategy|better)/i],
        keywords: ['communication', 'talk', 'conversation', 'chat', 'messaging', 'respond', 'reply'],
        weight: 1.8,
    },
    {
        intent: 'success_stories',
        patterns: [/(success\s*stor|testimonial|real\s*stor|worked\s*out|found\s*love|happy\s*ending)/i],
        keywords: ['success', 'stories', 'story', 'testimonial', 'worked', 'happy', 'found'],
        weight: 1.5,
    },
    {
        intent: 'legal_question',
        patterns: [/(legal|law|illegal|court|attorney|lawyer|regulation|lawful)/i],
        keywords: ['legal', 'law', 'illegal', 'regulation', 'lawful', 'court', 'attorney'],
        weight: 2,
    },
    {
        intent: 'privacy_concern',
        patterns: [/(privacy|private|data|information|personal|confidential|anonymous)/i],
        keywords: ['privacy', 'private', 'data', 'information', 'personal', 'confidential', 'anonymous', 'discreet'],
        weight: 1.8,
    },
    {
        intent: 'emotional_support',
        patterns: [/(lonely|alone|sad|depressed|heartbr|rejected|hurt|frustrated|confused|scared|anxious)/i],
        keywords: ['lonely', 'alone', 'sad', 'depressed', 'heartbroken', 'rejected', 'hurt', 'frustrated', 'confused'],
        weight: 2,
    },
    {
        intent: 'confidence_boost',
        patterns: [/(confiden|self\s*esteem|worthy|deserve|good\s*enough|attractive|beautiful|handsome)/i],
        keywords: ['confidence', 'esteem', 'worthy', 'deserve', 'attractive', 'beautiful', 'handsome', 'value'],
        weight: 1.8,
    },
    {
        intent: 'trending_locations',
        patterns: [/(trending|popular|best|top|most\s*active)\s*(location|city|countr|place|destination)/i],
        keywords: ['trending', 'popular', 'best', 'top', 'active', 'hotspot', 'destination'],
        weight: 2,
    },
    {
        intent: 'complaint',
        patterns: [/(complain|issue|problem|bug|broken|not\s*working|error|frustrated)/i],
        keywords: ['complaint', 'issue', 'problem', 'bug', 'broken', 'error', 'wrong', 'frustrated'],
        weight: 1.5,
    },
    {
        intent: 'feedback',
        patterns: [/(feedback|suggest|opinion|review|rate|rating|improvement)/i],
        keywords: ['feedback', 'suggestion', 'opinion', 'review', 'rate', 'improvement'],
        weight: 1.3,
    },
    {
        intent: 'contact_admin',
        patterns: [/(contact|reach|speak\s*to|talk\s*to)\s*(admin|support|manager|team|staff)/i],
        keywords: ['contact', 'admin', 'support', 'manager', 'team', 'staff', 'reach'],
        weight: 2,
    },
    {
        intent: 'report_user',
        patterns: [/(report|block|flag)\s*(a\s*)?(user|person|account|profile|member)/i],
        keywords: ['report', 'block', 'flag', 'user', 'person', 'account', 'abuse'],
        weight: 2.2,
    },
    {
        intent: 'api_question',
        patterns: [/(api|developer|integrate|integration|webhook|endpoint|access\s*key|api\s*key)/i],
        keywords: ['api', 'developer', 'integration', 'webhook', 'endpoint', 'key', 'access', 'token'],
        weight: 2,
    },
    {
        intent: 'payment_question',
        patterns: [/(pay|payment|cost|price|fee|subscription|premium|membership\s*fee|charge)/i],
        keywords: ['payment', 'cost', 'price', 'fee', 'subscription', 'premium', 'charge', 'money', 'plan'],
        weight: 2,
    },
    {
        intent: 'age_preference',
        patterns: [/(\d+)\s*(year|yr|age)|age\s*(range|group|bracket|preference)/i],
        keywords: ['age', 'year', 'old', 'young', 'mature', 'range', 'preference'],
        weight: 1.5,
    },
    {
        intent: 'photo_tips',
        patterns: [/(photo|picture|image|selfie|pic)\s*(tip|advice|good|best|how)/i],
        keywords: ['photo', 'picture', 'image', 'selfie', 'camera', 'upload', 'quality'],
        weight: 1.8,
    },
    {
        intent: 'statistics',
        patterns: [/(statistic|data|number|percentage|how\s*many|total|average)/i],
        keywords: ['statistics', 'data', 'numbers', 'percentage', 'total', 'average', 'count'],
        weight: 1.5,
    },
    {
        intent: 'technical_help',
        patterns: [/(technical|tech|support|help\s*me|assist|can't\s*log|password\s*reset|account\s*lock)/i],
        keywords: ['technical', 'support', 'help', 'assist', 'login', 'password', 'reset', 'locked'],
        weight: 1.5,
    },
    {
        intent: 'document_analysis',
        patterns: [/\[Document:.*\]/i, /(analy[sz]e|read|review|summarize|check|scan|what.*document|what.*file|upload)/i],
        keywords: ['document', 'file', 'analyze', 'analyse', 'read', 'review', 'upload', 'pdf', 'summarize'],
        weight: 2.5,
    },
    {
        intent: 'connection_request',
        patterns: [/(connect\s*me|i\s*want\s*(a\s*)?(connection|match|partner)|hook\s*me|find\s*me\s*(a|someone)|i\s*need\s*(a\s*)?(sugar|connection|match)|get\s*me\s*(a|connected))/i],
        keywords: ['connect', 'connection', 'match', 'partner', 'hookup', 'find', 'linked', 'pair'],
        weight: 2.5,
    },
];

export function classifyIntent(normalized: string, keywords: string[], bigrams: string[]): { intent: Intent; confidence: number; scores: Record<string, number> } {
    const scores: Record<string, number> = {};

    for (const pattern of INTENT_PATTERNS) {
        let score = 0;

        // Pattern matching (high weight)
        for (const regex of pattern.patterns) {
            if (regex.test(normalized)) {
                score += 3 * pattern.weight;
                break;
            }
        }

        // Keyword matching
        for (const keyword of pattern.keywords) {
            if (keywords.includes(keyword)) {
                score += 1 * pattern.weight;
            }
            // Check bigrams
            for (const bigram of bigrams) {
                if (bigram.includes(keyword)) {
                    score += 0.5 * pattern.weight;
                }
            }
        }

        if (score > 0) {
            scores[pattern.intent] = score;
        }
    }

    // Find best match
    let bestIntent: Intent = 'unknown';
    let bestScore = 0;

    for (const [intent, score] of Object.entries(scores)) {
        if (score > bestScore) {
            bestScore = score;
            bestIntent = intent as Intent;
        }
    }

    // Calculate confidence (0-1)
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const confidence = totalScore > 0 ? Math.min(bestScore / Math.max(totalScore * 0.5, 1), 1) : 0;

    return { intent: bestIntent, confidence, scores };
}

export function getIntentPatterns(): IntentPattern[] {
    return INTENT_PATTERNS;
}
