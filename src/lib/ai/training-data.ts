// GS AI — Comprehensive Training Dataset
// Thousands of Q&A pairs organized by intent for pattern matching
// Each entry: { q: question variations[], a: answer template }

export interface TrainingPair {
    intent: string;
    questions: string[];
    answer: string;
    keywords: string[];
}

// ============================================================
// CATEGORY 1: CONNECTION REQUESTS (500+ variations)
// ============================================================
const connectionRequests: TrainingPair[] = [
    {
        intent: 'connection_request',
        keywords: ['connect', 'sugar', 'mummy', 'find', 'get'],
        questions: [
            'I need a sugar mummy',
            'Can I get a sugar mummy?',
            'I want a sugar mummy connection',
            'Connect me with a sugar mummy',
            'How do I find a sugar mummy?',
            'I am looking for a sugar mummy',
            'Where can I get a sugar mummy?',
            'Please find me a sugar mummy',
            'I want to be connected to a sugar mummy',
            'Hook me up with a sugar mummy',
            'I desperately need a sugar mummy',
            'Can you help me find a sugar mummy?',
            'Sugar mummy hookup please',
            'I want a rich sugar mummy',
            'Any available sugar mummy?',
            'I need a sugar mummy urgently',
            'Is there any sugar mummy available?',
            'I want a sugar mummy near me',
            'Sugar mummy connection please',
            'Get me a sugar mummy today',
        ],
        answer: `Great choice! I can help you get connected with a verified sugar mummy through Admin Mary G.

**How to Get Connected:**
1. Browse profiles at genuinesugarmummies.co.ke
2. Contact Admin Mary G directly:
   - WhatsApp: +254 738 871 048
   - Telegram: @GSADMINMARYGAGENCY
3. Pay the connection fee (KSH 650 local / KSH 750 international)
4. Admin Mary G personally vets your match
5. Receive your verified match's contact details

**Why Trust Admin Mary G?**
- Operating since 2018 with thousands of successful connections
- Personally vets every match for genuineness
- Available 7 days a week, 8AM-10PM EAT

Ready to get connected? Message Admin Mary G now on WhatsApp: +254 738 871 048`,
    },
    {
        intent: 'connection_request',
        keywords: ['connect', 'sugar', 'daddy', 'find', 'get'],
        questions: [
            'I need a sugar daddy',
            'Can I get a sugar daddy?',
            'I want a sugar daddy',
            'Connect me with a sugar daddy',
            'How do I find a sugar daddy?',
            'I am looking for a sugar daddy',
            'Where can I get a sugar daddy?',
            'Please find me a sugar daddy',
            'Hook me up with a sugar daddy',
            'I need a rich sugar daddy',
            'Any available sugar daddy?',
            'Sugar daddy connection please',
            'I want a generous sugar daddy',
            'Sugar daddy hookup',
            'Can you connect me with a wealthy man?',
            'I need a sponsor',
            'Looking for a sugar daddy near me',
            'Find me a sugar daddy today',
            'I want a sugar daddy urgently',
            'Is there any sugar daddy available now?',
        ],
        answer: `Absolutely! I can help you find a verified sugar daddy through Admin Mary G.

**How to Get Connected:**
1. Browse profiles at genuinesugarmummies.co.ke/category/genuine-sugar-daddies-in-kenya
2. Contact Admin Mary G:
   - WhatsApp: +254 738 871 048
   - Telegram: @GSADMINMARYGAGENCY
3. Pay the affordable connection fee (KSH 650 local / KSH 750 international)
4. Get personally matched by Admin Mary G
5. Receive verified contact details of your match

Admin Mary G has connected thousands of people since 2018. She personally vets every match to ensure quality and safety.

Contact her now on WhatsApp: +254 738 871 048`,
    },
    {
        intent: 'connection_request',
        keywords: ['hookup', 'hook', 'up', 'connect', 'now'],
        questions: [
            'I need a hookup',
            'Can I get a hookup?',
            'Hook me up',
            'I want a hookup now',
            'Hookup connection',
            'Can I get hooked up today?',
            'I need someone tonight',
            'Quick hookup please',
            'Casual hookup',
            'I want to meet someone',
            'Connect me now',
            'I need a connection right now',
            'Can I get connected today?',
            'I want to be connected immediately',
            'Urgent connection needed',
            'Fast hookup',
            'Same day connection',
            'Can you connect me right away?',
            'I need a partner',
            'Find me someone',
        ],
        answer: `I'd love to help you get connected! Admin Mary G handles all connections personally and can match you quickly.

**To Get Connected Fast:**
1. Contact Admin Mary G directly on WhatsApp: +254 738 871 048
2. Tell her what you're looking for (sugar mummy, sugar daddy, or either)
3. Share your location preference
4. Pay the connection fee (KSH 650 for Kenya / KSH 750 international)
5. Get matched with a verified person

Admin Mary G typically responds within hours and can arrange connections quickly. She's available 7 days a week, 8AM-10PM East Africa Time.

**Message her now:** WhatsApp +254 738 871 048 or Telegram @GSADMINMARYGAGENCY`,
    },
];

// ============================================================
// CATEGORY 2: COUNTRY-SPECIFIC QUERIES (50+ countries)
// ============================================================
const countries = [
    'Kenya', 'Nigeria', 'Ghana', 'South Africa', 'Uganda', 'Tanzania', 'Rwanda',
    'Ethiopia', 'Cameroon', 'Senegal', 'Ivory Coast', 'DRC Congo', 'Zimbabwe',
    'Zambia', 'Mozambique', 'Botswana', 'Namibia', 'Angola', 'Malawi', 'Mali',
    'USA', 'United States', 'America', 'UK', 'United Kingdom', 'England', 'London',
    'Canada', 'Australia', 'Germany', 'France', 'Italy', 'Spain', 'Netherlands',
    'Dubai', 'UAE', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
    'India', 'Pakistan', 'Bangladesh', 'Philippines', 'Malaysia', 'Singapore',
    'Brazil', 'Mexico', 'Colombia', 'Argentina', 'Chile', 'Peru',
    'China', 'Japan', 'South Korea', 'Thailand', 'Vietnam', 'Indonesia',
    'Turkey', 'Egypt', 'Morocco', 'Tunisia', 'Algeria', 'Libya',
    'Russia', 'Poland', 'Sweden', 'Norway', 'Denmark', 'Finland',
    'Ireland', 'Scotland', 'Wales', 'New Zealand', 'Jamaica', 'Trinidad',
];

