export type GsModelId = 'owner-4.1' | 'mary-g-4.0' | 'gs-5.1' | 'gs-5.2';

export const GS_MODELS: Record<GsModelId, {
    label: string;
    tier: 'FREE' | 'PRO' | 'ULTRA';
    tone: string;
}> = {
    'owner-4.1': {
        label: 'Owner 4.1',
        tier: 'FREE',
        tone: 'fast, clear, and practical',
    },
    'mary-g-4.0': {
        label: 'Mary G 4.0',
        tier: 'FREE',
        tone: 'warm, direct, and loyal to official GS support',
    },
    'gs-5.1': {
        label: 'GS 5.1 Pro',
        tier: 'PRO',
        tone: 'deeper strategy, profile coaching, and safer connection planning',
    },
    'gs-5.2': {
        label: 'GS 5.2 Ultra',
        tier: 'ULTRA',
        tone: 'premium reasoning, detailed planning, and priority support guidance',
    },
};

export const GS_LINKS = {
    kenya: 'https://genuinesugarmummies.co.ke',
    global: 'https://genuinesugarmummies.com',
    sugarMummies: 'https://genuinesugarmummies.co.ke/category/genuine-sugar-mummies-in-kenya',
    sugarDaddies: 'https://genuinesugarmummies.co.ke/category/genuine-sugar-daddies-in-kenya',
    howItWorks: 'https://genuinesugarmummies.co.ke/how-it-works',
    pricing: 'https://genuinesugarmummies.co.ke/pricing',
    successStories: 'https://genuinesugarmummies.co.ke/success-stories',
    contact: 'https://genuinesugarmummies.co.ke/contact-us',
    download: 'https://genuinesugarmummies.co.ke/base-release.apk',
    whatsapp: 'https://wa.me/254738871048',
    telegram: 'https://t.me/GSADMINMARYGAGENCY',
};

export const GS_AI_PAYMENT = {
    number: '0738871048',
    pro: 'KSH 650',
    ultra: 'KSH 1,200',
    vip: 'KSH 3,500',
};

const GS_TOPIC_KEYWORDS = [
    'sugar', 'mummy', 'mummies', 'mommy', 'mum', 'mature lady', 'daddy', 'daddies', 'mistress',
    'toyboy', 'sugarboy', 'sugar guy', 'sugarguy', 'sugar baby', 'arrangement', 'allowance',
    'dating', 'date', 'relationship', 'match', 'matches', 'profile', 'bio', 'photo', 'picture',
    'connection', 'connect', 'kenya', 'uganda', 'tanzania', 'rwanda', 'east africa', 'uk', 'usa',
    'mary', 'admin', 'genuine', 'gs', 'website', 'app', 'download', 'telegram', 'whatsapp',
    'payment', 'fee', 'package', 'premium', 'subscription', 'verify', 'verification', 'scam',
    'safe', 'safety', 'login', 'register', 'account', 'password', 'support', 'contact', 'message',
    'conversation', 'chat', 'time', 'today', 'now', 'urgent', 'worried', 'confused', 'lonely',
    'hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'how are you',
    'thanks', 'thank', 'help',
];

const OUTSIDE_TOPIC_KEYWORDS = [
    'code', 'javascript', 'python', 'homework', 'essay', 'politics', 'election', 'crypto',
    'forex', 'bitcoin', 'medical', 'diagnose', 'medicine', 'recipe', 'football', 'movie',
    'lyrics', 'hack', 'malware', 'weapon',
];

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.heic', '.avif'];

export function normalizeGsModel(model?: string): GsModelId {
    if (model && model in GS_MODELS) return model as GsModelId;
    return 'mary-g-4.0';
}

export function isPremiumGsModel(model: GsModelId): boolean {
    return GS_MODELS[model].tier !== 'FREE';
}

export function canUseGsModel(model: GsModelId, plan?: string | null, role?: string | null): boolean {
    if (!isPremiumGsModel(model)) return true;
    if (role === 'ADMIN') return true;
    const normalizedPlan = (plan || 'FREE').toUpperCase();
    if (model === 'gs-5.1') return normalizedPlan === 'PRO' || normalizedPlan === 'ULTRA';
    return normalizedPlan === 'ULTRA';
}

export function getModelDailyLimit(model: GsModelId, plan?: string | null, role?: string | null): number {
    if (role === 'ADMIN') return 999999;
    if (model === 'gs-5.2' || (plan || '').toUpperCase() === 'ULTRA') return 999999;
    if (model === 'gs-5.1' || (plan || '').toUpperCase() === 'PRO') return 50;
    if (model === 'mary-g-4.0') return 20;
    return 10;
}

