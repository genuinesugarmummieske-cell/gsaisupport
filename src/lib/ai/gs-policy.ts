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

const GS_TOPIC_KEYWORDS = [
    'sugar', 'mummy', 'mummies', 'mommy', 'daddy', 'daddies', 'mistress', 'toyboy', 'sugarboy',
    'dating', 'date', 'relationship', 'match', 'matches', 'profile', 'bio', 'photo', 'picture',
    'connection', 'connect', 'kenya', 'uganda', 'tanzania', 'rwanda', 'east africa', 'uk', 'usa',
    'mary', 'admin', 'genuine', 'gs', 'website', 'app', 'download', 'telegram', 'whatsapp',
    'payment', 'fee', 'package', 'premium', 'subscription', 'verify', 'verification', 'scam',
    'safe', 'safety', 'login', 'register', 'account', 'password', 'support', 'contact',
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
        `The ${info.label} model is a ${info.tier} feature.`,
        '',
        'Upgrade through the official GS pricing page, then Admin Mary G can activate your AI package from the control panel. Once approved, the premium model unlocks for your account.',
        '',
        `Upgrade here: [GS packages and pricing](${GS_LINKS.pricing})`,
        `Need help now: [WhatsApp Admin Mary G](${GS_LINKS.whatsapp})`,
    ].join('\n');
}

export function enrichGsResponse(response: string, model: GsModelId, options?: { userName?: string; isDocument?: boolean }): string {
    const modelInfo = GS_MODELS[model];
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

    const footer = [
        '',
        `Model: ${modelInfo.label}. I stay focused on GS dating support, official website guidance, scam safety, and Admin Mary G service.`,
        `Download the GS dating app: [Click to download](${GS_LINKS.download}).`,
    ].join('\n');

    return `${namePrefix}${cleaned}${footer}`;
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