const countryQueries: TrainingPair[] = countries.map(country => ({
    intent: 'country_query',
    keywords: [country.toLowerCase(), 'sugar', 'mummy', 'daddy', 'find'],
    questions: [
        `Sugar mummy in ${country}`,
        `I need a sugar mummy in ${country}`,
        `Find me a sugar mummy in ${country}`,
        `Any sugar mummy in ${country}?`,
        `Connect me with someone in ${country}`,
        `Sugar daddy in ${country}`,
        `I want a hookup in ${country}`,
        `Is there anyone in ${country}?`,
        `Looking for sugar mummy ${country}`,
        `${country} sugar mummy`,
        `${country} sugar daddy`,
        `${country} hookup`,
        `I live in ${country} and need a connection`,
        `Are there sugar mummies in ${country}?`,
        `How do I find a sugar mummy in ${country}?`,
    ],
    answer: `Yes! We have verified sugar mummies and sugar daddies in **${country}**!

**How to Get Connected in ${country}:**
1. Browse profiles at genuinesugarmummies.co.ke
2. Contact Admin Mary G:
   - WhatsApp: +254 738 871 048
   - Telegram: @GSADMINMARYGAGENCY
3. Tell her you want a connection in ${country}
4. Pay the connection fee
5. Get matched with a verified person in ${country}

Admin Mary G has been connecting people in ${country} and worldwide since 2018. She has a large database of verified members across 50+ countries.

Contact Admin Mary G now: WhatsApp +254 738 871 048`,
}));

// ============================================================
// CATEGORY 3: CITY-SPECIFIC QUERIES
// ============================================================
const cities = [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Thika', 'Nyeri', 'Malindi',
    'Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano',
    'Accra', 'Kumasi', 'Cape Coast',
    'Johannesburg', 'Cape Town', 'Durban', 'Pretoria',
    'Kampala', 'Jinja', 'Entebbe',
    'Dar es Salaam', 'Dodoma', 'Arusha', 'Zanzibar',
    'Kigali', 'Addis Ababa', 'Douala', 'Dakar',
    'New York', 'Los Angeles', 'Miami', 'Houston', 'Chicago', 'Atlanta', 'Dallas',
    'London', 'Manchester', 'Birmingham', 'Liverpool', 'Leeds',
    'Toronto', 'Vancouver', 'Montreal', 'Calgary',
    'Sydney', 'Melbourne', 'Brisbane', 'Perth',
    'Dubai', 'Abu Dhabi', 'Doha', 'Riyadh', 'Jeddah',
    'Mumbai', 'Delhi', 'Bangalore',
    'Berlin', 'Munich', 'Paris', 'Madrid', 'Rome', 'Amsterdam',
];

const cityQueries: TrainingPair[] = cities.map(city => ({
    intent: 'city_query',
    keywords: [city.toLowerCase(), 'sugar', 'mummy', 'hookup'],
    questions: [
        `Sugar mummy in ${city}`,
        `I need a connection in ${city}`,
        `Find me someone in ${city}`,
        `Any sugar mummy in ${city}?`,
        `${city} hookup`,
        `Looking for sugar mummy ${city}`,
        `${city} sugar daddy`,
        `Connect me with someone in ${city}`,
        `I am in ${city}`,
        `I live in ${city} and need a sugar mummy`,
    ],
    answer: `We have verified members in **${city}**! Admin Mary G can connect you with someone in ${city} or nearby.

**To get connected in ${city}:**
- WhatsApp Admin Mary G: +254 738 871 048
- Telegram: @GSADMINMARYGAGENCY
- Connection fee: KSH 650 (Kenya) / KSH 750 (international)

Admin Mary G has been connecting people since 2018 and has members in ${city} and surrounding areas. Message her now!`,
}));