export function buildDailyLimitResponse(model: GsModelId): string {
    const info = GS_MODELS[model];
    return [
        `You have reached today's ${info.label} message limit.`,
        '',
        'You can continue tomorrow, or unlock a GS AI package for more conversation depth and higher limits.',
        '',
        `GS AI Pro (${GS_AI_PAYMENT.pro}) unlocks GS 5.1 with 50 daily messages.`,
        `GS AI Ultra (${GS_AI_PAYMENT.ultra}) unlocks GS 5.2 with unlimited premium guidance.`,
        '',
        `To unlock, send payment to Airtel Money / M-Pesa: **${GS_AI_PAYMENT.number}**, then send the transaction ID to [Admin Mary G](${GS_LINKS.whatsapp}).`,
    ].join('\n');
}

export function isImageUpload(fileName?: string): boolean {
    if (!fileName) return false;
    const lower = fileName.toLowerCase();
    return IMAGE_EXTENSIONS.some(ext => lower.endsWith(ext));
}

export function isLikelyGsTopic(message: string): boolean {
    const lower = message.toLowerCase();
    const hasGsTopic = GS_TOPIC_KEYWORDS.some(keyword => lower.includes(keyword));
    const hasOnlyOutsideTopic = OUTSIDE_TOPIC_KEYWORDS.some(keyword => lower.includes(keyword)) && !hasGsTopic;
    return hasGsTopic && !hasOnlyOutsideTopic;
}

export function buildOffTopicResponse(): string {
    return [
        'I need to keep this chat focused on Genuine Sugar Mummies support, sugar dating guidance, safety, profiles, payments, app download help, and Admin Mary G services.',
        '',
        'Ask me about finding a sugar mummy or sugar daddy, creating a better profile, avoiding scams, package payments, verification, or how to contact Admin Mary G.',
        '',
        `Official pages: [Genuine Sugar Mummies Kenya](${GS_LINKS.kenya}), [How it works](${GS_LINKS.howItWorks}), [Contact Admin Mary G](${GS_LINKS.contact}).`,
    ].join('\n');
}

export function buildImageDisclaimerResponse(): string {
    return [
        'I can help with dating profile photo advice, safety checks, and whether a picture looks suitable for a GS profile.',
        '',
        'I cannot identify a person in an uploaded image or make private claims about them. For real verification or urgent support, please contact Admin Mary G directly.',
        '',
        `Open support: [WhatsApp Admin Mary G](${GS_LINKS.whatsapp}) or [Telegram Admin Mary G](${GS_LINKS.telegram}).`,
    ].join('\n');
}

export function buildUpgradeResponse(model: GsModelId): string {
    const info = GS_MODELS[model];
    return [
        `${info.label} is a ${info.tier} model. It can be unlocked inside GS AI after Admin Mary G approves your package.`,
        '',
        '**GS AI packages**',
        `- GS AI Pro: ${GS_AI_PAYMENT.pro} - unlocks GS 5.1`,
        `- GS AI Ultra: ${GS_AI_PAYMENT.ultra} - unlocks GS 5.2`,
        `- International VIP: ${GS_AI_PAYMENT.vip} - GS 5.2 plus priority Admin Mary G support`,
        '',
        `Send payment to Airtel Money / M-Pesa: **${GS_AI_PAYMENT.number}**.`,
        'Use your GS AI account email as the payment note, then send the transaction ID to Admin Mary G for approval.',
        '',
        `Send transaction ID: [WhatsApp Admin Mary G](${GS_LINKS.whatsapp})`,
    ].join('\n');
}

function detectMood(message?: string): 'worried' | 'thankful' | 'urgent' | 'confused' | 'neutral' {
    const lower = (message || '').toLowerCase();
    if (/(urgent|now|quick|asap|immediately|please help)/.test(lower)) return 'urgent';
    if (/(confused|don't understand|dont understand|how|what should i do|explain)/.test(lower)) return 'confused';
    if (/(scared|worried|afraid|nervous|unsure|sad|lonely|heartbroken|rejected)/.test(lower)) return 'worried';
    if (/(thanks|thank you|appreciate|bless)/.test(lower)) return 'thankful';
    return 'neutral';
}

function humanOpening(mood: ReturnType<typeof detectMood>): string {
    if (mood === 'worried') return 'I hear you. Let us slow it down and keep this safe. ';
    if (mood === 'urgent') return 'I understand this feels urgent. Here is the clearest safe path. ';
    if (mood === 'confused') return 'No problem, I will make it simple. ';
    if (mood === 'thankful') return 'You are welcome. I am glad to help. ';
    return '';
}

function getMaxWords(model: GsModelId): number {
    if (model === 'owner-4.1') return 150;
    if (model === 'mary-g-4.0') return 250;
    if (model === 'gs-5.1') return 500;
    return 800;
}

function truncateWords(text: string, maxWords: number): string {
    const words = text.split(/\s+/);
    if (words.length <= maxWords) return text;
    return `${words.slice(0, maxWords).join(' ')}...`;
}

function tierEnhancement(text: string, model: GsModelId, options?: { userMemories?: { key: string; value: string }[]; dbKnowledge?: string; trustScore?: number }): string {
    if (model === 'owner-4.1') {
        return `${text}\n\nFor deeper profile coaching and safer connection strategy, GS 5.1 Pro can help more.`;
    }

    if (model === 'mary-g-4.0') {
        return `${text}\n\nTell me your role, country, and what kind of connection you want, and I will guide you more clearly.`;
    }

    const memoryHint = options?.userMemories?.slice(0, 3).map(m => `${m.key}: ${m.value}`).join('; ');
    const trustHint = typeof options?.trustScore === 'number' ? `\n\nAccount trust signal: ${Math.round(options.trustScore)}/100. Keep conversations respectful and consistent to build more confidence.` : '';

    if (model === 'gs-5.1') {
        return `${text}\n\n**Pro next step:** Share your age range, location, profile bio, and whether you want a sugar mummy, sugar daddy, mistress, or toyboy connection. I can then shape a specific message and profile strategy for you.${memoryHint ? `\n\nWhat I remember: ${memoryHint}` : ''}${trustHint}`;
    }

    return `${text}\n\n**Ultra strategy layer:** I can help you plan the full journey: profile positioning, first message, follow-up timing, red-flag reading, payment safety, and how to speak with Admin Mary G for approval. If you paste your profile or a conversation, I can review it like a personal dating consultant.${memoryHint ? `\n\nWhat I remember about you: ${memoryHint}` : ''}${trustHint}`;
}

export function enrichGsResponse(response: string, model: GsModelId, options?: { userName?: string; isDocument?: boolean; userMessage?: string; userMemories?: { key: string; value: string }[]; dbKnowledge?: string; trustScore?: number }): string {
    const namePrefix = options?.userName ? `${options.userName}, ` : '';
    let cleaned = response
        .replace(/genuinesugarmummies\.co\.ke(?!\])/g, `[genuinesugarmummies.co.ke](${GS_LINKS.kenya})`)
        .replace(/genuinesugarmummies\.com(?!\])/g, `[genuinesugarmummies.com](${GS_LINKS.global})`)
        .replace(/\+254\s*738\s*871\s*048/g, `[+254 738 871 048](${GS_LINKS.whatsapp})`)
        .replace(/@GSADMINMARYGAGENCY/g, `[@GSADMINMARYGAGENCY](${GS_LINKS.telegram})`);

    const hasOfficialCta = cleaned.includes(GS_LINKS.kenya) || cleaned.includes(GS_LINKS.whatsapp) || cleaned.includes('Admin Mary G');
    if (!hasOfficialCta) {
        cleaned += `\n\nFor official help, use [Admin Mary G support](${GS_LINKS.contact}) or [WhatsApp](${GS_LINKS.whatsapp}).`;
    }

    const mood = detectMood(options?.userMessage);
    const opening = humanOpening(mood);
    const shouldMentionApp = /(download|app|install|apk)/i.test(options?.userMessage || cleaned);
    if (shouldMentionApp && !cleaned.includes(GS_LINKS.download)) {
        cleaned += `\n\nYou can also use the Android app here: [Click to download](${GS_LINKS.download}).`;
    }

    cleaned = tierEnhancement(cleaned, model, options);
    cleaned = truncateWords(cleaned, getMaxWords(model));

    return `${namePrefix}${opening}${cleaned}`;
}

export function buildWelcomeKnowledge(): string {
    return [
        'GS AI is the official support intelligence for Genuine Sugar Mummies and Admin Mary G.',
        '',
        'I can guide you through finding a sugar mummy, sugar daddy, mistress, or toyboy connection, choosing the correct package, avoiding scams, improving your profile, and downloading the GS dating app.',
        '',
        `Start here: [How it works](${GS_LINKS.howItWorks})`,
        `Browse members: [Sugar mummies](${GS_LINKS.sugarMummies}) and [Sugar daddies](${GS_LINKS.sugarDaddies})`,
        `Contact support: [Admin Mary G WhatsApp](${GS_LINKS.whatsapp})`,
    ].join('\n');
}