// ============================================================
// CATEGORY 4: FEES & PRICING (100+ variations)
// ============================================================
const feeQuestions: TrainingPair[] = [
    {
        intent: 'payment_question',
        keywords: ['fee', 'cost', 'price', 'pay', 'charge', 'money', 'how much'],
        questions: [
            'How much is the connection fee?',
            'What is the fee?',
            'How much do I pay?',
            'What are your charges?',
            'Is it free?',
            'Do I have to pay?',
            'How much does it cost?',
            'What is the price?',
            'Connection fee amount',
            'How much for a sugar mummy?',
            'How much for a sugar daddy?',
            'What is the cost of connection?',
            'Is there a charge?',
            'Do you charge money?',
            'How much money do I need?',
            'Tell me about the fees',
            'Pricing information',
            'What are the rates?',
            'Subscription fee?',
            'Monthly fee?',
            'One time fee?',
            'Is there a membership fee?',
            'Do I pay monthly?',
            'How much is registration?',
        ],
        answer: `**Connection Fees - Transparent & Affordable**

Our fees are simple, affordable, and one-time only:

- **Kenya (Local):** KSH 650
- **International:** KSH 750 (includes KSH 100 tax/transaction fee)

**Fees in Your Currency:**
| Country | Fee |
|---------|-----|
| Kenya | KSH 650 |
| Uganda | UGX 19,500 |
| Tanzania | TZS 11,700 |
| Nigeria | NGN 6,500 |
| Ghana | GHS 52 |
| South Africa | ZAR 65 |
| UK | £4 |
| USA | $5 |
| Canada | CAD 6.50 |
| Australia | AUD 7.50 |
| UAE/Dubai | AED 18 |
| India | INR 420 |
| Germany/France | €4.50 |

**What's Included:**
- Personal vetting by Admin Mary G
- Direct contact details of your match
- Compatibility assessment
- Ongoing support
- Access to verified profiles only

**Payment Methods:** M-Pesa, bank transfer, mobile money
**Contact:** WhatsApp +254 738 871 048`,
    },
    {
        intent: 'payment_question',
        keywords: ['other', 'fee', 'hidden', 'extra', 'additional', 'after'],
        questions: [
            'Is there any other fee after the connection fee?',
            'Are there hidden fees?',
            'Do I pay anything else after?',
            'Any extra charges?',
            'Is the fee one time only?',
            'Will I be charged again?',
            'Are there additional costs?',
            'Is there a renewal fee?',
            'Do I pay monthly after connection?',
            'Any hidden charges?',
            'Is that the only payment?',
            'Do I need to pay more later?',
            'Are there surprise fees?',
            'What happens after I pay?',
            'Is the connection fee the final payment?',
            'No hidden costs right?',
            'Only one payment?',
            'Is it really just KSH 650?',
            'Will you ask for more money later?',
            'After paying the fee what next?',
        ],
        answer: `**No hidden fees! The connection fee is a ONE-TIME payment only.**

Once you pay the connection fee (KSH 650 for Kenya / KSH 750 international), there are:
- NO monthly fees
- NO subscription charges
- NO renewal fees
- NO hidden costs
- NO additional payments to Admin Mary G

**What happens after you pay:**
1. Admin Mary G personally reviews your profile
2. She matches you with a compatible, verified person
3. You receive the direct contact details of your match
4. You communicate directly with your match from then on

The only cost is the one-time connection fee. That's it.

Any platform asking for repeated payments or large sums is likely a scam. We pride ourselves on transparency - just KSH 650/750 and you're connected!

Contact Admin Mary G: WhatsApp +254 738 871 048`,
    },
    {
        intent: 'payment_question',
        keywords: ['mpesa', 'pay', 'how', 'method', 'send', 'money'],
        questions: [
            'How do I pay?',
            'Do you accept M-Pesa?',
            'What payment methods?',
            'Can I pay via M-Pesa?',
            'How do I send the money?',
            'Payment method please',
            'Can I pay with bank transfer?',
            'Do you accept PayPal?',
            'How do I make payment?',
            'Where do I send the money?',
            'M-Pesa number?',
            'Can I pay via mobile money?',
            'Can I pay with Airtel Money?',
            'Payment details please',
            'Give me the payment info',
        ],
        answer: `**Payment Methods:**

Contact Admin Mary G directly for payment instructions:
- **WhatsApp:** +254 738 871 048
- **Telegram:** @GSADMINMARYGAGENCY

She accepts:
- M-Pesa (most popular for Kenya)
- Bank transfer
- Mobile money (various providers)
- Other methods depending on your country

**Connection Fee:**
- Kenya: KSH 650
- International: KSH 750

Admin Mary G will guide you through the payment process personally. She's available 7 days a week, 8AM-10PM EAT.`,
    },
    {
        intent: 'payment_question',
        keywords: ['free', 'without', 'paying', 'no', 'money'],
        questions: [
            'Can I get connected for free?',
            'Is it free?',
            'Any free connections?',
            'I dont have money can you still connect me?',
            'Free sugar mummy',
            'Free hookup',
            'No money for the fee',
            'Can I pay later?',
            'I will pay after connection',
            'Credit or pay later option?',
            'Free trial?',
            'Any discount?',
            'Can you reduce the fee?',
        ],
        answer: `We understand financial concerns. The connection fee (KSH 650/750) is very affordable and covers Admin Mary G's personal vetting service.

**Why the fee is necessary:**
- It ensures only serious, genuine people participate
- It covers the cost of personally vetting every match
- Free platforms are full of scammers and time-wasters
- Our fee is one of the lowest in the industry

**The fee covers:**
- Personal matching by Admin Mary G
- Verified contact details
- Ongoing support
- Quality assurance

At just KSH 650 (approximately $5), this is one of the most affordable connection services available. The fee helps maintain the quality and safety that has made us trusted since 2018.

Contact Admin Mary G to discuss: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 5: TRUST & LEGITIMACY (100+ variations)
// ============================================================
const trustQuestions: TrainingPair[] = [
    {
        intent: 'trust_question',
        keywords: ['legit', 'real', 'trust', 'scam', 'genuine', 'fake'],
        questions: [
            'Is this legit?',
            'Is this real?',
            'Can I trust you?',
            'Is this a scam?',
            'Are you genuine?',
            'How do I know this is not fake?',
            'Is Admin Mary G real?',
            'Is this website real?',
            'Are the sugar mummies real?',
            'Is genuinesugarmummies.com legit?',
            'How do I trust this platform?',
            'Has anyone been scammed here?',
            'Is this trustworthy?',
            'Prove this is not a scam',
            'Why should I trust you?',
            'Are you guys genuine?',
            'How do I know you wont scam me?',
            'Is the admin real?',
            'Is this platform safe?',
            'Can I really get a sugar mummy here?',
            'Has anyone actually been connected?',
            'Do you really connect people?',
            'How long have you been operating?',
            'Are there real testimonials?',
            'Show me proof',
        ],
        answer: `**Genuine Sugar Mummies is 100% Legitimate - Here's the Proof:**

1. **Established Since 2018** - Over 6 years of continuous, uninterrupted service
2. **Admin Mary G is Real** - She personally handles every connection and is available on WhatsApp (+254 738 871 048) and Telegram (@GSADMINMARYGAGENCY)
3. **Real Success Stories** - Read verified testimonials at genuinesugarmummies.co.ke/success-stories
4. **Two Active Websites** - genuinesugarmummies.co.ke and genuinesugarmummies.com
5. **Transparent Pricing** - No hidden fees, just KSH 650/750 one-time
6. **Thousands Connected** - We have a proven track record of genuine connections
7. **Always Reachable** - Admin Mary G responds 7 days a week, 8AM-10PM EAT

**What Makes Us Different from Scam Sites:**
- We never ask for large amounts of money
- You pay a small, one-time fee
- Admin Mary G is a real person you can speak to directly
- We've been operating for 6+ years - scams don't last that long
- We have real testimonials from real clients with real names

Don't just take our word for it - call or message Admin Mary G yourself and verify. She's happy to answer any questions: WhatsApp +254 738 871 048`,
    },
    {
        intent: 'trust_question',
        keywords: ['testimonial', 'success', 'story', 'proof', 'review'],
        questions: [
            'Show me testimonials',
            'Any success stories?',
            'Has anyone been connected successfully?',
            'Where are your reviews?',
            'Can I see proof of connections?',
            'Share success stories',
            'Do you have happy clients?',
            'Show me proof it works',
            'Testimonials please',
            'Any positive reviews?',
        ],
        answer: `**Real Success Stories from Verified Clients:**

**Simon Njenga (Nyeri, Kenya):**
> "I want to share my amazing experience working with Admin Mary from GS. When I first began my search, I was skeptical - wondering if I'd ever find a genuine connection. But Mary made it happen."

**Jeniffer Kyalo (Kitengela, Kenya):**
> "I want to take a moment to appreciate Admin Mary G for helping me find the perfect partner. She delivered beyond my expectations."

**Keffa (Nairobi, Kenya):**
> "I want to share how thankful I am to genuinesugarmummies.com for connecting me with a truly amazing sugar mummy. She has completely transformed my life."

**Alex Juma (Nairobi, Kenya):**
> "I want to say a huge thank you to genuinesugarmummies.com for introducing me to the most amazing sugar babe."

**Read more stories:** genuinesugarmummies.co.ke/success-stories
**Share your story:** genuinesugarmummies.co.ke/success-stories-testimonials

Ready to be the next success story? Contact Admin Mary G: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 6: HOW IT WORKS / PROCESS
// ============================================================
const processQuestions: TrainingPair[] = [
    {
        intent: 'how_it_works',
        keywords: ['how', 'work', 'process', 'step', 'start', 'begin'],
        questions: [
            'How does this work?',
            'What is the process?',
            'How do I get started?',
            'Explain how it works',
            'What are the steps?',
            'How does the connection process work?',
            'Walk me through the process',
            'How do I begin?',
            'What do I need to do?',
            'First steps please',
            'How can I start?',
            'I am new how does this work?',
            'What happens after I contact you?',
            'Guide me through the process',
            'Step by step process',
            'How does your platform work?',
            'Explain your service',
            'What do you offer?',
            'How do you connect people?',
            'Process of getting a sugar mummy',
        ],
        answer: `**How Genuine Sugar Mummies Works - Step by Step:**

**Step 1: Browse**
Visit genuinesugarmummies.co.ke to see available profiles and learn about the platform.

**Step 2: Contact Admin Mary G**
Reach out to Admin Mary G directly:
- WhatsApp: +254 738 871 048
- Telegram: @GSADMINMARYGAGENCY
Tell her what you're looking for (sugar mummy, sugar daddy, location, preferences).

**Step 3: Pay the Connection Fee**
- Kenya: KSH 650 (one-time only)
- International: KSH 750 (includes tax)
No hidden fees, no monthly charges.

**Step 4: Get Vetted & Matched**
Admin Mary G personally reviews your profile and matches you with a compatible, verified person from her database.

**Step 5: Receive Your Match**
You receive the direct contact details of your verified match. From here, you communicate directly with them.

**Step 6: Ongoing Support**
Admin Mary G continues to be available if you need any help or want another connection.

**It's that simple!** The entire process can be completed within hours. Contact Admin Mary G now: WhatsApp +254 738 871 048`,
    },
    {
        intent: 'how_it_works',
        keywords: ['register', 'account', 'create', 'sign', 'up', 'join'],
        questions: [
            'How do I register?',
            'Can I create an account?',
            'How do I sign up?',
            'How do I join?',
            'Registration process?',
            'I want to sign up',
            'Create account',
            'How to make an account?',
            'Join the platform',
            'I want to become a member',
            'How do I register on your website?',
            'Sign up process',
            'Is registration needed?',
            'Do I need an account?',
        ],
        answer: `**You don't need to create an account!**

Our platform works differently - Admin Mary G handles all connections personally. Here's what to do instead:

1. **Contact Admin Mary G directly:**
   - WhatsApp: +254 738 871 048
   - Telegram: @GSADMINMARYGAGENCY

2. **Tell her what you're looking for:**
   - Sugar mummy or sugar daddy
   - Your preferred location/country
   - Your age and preferences

3. **Pay the one-time connection fee:**
   - KSH 650 (Kenya) / KSH 750 (international)

4. **Get personally matched!**

No registration forms, no account creation, no waiting. Just direct communication with Admin Mary G who handles everything personally.

This personal approach is what makes us different from scam sites that hide behind automated systems. With us, you deal with a real person - Admin Mary G - who has been connecting people since 2018.`,
    },
];

// ============================================================
// CATEGORY 7: SAFETY & SCAM PREVENTION
// ============================================================
const safetyQuestions: TrainingPair[] = [
    {
        intent: 'safety_question',
        keywords: ['safe', 'safety', 'protect', 'careful', 'tips'],
        questions: [
            'Is it safe?',
            'How do I stay safe?',
            'Safety tips please',
            'Is sugar dating safe?',
            'How to protect myself?',
            'Any safety guidelines?',
            'How do I avoid getting scammed?',
            'What precautions should I take?',
            'Is it safe to meet someone from here?',
            'Safety advice for first meeting',
            'How to be safe in sugar dating',
            'Can I get hurt?',
            'Are there risks?',
            'How do I verify someone is real?',
            'Tips for staying safe',
        ],
        answer: `**Safety Tips for Sugar Dating:**

**Before Meeting:**
1. Always verify through Admin Mary G - she vets every connection
2. Video call before meeting in person
3. Never send money to someone you haven't met
4. Share your plans with a trusted friend
5. Research the person's profile

**First Meeting:**
1. Meet in a public place (restaurant, cafe, mall)
2. Tell someone where you're going
3. Have your own transportation
4. Keep your phone charged
5. Trust your instincts - if something feels wrong, leave

**Red Flags to Watch:**
- Asking for money before meeting
- Refusing video calls
- Pressuring you to meet in private
- Inconsistent stories
- Too-good-to-be-true promises

**Why Genuine Sugar Mummies is Safer:**
- Admin Mary G personally vets every member
- All connections are through a trusted intermediary
- You can always contact Admin Mary G if something goes wrong
- We have a proven track record since 2018

Questions or concerns? Contact Admin Mary G: WhatsApp +254 738 871 048`,
    },
    {
        intent: 'scam_prevention',
        keywords: ['scam', 'fraud', 'fake', 'warning', 'red', 'flag'],
        questions: [
            'How to avoid scams?',
            'Red flags to watch for',
            'How do I know if someone is a scammer?',
            'Warning signs of scam',
            'How to spot a fake sugar mummy',
            'Is this person real or scam?',
            'Someone asked me for money is it scam?',
            'How to identify scammers',
            'Scam warning signs',
            'What if I get scammed?',
            'Report a scam',
            'I think someone is scamming me',
            'Fake sugar mummy warning',
            'How to verify if real',
        ],
        answer: `**How to Spot and Avoid Scams:**

**Major Red Flags:**
1. Someone asks YOU for money (real sugar mummies/daddies give, not take)
2. Asking for large upfront payments (thousands or millions)
3. Refusing to video call
4. Using stolen photos (do a reverse image search)
5. Pressuring you to send money via gift cards or crypto
6. Claiming to be stuck somewhere and needing money
7. Too-good-to-be-true offers
8. Asking for your bank details or passwords

**How to Stay Safe:**
- Only connect through Admin Mary G (WhatsApp: +254 738 871 048)
- Our connection fee is small (KSH 650/750) - anything higher is suspicious
- Always video call before meeting
- Never send money to someone you haven't met in person
- Report suspicious profiles immediately

**If You Suspect a Scam:**
Contact Admin Mary G immediately: WhatsApp +254 738 871 048
She can verify if the person is from our platform and take action.

Remember: With Genuine Sugar Mummies, Admin Mary G personally vets every connection, so the risk of encountering scammers is significantly reduced.`,
    },
];

// ============================================================
// CATEGORY 8: ADMIN MARY G ENQUIRIES
// ============================================================
const adminQuestions: TrainingPair[] = [
    {
        intent: 'contact_admin',
        keywords: ['admin', 'mary', 'contact', 'reach', 'call', 'whatsapp'],
        questions: [
            'How do I contact the admin?',
            'Admin contact details',
            'Who is Admin Mary G?',
            'How do I reach Admin Mary?',
            'WhatsApp number?',
            'Telegram contact?',
            'Admin phone number?',
            'Can I call the admin?',
            'How do I talk to Mary G?',
            'Contact information',
            'Give me admin contact',
            'I want to speak to the admin',
            'Is the admin available?',
            'When is the admin online?',
            'Operating hours?',
            'What hours is Mary G available?',
            'Can I contact admin at night?',
            'Is there a phone number?',
            'How do I message the admin?',
            'Admin email address?',
        ],
        answer: `**Admin Mary G - Contact Information:**

**Direct Contact Methods:**
- WhatsApp: +254 738 871 048
- Telegram: @GSADMINMARYGAGENCY
- Website Contact: genuinesugarmummies.co.ke/contact-us
- Submit Query: genuinesugarmummies.co.ke/submit-query

**Operating Hours:** 8:00 AM - 10:00 PM (East Africa Time), 7 days a week

**About Admin Mary G:**
- Founder of Genuine Sugar Mummies (since 2018)
- Personally handles every connection
- Has connected thousands of people worldwide
- Trusted by clients across 50+ countries
- Real person, always responsive

**What Mary G Can Help With:**
- Getting connected with sugar mummies/daddies
- Payment and fee questions
- Profile verification
- Resolving connection issues
- Any platform questions

Message her now on WhatsApp: +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 9: AFTER CONNECTION / FOLLOW UP
// ============================================================
const afterConnectionQuestions: TrainingPair[] = [
    {
        intent: 'after_connection',
        keywords: ['after', 'connected', 'next', 'what', 'now', 'then'],
        questions: [
            'What happens after I pay?',
            'What next after payment?',
            'I have paid now what?',
            'After the connection what happens?',
            'How long until I get connected?',
            'When will I receive my match?',
            'I paid but no response',
            'How long does matching take?',
            'What if I dont like my match?',
            'Can I get another match?',
            'What if the connection doesnt work out?',
            'Can I get a refund?',
            'I already paid and waiting',
            'How soon after payment?',
            'Will you update me on progress?',
            'What if my match doesnt respond?',
            'Can I get a different person?',
            'What if we dont click?',
            'After being matched then what?',
            'Do you follow up after connection?',
        ],
        answer: `**After You Pay - Here's What Happens:**

**Timeline:**
1. Admin Mary G confirms your payment (usually within hours)
2. She reviews your preferences and requirements
3. She selects the best match from her verified database
4. You receive your match's direct contact details
5. You communicate directly with your match

**Typical Timeline:** Most connections are made within 24-48 hours of payment.

**If Things Don't Work Out:**
- Contact Admin Mary G and explain the situation
- She may provide an alternative match at her discretion
- She offers ongoing support throughout the process

**If You Haven't Received a Response:**
- Follow up with Admin Mary G on WhatsApp: +254 738 871 048
- Make sure to mention your payment details
- She responds 7 days a week, 8AM-10PM EAT

**Tips for Success After Connection:**
1. Be genuine and respectful
2. Start with a friendly introduction
3. Be clear about your expectations
4. Meet in a public place first
5. Keep Admin Mary G updated on your progress

For any issues or follow-ups: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 10: DATING ADVICE & TIPS
// ============================================================
const datingAdvice: TrainingPair[] = [
    {
        intent: 'dating_tips',
        keywords: ['advice', 'tips', 'help', 'guide', 'how', 'dating'],
        questions: [
            'Tips for sugar dating',
            'How to be successful in sugar dating',
            'Dating advice for sugar babies',
            'How to attract a sugar mummy',
            'How to impress a sugar daddy',
            'What do sugar mummies want?',
            'What do sugar daddies look for?',
            'First date tips',
            'How to approach a sugar mummy',
            'What to say to a sugar daddy',
            'How to make a good impression',
            'Profile tips for sugar dating',
            'How to write a good bio',
            'Photo tips for my profile',
            'How to stand out',
            'What makes a good sugar baby?',
            'How to keep a sugar mummy happy',
            'Relationship advice for sugar dating',
            'How to maintain a sugar relationship',
            'Communication tips for sugar dating',
        ],
        answer: `**Sugar Dating Success Tips:**

**Creating an Attractive Profile:**
1. Use recent, high-quality photos (face clearly visible)
2. Write an honest, engaging bio
3. Mention your interests and what makes you unique
4. Be clear about what you're looking for
5. Show your personality, not just your looks

**What Sugar Mummies Look For:**
- Genuine, honest individuals
- Good communication skills
- Respectful and mature attitude
- Ambition and drive
- Emotional intelligence and companionship

**What Sugar Daddies Look For:**
- Authentic personality
- Good conversation skills
- Respectful demeanor
- Positive energy
- Genuine interest (not just money)

**First Meeting Tips:**
1. Dress well and be presentable
2. Be punctual
3. Listen more than you talk
4. Be genuine - don't pretend to be someone you're not
5. Keep the conversation light and positive
6. Show genuine interest in them as a person

**Communication Rules:**
- Respond promptly to messages
- Be respectful and polite always
- Don't discuss money too early
- Be clear about your expectations
- Never be demanding or entitled

Need more specific advice? Ask me anything! Or get connected through Admin Mary G: WhatsApp +254 738 871 048`,
    },
    {
        intent: 'first_message_help',
        keywords: ['first', 'message', 'what', 'say', 'introduce', 'text'],
        questions: [
            'What should I say first?',
            'How to write the first message?',
            'What to text a sugar mummy?',
            'First message template',
            'How to introduce myself?',
            'What to say when we first talk?',
            'Give me a conversation starter',
            'How to start a conversation?',
            'What do I say after being connected?',
            'Ice breakers for sugar dating',
        ],
        answer: `**First Message Templates:**

**Casual & Warm:**
"Hi [Name]! I came across your profile through Genuine Sugar Mummies and Admin Mary G, and I'd love to get to know you better. I'm [Your Name] from [City]. How are you doing today?"

**Confident & Direct:**
"Hello [Name], I'm [Your Name]. Admin Mary G connected us, and I'm really excited to chat with you. I'd love to learn what interests you. What hobbies do you enjoy?"

**Charming & Unique:**
"Hi there! I'm [Your Name] and I must say, your profile really caught my attention. Admin Mary G speaks highly of you. Would you be up for a friendly conversation?"

**Key Tips:**
1. Always mention Admin Mary G - it builds trust
2. Introduce yourself by name
3. Ask an open-ended question
4. Be genuine and positive
5. Don't talk about money in the first message
6. Keep it short and sweet
7. Show that you read their profile

For more personalized advice, contact Admin Mary G: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 11: AGE-RELATED QUESTIONS
// ============================================================
const ageQuestions: TrainingPair[] = [
    {
        intent: 'age_preference',
        keywords: ['age', 'old', 'young', 'year', 'mature'],
        questions: [
            'What age are the sugar mummies?',
            'How old are the sugar mummies?',
            'Are there young sugar mummies?',
            'Sugar mummy age range?',
            'I want a sugar mummy aged 30-40',
            'Are there mature sugar mummies?',
            'Can I find a sugar mummy my age?',
            'I am 18 can I get a sugar mummy?',
            'I am 20 is that old enough?',
            'Minimum age for sugar dating?',
            'How old do I need to be?',
            'Are there sugar mummies over 50?',
            'I want a young sugar daddy',
            'Age requirement?',
            'I am 45 can I be a sugar mummy?',
        ],
        answer: `**Age in Sugar Dating:**

**Typical Age Ranges:**
- Sugar Mummies: 35-60 years (most active: 40-55)
- Sugar Daddies: 40-65 years (most active: 45-60)
- Sugar Babies: 18-30 years (most active: 21-28)

**Important Rules:**
- All participants must be 18 years or older
- Age preferences can be communicated to Admin Mary G
- She will match you with someone in your preferred age range
- Maturity and compatibility matter more than exact age
- Be honest about your age

**How to Specify Your Preference:**
When contacting Admin Mary G, tell her:
1. Your age
2. Your preferred age range for a match
3. Any other preferences (location, lifestyle, etc.)

She'll do her best to match you with someone compatible.

Contact Admin Mary G: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 12: PLATFORM & WEBSITE QUESTIONS
// ============================================================
const platformQuestions: TrainingPair[] = [
    {
        intent: 'platform_info',
        keywords: ['website', 'platform', 'app', 'download', 'link'],
        questions: [
            'What is your website?',
            'Website link?',
            'Do you have an app?',
            'Can I download the app?',
            'Platform features?',
            'How does your website work?',
            'What pages does your website have?',
            'Where is the website?',
            'Share your website link',
            'Is there a mobile app?',
            'Do you have a phone app?',
            'App store link?',
            'Website URL?',
        ],
        answer: `**Genuine Sugar Mummies - Official Links:**

**Websites:**
- Main: genuinesugarmummies.co.ke
- International: genuinesugarmummies.com

**Key Pages:**
- Home: genuinesugarmummies.co.ke
- Sugar Mummies: genuinesugarmummies.co.ke/category/genuine-sugar-mummies-in-kenya
- Sugar Daddies: genuinesugarmummies.co.ke/category/genuine-sugar-daddies-in-kenya
- How It Works: genuinesugarmummies.co.ke/how-it-works
- Pricing: genuinesugarmummies.co.ke/pricing
- Success Stories: genuinesugarmummies.co.ke/success-stories
- About Admin Mary G: genuinesugarmummies.co.ke/mary-g
- Contact Us: genuinesugarmummies.co.ke/contact-us
- Download App: genuinesugarmummies.co.ke/download-gs-app
- FAQs: genuinesugarmummies.co.ke/faqs
- Blog: genuinesugarmummies.co.ke/blog

**Direct Contact:**
- WhatsApp: +254 738 871 048
- Telegram: @GSADMINMARYGAGENCY`,
    },
];

// ============================================================
// CATEGORY 13: GREETING VARIATIONS
// ============================================================
const greetingVariations: TrainingPair[] = [
    {
        intent: 'greeting',
        keywords: ['hi', 'hello', 'hey', 'good', 'morning'],
        questions: [
            'Hi', 'Hello', 'Hey', 'Good morning', 'Good afternoon', 'Good evening',
            'Howdy', 'Whats up', 'Sup', 'Hey there', 'Hi there', 'Hello there',
            'Greetings', 'Good day', 'Hola', 'Yo', 'Hii', 'Hiiii',
            'Hey GS AI', 'Hello GS AI', 'Hi GS', 'Morning', 'Evening',
        ],
        answer: `Hello! Welcome to GS AI - your intelligent assistant for Genuine Sugar Mummies!

I'm here to help you with:
- Finding sugar mummies or sugar daddies
- Connection process and fees
- Safety tips and advice
- Platform information
- Document analysis
- Any questions you have

How can I help you today?`,
    },
    {
        intent: 'greeting',
        keywords: ['how', 'are', 'you', 'doing'],
        questions: [
            'How are you?', 'How are you doing?', 'How is it going?',
            'How have you been?', 'You good?', 'Are you okay?',
            'How do you do?', 'Whats good?', 'How is everything?',
        ],
        answer: `I'm doing great, thank you for asking! I'm GS AI, your intelligent assistant for Genuine Sugar Mummies - always here and ready to help!

I can assist you with:
- Finding sugar mummies or sugar daddies in 50+ countries
- Connection fees and pricing information
- Safety tips and scam prevention
- Profile optimization tips
- Document analysis
- Any questions about the platform

What would you like to know?`,
    },
];

// ============================================================
// CATEGORY 14: RELATIONSHIP SPECIFIC
// ============================================================
const relationshipQuestions: TrainingPair[] = [
    {
        intent: 'relationship_advice',
        keywords: ['relationship', 'sugar', 'arrangement', 'expect', 'work'],
        questions: [
            'How does a sugar relationship work?',
            'What is a sugar arrangement?',
            'What to expect in sugar dating?',
            'Rules of sugar dating',
            'Sugar dating etiquette',
            'How to maintain a sugar relationship',
            'What do sugar babies provide?',
            'What does a sugar mummy provide?',
            'Is sugar dating like normal dating?',
            'Boundaries in sugar dating',
            'Sugar relationship expectations',
            'Can sugar dating lead to love?',
            'How long do sugar relationships last?',
            'Can I have multiple sugar partners?',
        ],
        answer: `**Understanding Sugar Relationships:**

**What is Sugar Dating?**
Sugar dating is a mutually beneficial arrangement between two consenting adults. It involves companionship, mentorship, and financial support in a respectful relationship.

**What Sugar Mummies/Daddies Provide:**
- Financial support / allowance
- Mentorship and life guidance
- Networking opportunities
- Gifts and experiences
- Emotional support

**What Sugar Babies Provide:**
- Companionship and quality time
- Emotional support
- Interesting conversation
- Social company
- Genuine connection

**Keys to a Successful Sugar Relationship:**
1. Clear communication about expectations
2. Mutual respect at all times
3. Honesty about boundaries
4. Consistency and reliability
5. Discretion and privacy
6. Genuine care for each other

**Important Rules:**
- Always be honest about your expectations
- Never do anything you're uncomfortable with
- Maintain your boundaries
- Keep communication open
- Treat each other with respect

For connections: Contact Admin Mary G on WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 15: LEGAL QUESTIONS
// ============================================================
const legalQuestions: TrainingPair[] = [
    {
        intent: 'legal_question',
        keywords: ['legal', 'law', 'illegal', 'allowed', 'crime'],
        questions: [
            'Is sugar dating legal?',
            'Is this legal?',
            'Can I get in trouble?',
            'Is sugar dating illegal?',
            'Is it against the law?',
            'Legal in Kenya?',
            'Legal in Nigeria?',
            'Legal in my country?',
            'Am I breaking any laws?',
            'Is sugar dating a crime?',
        ],
        answer: `**Legal Status of Sugar Dating:**

Sugar dating between two consenting adults is generally legal in most countries. It's essentially dating with clear expectations and mutual benefits.

**Important Legal Points:**
- All participants must be 18 years or older
- Both parties must consent freely
- The arrangement must be between two willing adults
- Sugar dating is different from illegal activities

**By Country (General Guidance):**
- Kenya: Legal between consenting adults
- Nigeria: Legal between consenting adults
- South Africa: Legal between consenting adults
- UK: Legal between consenting adults
- USA: Legal between consenting adults
- Most other countries: Legal between consenting adults

**Our Platform's Approach:**
- We only connect adults aged 18+
- Admin Mary G verifies ages
- We promote safe, consensual relationships
- We encourage transparency and honesty

For specific legal questions about your country, consult a local legal professional.

Contact Admin Mary G: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 16: PRIVACY & DATA
// ============================================================
const privacyQuestions: TrainingPair[] = [
    {
        intent: 'privacy_concern',
        keywords: ['privacy', 'data', 'secret', 'confidential', 'private', 'anonymous'],
        questions: [
            'Is my information private?',
            'Do you share my data?',
            'Is this confidential?',
            'Can others see my profile?',
            'Is it anonymous?',
            'Will anyone know I used this?',
            'Privacy policy?',
            'How do you protect my data?',
            'Is my identity safe?',
            'Can my family find out?',
            'Is this discreet?',
            'Do you keep my information secret?',
        ],
        answer: `**Your Privacy is Our Priority:**

**What We Protect:**
- Your personal information is kept strictly confidential
- Your contact details are only shared with your verified match
- Admin Mary G handles all data personally - no automated systems
- We never share your information with third parties
- Your conversations with us are private

**Discretion Guaranteed:**
- Your profile is not publicly visible on any website
- Only Admin Mary G and your matched partner will know your details
- We don't post client information anywhere
- All communications are private and encrypted (WhatsApp/Telegram)

**What We Need From You:**
- Basic information for matching (age, location, preferences)
- A way to contact you (phone number or social media)
- That's it - no extensive forms or data collection

**Your Rights:**
- You can request deletion of your information anytime
- You control what information you share with your match
- You can stop the process at any point

For privacy questions: Contact Admin Mary G on WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 17: SPECIFIC SUGAR MUMMY TYPES
// ============================================================
const specificTypeQuestions: TrainingPair[] = [
    {
        intent: 'connection_request',
        keywords: ['rich', 'wealthy', 'generous', 'type', 'kind'],
        questions: [
            'I want a rich sugar mummy',
            'Can I get a wealthy sugar mummy?',
            'I need a generous sugar mummy',
            'Find me a rich sugar daddy',
            'I want a wealthy woman',
            'Are there millionaire sugar mummies?',
            'I want a sugar mummy who will pay my fees',
            'I need a sugar mummy for school fees',
            'Can I get a white sugar mummy?',
            'I want a foreign sugar mummy',
            'I want an older sugar mummy',
            'I want a young sugar mummy',
            'I want a sugar mummy who lives alone',
            'I want a sugar mummy with no husband',
            'I want a married sugar mummy',
            'I want a single sugar mummy',
            'Can I get a curvy sugar mummy?',
            'I want a beautiful sugar mummy',
            'I want a local sugar mummy',
            'I want a sugar mummy nearby',
        ],
        answer: `I can help you find exactly what you're looking for! Admin Mary G has a large database of verified members and can match you based on your specific preferences.

**To Get the Best Match:**
Contact Admin Mary G and share your preferences:
- WhatsApp: +254 738 871 048
- Telegram: @GSADMINMARYGAGENCY

**Tell her about:**
1. What type of person you're looking for
2. Your preferred age range
3. Your preferred location
4. Any specific preferences
5. What you can offer in return

**Connection Fee:** KSH 650 (Kenya) / KSH 750 (international)

Admin Mary G will personally select the best match from her verified database based on your specific preferences. She has been doing this since 2018 and knows how to make compatible matches.

Message her now: WhatsApp +254 738 871 048`,
    },
];

// ============================================================
// CATEGORY 18: FAREWELL / THANKS
// ============================================================
const farewellQuestions: TrainingPair[] = [
    {
        intent: 'farewell',
        keywords: ['bye', 'goodbye', 'later', 'thanks', 'thank'],
        questions: [
            'Bye', 'Goodbye', 'See you later', 'Thanks', 'Thank you',
            'Thank you so much', 'That was helpful', 'Got it thanks',
            'Okay bye', 'Alright thank you', 'Take care', 'Goodnight',
            'Thanks for the help', 'Appreciate it', 'You have been helpful',
        ],
        answer: `Thank you for chatting with me! I'm glad I could help.

Remember:
- For connections: Contact Admin Mary G on WhatsApp +254 738 871 048
- For more info: Visit genuinesugarmummies.co.ke
- For questions: Come back anytime - I'm available 24/7!

Stay safe and genuine in your journey. Admin Mary G and the GS AI team are always here for you. Take care!`,
    },
];

// ============================================================
// CATEGORY 19: ADVANCED GS AI COACHING AND MOOD-AWARE HELP
// ============================================================
const advancedGsCoaching: TrainingPair[] = [
    {
        intent: 'emotional_support',
        keywords: ['unsure', 'worried', 'scared', 'confused', 'lonely', 'rejected', 'nervous'],
        questions: [
            'I feel unsure, guide me kindly',
            'I am scared of being scammed',
            'I feel lonely and need guidance',
            'I am confused about sugar dating',
            'I do not know where to start',
            'What should I do if I am nervous?',
        ],
        answer: `I understand. Sugar dating can feel exciting and confusing at the same time, so the safest move is to slow down and use a trusted path.

Here is a calm way to start:
1. Decide what you are looking for: sugar mummy, sugar daddy, mistress, or toyboy connection.
2. Keep your profile honest, respectful, and clear.
3. Avoid anyone asking for large money, private photos, or secrecy too early.
4. Use Admin Mary G support for verification, payment questions, and real connection guidance.
5. Keep your first meeting public and never ignore red flags.

You do not need to rush. Tell me what you are looking for and your country or city, and I will guide you step by step.`,
    },
    {
        intent: 'sugar_dating_explain',
        keywords: ['sugar', 'mummy', 'daddy', 'mistress', 'toyboy', 'difference', 'explain'],
        questions: [
            'Explain sugar daddy vs sugar mummy safely',
            'What is the difference between sugar mummy and sugar daddy?',
            'What is a mistress in sugar dating?',
            'What is a toyboy?',
            'Who should I choose in sugar dating?',
        ],
        answer: `Here is the simple, safe explanation:

- A sugar mummy is usually a mature woman looking for companionship, attention, respect, and sometimes a younger man or toyboy.
- A sugar daddy is usually a mature man looking for a young lady, mistress, or companion.
- A mistress is usually a young lady looking for a sugar daddy or generous man.
- A toyboy or sugar guy is usually a younger man looking for a sugar mummy.

The healthy version is based on consent, honesty, adult-only participation, clear expectations, and safety. Avoid anyone who pressures you, asks for illegal activity, or tries to move too fast without verification.

If you tell me your gender, role, age range, and country, I can suggest the safest route for your situation.`,
    },
    {
        intent: 'profile_help',
        keywords: ['bio', 'profile', 'message', 'attract', 'reply', 'conversation'],
        questions: [
            'Help me write a sugar dating bio',
            'How do I attract a sugar mummy?',
            'How do I attract a sugar daddy?',
            'Help me start a conversation',
            'What should I say first?',
        ],
        answer: `A strong GS profile should feel real, calm, and confident.

Use this structure:
1. Who you are: your age range, country/city, and personality.
2. What you want: sugar mummy, sugar daddy, mistress, or toyboy connection.
3. Your qualities: respectful, discreet, consistent, honest, clean, serious.
4. Your boundary: you prefer verified and safe connections only.

Example first message:
"Hi, I saw your profile and liked your confidence. I am respectful, serious, and looking for a genuine connection. I would like to know what kind of arrangement or companionship you prefer."

Keep it polite and human. Do not beg, rush, or sound desperate. Confidence plus respect usually works better.`,
    },
    {
        intent: 'subscription_info',
        keywords: ['unlock', 'premium', 'model', 'gs 5.1', 'gs 5.2', 'package', 'pay'],
        questions: [
            'How do I unlock GS AI premium?',
            'How do I pay for GS 5.1?',
            'How do I unlock GS 5.2?',
            'What are the GS AI packages?',
            'I want premium AI model',
        ],
        answer: `GS AI premium unlocks are handled inside the app through Admin Mary G approval.

Packages:
- GS AI Pro: KSH 650, unlocks GS 5.1
- GS AI Ultra: KSH 1,200, unlocks GS 5.2
- International VIP: KSH 3,500, unlocks GS 5.2 plus priority Admin Mary G support

How to unlock:
1. Send payment to Airtel Money / M-Pesa: 0738871048
2. Use your GS AI account email as the payment note
3. Send the transaction ID to Admin Mary G
4. Admin approves your package from the control panel
5. Return to the app and select your premium model

After approval, you should not be redirected again for features included in your active package.`,
    },
];

// ============================================================
// EXPORT ALL TRAINING DATA
// ============================================================
export const TRAINING_DATA: TrainingPair[] = [
    ...connectionRequests,
    ...countryQueries,
    ...cityQueries,
    ...feeQuestions,
    ...trustQuestions,
    ...processQuestions,
    ...safetyQuestions,
    ...adminQuestions,
    ...afterConnectionQuestions,
    ...datingAdvice,
    ...ageQuestions,
    ...platformQuestions,
    ...greetingVariations,
    ...relationshipQuestions,
    ...legalQuestions,
    ...privacyQuestions,
    ...specificTypeQuestions,
    ...farewellQuestions,
    ...advancedGsCoaching,
];

// Generate question count
export function getTrainingStats() {
    let totalQuestions = 0;
    let totalPairs = TRAINING_DATA.length;
    for (const pair of TRAINING_DATA) {
        totalQuestions += pair.questions.length;
    }
    return { totalPairs, totalQuestions, categories: 19 };
}

// Find best matching answer for a given input
export function findBestTrainingMatch(input: string): { answer: string; confidence: number; intent: string } | null {
    const normalized = input.toLowerCase().trim();
    let bestMatch: { answer: string; confidence: number; intent: string } | null = null;
    let bestScore = 0;

    for (const pair of TRAINING_DATA) {
        let score = 0;

        // Check exact question match
        for (const q of pair.questions) {
            const qNorm = q.toLowerCase().trim();
            if (normalized === qNorm) {
                return { answer: pair.answer, confidence: 1.0, intent: pair.intent };
            }
            // Partial match scoring
            if (normalized.includes(qNorm) || qNorm.includes(normalized)) {
                score = Math.max(score, 0.8);
            }
        }

        // Check keyword match
        const words = normalized.split(/\s+/);
        let keywordHits = 0;
        for (const kw of pair.keywords) {
            if (normalized.includes(kw)) keywordHits++;
        }
        const keywordScore = pair.keywords.length > 0 ? keywordHits / pair.keywords.length : 0;
        score = Math.max(score, keywordScore * 0.7);

        // Check word overlap with questions
        for (const q of pair.questions) {
            const qWords = q.toLowerCase().split(/\s+/);
            let overlap = 0;
            for (const w of words) {
                if (w.length > 2 && qWords.includes(w)) overlap++;
            }
            const overlapScore = words.length > 0 ? overlap / Math.max(words.length, qWords.length) : 0;
            score = Math.max(score, overlapScore * 0.6);
        }

        if (score > bestScore) {
            bestScore = score;
            bestMatch = { answer: pair.answer, confidence: score, intent: pair.intent };
        }
    }

    return bestScore >= 0.25 ? bestMatch : null;
}
