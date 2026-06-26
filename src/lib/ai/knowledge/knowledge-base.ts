// GS AI — Massive Knowledge Base
// Comprehensive sugar dating knowledge covering 50+ countries worldwide

export interface KnowledgeArticle {
    id: string;
    category: string;
    title: string;
    content: string;
    tags: string[];
    countries?: string[];
}

export const KNOWLEDGE_BASE: KnowledgeArticle[] = [
    // ============ WHAT IS SUGAR DATING ============
    {
        id: 'sd-001', category: 'sugar-dating', title: 'What is Sugar Dating',
        content: `Sugar dating is a type of relationship where one partner (the sugar mummy or sugar daddy) provides financial support, gifts, or lifestyle benefits to the other partner (the sugar baby) in exchange for companionship, emotional connection, and mutual respect. Unlike traditional dating, sugar relationships are built on clear expectations and mutual agreements from the start. Sugar mummies are typically successful, mature women aged 35-60+ who seek younger, attractive companions. Sugar daddies are successful, established men who provide financial support in exchange for companionship. The key to successful sugar dating is honesty, respect, clear communication, and agreed-upon boundaries. Sugar dating exists in virtually every country worldwide and has grown significantly with the rise of dedicated platforms and apps.`,
        tags: ['sugar', 'dating', 'definition', 'explain', 'what', 'meaning', 'arrangement', 'relationship'],
    },
    {
        id: 'sd-002', category: 'sugar-dating', title: 'Sugar Mummy vs Sugar Daddy',
        content: `A sugar mummy is a wealthy, mature woman (typically 35-60+) who provides financial support, gifts, travel, and lifestyle benefits to a younger partner in return for companionship, attention, and emotional connection. Sugar mummies are often successful businesswomen, executives, entrepreneurs, or professionals. A sugar daddy is a wealthy, older man who provides similar financial support to a younger partner. Both types of sugar relationships are based on mutual benefit, clear communication, and agreed-upon expectations. On our platform, you can find both verified sugar mummies and sugar daddies from over 50 countries worldwide.`,
        tags: ['sugar', 'mummy', 'daddy', 'difference', 'compare', 'types'],
    },
    {
        id: 'sd-003', category: 'sugar-dating', title: 'How Sugar Dating Works',
        content: `Sugar dating follows a straightforward process: 1) Create a profile on the platform with genuine photos and an honest description. 2) Browse profiles of potential sugar mummies or sugar daddies based on your preferences (location, age, interests). 3) Send a thoughtful introductory message showing genuine interest. 4) Have an initial conversation to discuss expectations, boundaries, and compatibility. 5) Arrange a first meeting in a safe, public place. 6) Establish the terms of the arrangement if both parties agree. 7) Maintain open communication throughout the relationship. Tips: Be honest about what you are looking for, never send money before meeting, verify the identity of the other person, and always prioritize your safety.`,
        tags: ['how', 'works', 'process', 'steps', 'guide', 'getting', 'started'],
    },
    {
        id: 'sd-004', category: 'sugar-dating', title: 'Benefits of Sugar Dating',
        content: `Sugar dating offers unique benefits for both parties: For Sugar Babies: Financial support and stability, mentorship and career guidance from experienced partners, luxury lifestyle experiences (travel, dining, events), networking opportunities, and personal growth. For Sugar Mummies/Daddies: Companionship and emotional connection, youthful energy and excitement, no complications of traditional relationships, clear expectations from the beginning, and the satisfaction of helping someone grow. Both parties benefit from honest communication, mutual respect, and the freedom to define the relationship on their own terms.`,
        tags: ['benefits', 'advantages', 'why', 'pros', 'worth'],
    },

    // ============ SAFETY & SCAM PREVENTION ============
    {
        id: 'sf-001', category: 'safety', title: 'How to Stay Safe in Sugar Dating',
        content: `Safety should always be your top priority in sugar dating. Essential safety rules: 1) Never send money to someone you haven't met in person. This is the #1 rule — genuine sugar mummies and daddies will never ask you for money. 2) Always meet in public places for the first few dates (restaurants, cafes, hotels). 3) Tell a trusted friend about your meeting — share the location, time, and the person's details. 4) Video call before meeting to verify identity. 5) Never share your banking details, passwords, or personal documents. 6) Trust your instincts — if something feels wrong, walk away. 7) Use the platform's messaging system initially rather than giving out your personal number. 8) Report suspicious profiles immediately. 9) Don't rush into financial arrangements. 10) Verify the person's identity through multiple means (social media, video calls, reverse image search).`,
        tags: ['safe', 'safety', 'protect', 'protection', 'rules', 'tips', 'secure', 'precautions'],
    },
    {
        id: 'sf-002', category: 'safety', title: 'Common Sugar Dating Scams to Avoid',
        content: `Watch out for these common scams: 1) ADVANCE FEE SCAM: They claim to be a rich sugar mummy/daddy but ask you to pay a "registration fee," "agent fee," or "connection fee" first — ALWAYS A SCAM. 2) FAKE PROFILE SCAM: They use stolen photos of attractive people. Do a reverse image search on Google. 3) MONEY TRANSFER SCAM: They send you money and ask you to forward part of it — the original payment is fraudulent. 4) GIFT CARD SCAM: They ask you to buy gift cards and send the codes. No legitimate sugar partner does this. 5) IMPERSONATION SCAM: They pretend to be a celebrity or known wealthy person. 6) ROMANCE SCAM: They build emotional connection over weeks then ask for emergency money. 7) BLACKMAIL SCAM: They request intimate photos then threaten to share them. RED FLAGS: Refuses video calls, asks for money before meeting, story keeps changing, too good to be true offers, rushed urgency, poor grammar claiming to be from an English-speaking country.`,
        tags: ['scam', 'scams', 'fraud', 'fake', 'avoid', 'prevent', 'detect', 'red', 'flags', 'warning'],
    },
    {
        id: 'sf-003', category: 'safety', title: 'Red Flags in Sugar Dating',
        content: `Warning signs that someone may not be genuine: 1) They refuse to video call or make excuses every time. 2) They ask for money or financial details before meeting. 3) Their photos look too professional or like model shots (could be stolen). 4) They claim extreme wealth but have no verifiable social media presence. 5) They push for very personal information too quickly. 6) Their story has inconsistencies. 7) They create artificial urgency ("I need the money today"). 8) They want to move communication off the platform immediately. 9) They avoid answering direct questions. 10) They get aggressive or threatening when questioned. If you spot any of these red flags, stop communication and report the profile to our platform immediately.`,
        tags: ['red', 'flags', 'warning', 'signs', 'careful', 'suspicious', 'fake', 'danger'],
    },
    {
        id: 'sf-004', category: 'safety', title: 'Meeting Safety Guide',
        content: `When meeting a sugar partner for the first time: BEFORE: 1) Video call at least once to verify they match their photos. 2) Research them online (social media, LinkedIn). 3) Tell a friend the exact location, time, and their details. 4) Arrange your own transportation. 5) Have a fully charged phone. DURING: 1) Meet in a busy, public place. 2) Don't accept drinks from strangers or leave yours unattended. 3) Keep your own vehicle or ride service available. 4) Don't share your home address on the first date. 5) Trust your gut — leave if uncomfortable. AFTER: 1) Check in with your trusted friend. 2) Don't feel pressured to go to a private location. 3) Take time to evaluate the person before committing to an arrangement.`,
        tags: ['meeting', 'first', 'date', 'person', 'face', 'offline', 'safety', 'guide', 'tips'],
    },
    {
        id: 'sf-005', category: 'safety', title: 'Online Safety and Privacy',
        content: `Protect your online privacy: 1) Use a separate email for sugar dating platforms. 2) Don't use your real full name initially. 3) Be careful about photos that show identifiable locations. 4) Don't share your workplace details early on. 5) Use strong, unique passwords. 6) Enable two-factor authentication. 7) Don't click suspicious links. 8) Be careful about sharing on social media. 9) Use the platform's built-in messaging. 10) Report and block anyone who makes you uncomfortable. Your personal data on our platform is encrypted and never shared with third parties.`,
        tags: ['online', 'safety', 'privacy', 'internet', 'digital', 'data', 'protect', 'information'],
    },

    // ============ PROFILE TIPS ============
    {
        id: 'pr-001', category: 'profile', title: 'Creating an Attractive Profile',
        content: `Your profile is your first impression — make it count: PHOTOS: Use 3-5 high-quality, recent photos. Include a clear face shot, a full body photo, and lifestyle photos. Natural lighting looks best. Smile genuinely. Avoid heavy filters. Show your real appearance. BIO: Write a genuine, engaging description. Include your interests, what you enjoy doing, and what you bring to a relationship. Be specific — "I love hiking, Italian cooking, and live jazz" is better than "I like fun." Be honest about what you're looking for. WHAT TO AVOID: Don't use someone else's photos. Don't list demands as your entire bio. Don't be negative. Don't leave your profile empty. Don't use group photos as your main picture.`,
        tags: ['profile', 'create', 'attractive', 'bio', 'description', 'improve', 'optimize', 'better', 'tips'],
    },
    {
        id: 'pr-002', category: 'profile', title: 'Photo Tips for Sugar Dating',
        content: `Photos that get more attention: 1) MAIN PHOTO: A clear, well-lit headshot with a genuine smile. This is the most important one. 2) FULL BODY: A flattering full body photo in nice clothing. 3) LIFESTYLE: Photos showing your interests (traveling, dining, sports, etc.). 4) DRESSED UP: At least one photo in formal/semi-formal wear. 5) NATURAL: A casual, everyday photo that shows the real you. TECHNICAL TIPS: Use natural daylight, avoid harsh flash. Keep backgrounds clean. Use portrait mode for blurry backgrounds. Look at the camera. Have a friend take your photos rather than using all selfies. Update your photos regularly (at least every 6 months).`,
        tags: ['photo', 'picture', 'image', 'selfie', 'camera', 'tips', 'quality', 'attractive'],
    },

    // ============ COMMUNICATION ============
    {
        id: 'cm-001', category: 'communication', title: 'How to Write the Perfect First Message',
        content: `Your first message determines if you get a response. DO: 1) Mention something specific from their profile — shows you actually read it. 2) Ask an open-ended question. 3) Be warm, respectful, and genuine. 4) Keep it concise (3-5 sentences). 5) Show your personality. EXAMPLES: "Hi [Name], I noticed you love traveling to Southeast Asia — I just got back from Bali! What was your favorite destination?" or "Hello! Your profile really caught my attention. I love that you're into entrepreneurship. I'd love to hear about your business journey over coffee sometime." DON'T: Don't send "hey" or "hi" alone. Don't copy-paste generic messages. Don't be overly sexual. Don't lead with your financial expectations. Don't write an essay.`,
        tags: ['first', 'message', 'icebreaker', 'opener', 'conversation', 'start', 'write', 'text'],
    },
    {
        id: 'cm-002', category: 'communication', title: 'Communication Tips for Sugar Relationships',
        content: `Building strong communication: 1) Be honest about your expectations from the beginning. 2) Listen actively — remember details they share. 3) Respond within a reasonable time. 4) Use their name in conversations. 5) Share about yourself too — relationships are two-way. 6) Discuss boundaries early and respect them. 7) Don't play games — be direct. 8) Show appreciation and gratitude. 9) Maintain consistent communication. 10) Address conflicts calmly and maturely. Remember, sugar relationships require better communication than traditional ones because the expectations are more explicit.`,
        tags: ['communication', 'tips', 'talk', 'conversation', 'chat', 'messaging', 'respond'],
    },

    // ============ RELATIONSHIP ADVICE ============
    {
        id: 'ra-001', category: 'relationship', title: 'Sugar Relationship Etiquette',
        content: `The golden rules of sugar relationship etiquette: 1) RESPECT: Treat your partner with dignity regardless of the financial arrangement. 2) PUNCTUALITY: Value your partner's time by being on time. 3) DISCRETION: Keep the details of your arrangement private. 4) GROOMING: Present yourself well — dress appropriately for the occasion. 5) GRATITUDE: Show genuine appreciation, not just for financial support, but for their company and time. 6) HONESTY: Be upfront about what you can and cannot offer. 7) BOUNDARIES: Respect agreed-upon boundaries without pushing. 8) RELIABILITY: Follow through on your commitments. 9) COMMUNICATION: Talk about issues before they become problems. 10) EXCLUSIVITY: Be clear about whether the relationship is exclusive or not.`,
        tags: ['relationship', 'etiquette', 'rules', 'behavior', 'manners', 'conduct', 'proper'],
    },
    {
        id: 'ra-002', category: 'relationship', title: 'Sugar Dating Arrangement Advice',
        content: `Setting up a successful arrangement: 1) Discuss expectations clearly before agreeing to anything. 2) Both parties should feel comfortable with the terms. 3) Common arrangement types include: monthly allowance, per-meeting arrangement, experience-based (travel, mentorship), or hybrid models. 4) Never agree to terms you are uncomfortable with. 5) Start with a trial period to see if you are compatible. 6) Revisit and adjust the arrangement as the relationship evolves. 7) Keep records of any financial agreements. 8) Remember that genuine sugar relationships involve more than just money — companionship, mentorship, and emotional connection matter. 9) Both parties should maintain their independence and personal goals.`,
        tags: ['arrangement', 'agreement', 'terms', 'allowance', 'expectation', 'negotiate', 'setup'],
    },

    // ============ COUNTRY-SPECIFIC KNOWLEDGE ============
    {
        id: 'co-001', category: 'countries', title: 'Sugar Dating in Kenya',
        content: `Kenya is one of Africa's most active sugar dating markets. Major cities: Nairobi (largest, most active), Mombasa (coastal resort city), Kisumu, Nakuru, and Eldoret. Sugar mummies in Kenya are typically successful businesswomen, politicians, and professionals aged 35-55. The Nairobi dating scene is vibrant with many wealthy women seeking younger companions. Tips: Nairobi's Westlands, Karen, and Kilimani neighborhoods have the highest concentration of wealthy singles. Mombasa offers a more relaxed, resort-style dating scene. Sugar dating is not illegal in Kenya, but discretion is valued. Popular meeting spots include high-end restaurants, shopping malls like The Hub Karen, and hotels like Sarova Stanley and Radisson Blu. The average sugar mummy in Kenya may offer KES 30,000-150,000+ monthly depending on the arrangement.`,
        tags: ['kenya', 'nairobi', 'mombasa', 'africa', 'east', 'kisumu'],
        countries: ['Kenya'],
    },
    {
        id: 'co-002', category: 'countries', title: 'Sugar Dating in Nigeria',
        content: `Nigeria has one of the largest sugar dating communities in Africa. Major cities: Lagos (the economic capital and most active city), Abuja (political capital, many wealthy politicians and businesspeople), Port Harcourt (oil wealth), Ibadan, and Kano. Lagos is the undisputed hub with its thriving economy and nightlife. Sugar mummies in Nigeria are often successful Nollywood personalities, business owners, bankers, and tech entrepreneurs. Tips: Victoria Island, Ikoyi, and Lekki in Lagos are the wealthiest areas. Abuja's Maitama, Asokoro, and Wuse II are prime locations. Be careful of advance fee scams — Nigeria has strict laws against fraud. Always verify before sending money. The Afrobeats and entertainment industry has made sugar dating more mainstream in Nigerian culture.`,
        tags: ['nigeria', 'lagos', 'abuja', 'africa', 'west', 'port harcourt'],
        countries: ['Nigeria'],
    },
    {
        id: 'co-003', category: 'countries', title: 'Sugar Dating in South Africa',
        content: `South Africa has a mature and well-established sugar dating scene. Major cities: Johannesburg (economic powerhouse, most active), Cape Town (lifestyle and tourism hub), Durban (coastal city), and Pretoria (administrative capital). Johannesburg's Sandton area is known as "Africa's richest square mile" — ideal for meeting wealthy sugar mummies and daddies. Cape Town's V&A Waterfront and Camps Bay attract international sugar daters. Sugar dating in South Africa benefits from excellent infrastructure, world-class restaurants, and a cosmopolitan culture. Tips: The Gautrain corridor from Johannesburg to Pretoria is a prime zone. Many wealthy South Africans are in mining, finance, and tech sectors. The country's diverse culture means sugar dating is accepted across racial and cultural lines.`,
        tags: ['south', 'africa', 'johannesburg', 'cape', 'town', 'durban', 'pretoria'],
        countries: ['South Africa'],
    },
    {
        id: 'co-004', category: 'countries', title: 'Sugar Dating in the United Kingdom',
        content: `The UK is one of Europe's most active sugar dating markets. London is the epicenter, with the highest concentration of wealthy singles in Europe. Other active cities include Manchester, Birmingham, Edinburgh, Leeds, and Bristol. London neighborhoods: Mayfair, Chelsea, Kensington, and Knightsbridge have the highest density of wealthy individuals. Sugar dating is fully legal in the UK. The average sugar mummy in London may provide £1,000-£5,000+ monthly. Tips: High-end bars and restaurants in Soho, Mayfair, and the City are popular meeting spots. Many sugar mummies are in finance, law, tech, and real estate. The UK has a sophisticated and discreet sugar dating culture with emphasis on class and refinement.`,
        tags: ['uk', 'united', 'kingdom', 'london', 'england', 'manchester', 'europe', 'britain'],
        countries: ['United Kingdom'],
    },
    {
        id: 'co-005', category: 'countries', title: 'Sugar Dating in the United States',
        content: `The United States is the world's largest sugar dating market. Top cities: New York City (most active), Los Angeles, Miami, Chicago, Houston, San Francisco, Las Vegas, Atlanta, Dallas, and Washington DC. New York's Manhattan, especially the Upper East Side, has the highest concentration of sugar mummies and daddies. Miami's South Beach is a hotspot for luxury sugar dating. Los Angeles benefits from the entertainment industry. Las Vegas attracts international sugar daters. Sugar dating is legal in all US states. The American sugar dating scene is diverse, with opportunities across every ethnic group, age range, and income level. Average arrangements range from $2,000-$10,000+ monthly depending on the city and the partner's wealth level.`,
        tags: ['usa', 'us', 'united', 'states', 'america', 'new', 'york', 'los', 'angeles', 'miami', 'chicago'],
        countries: ['United States'],
    },
    {
        id: 'co-006', category: 'countries', title: 'Sugar Dating in Ghana',
        content: `Ghana's sugar dating scene is growing rapidly, centered in Accra and Kumasi. The capital Accra, especially areas like Airport Residential, East Legon, and Cantonments, is home to many wealthy professionals and businesswomen. Ghana's hospitality culture makes sugar dating more socially accepted than in some other countries. Sugar mummies in Ghana are often entrepreneurs, bankers, politicians, and successful traders. Kumasi, as the Ashanti capital, also has a vibrant scene with wealthy traditional leaders and businesspeople. Tips: The Ghanaian economy is growing fast, creating a new generation of wealthy women. Keep in mind that Ghanaian culture values respect and traditional values, so approach potential partners with genuine courtesy.`,
        tags: ['ghana', 'accra', 'kumasi', 'africa', 'west'],
        countries: ['Ghana'],
    },
    {
        id: 'co-007', category: 'countries', title: 'Sugar Dating in UAE and Dubai',
        content: `Dubai and the UAE are luxury destinations for sugar dating, attracting wealthy individuals from across the globe. Dubai is the top city, followed by Abu Dhabi. The UAE has one of the highest concentrations of millionaires per capita in the world. Key areas: Downtown Dubai, Palm Jumeirah, Dubai Marina, and DIFC. Tip: Sugar dating exists in the UAE but requires extreme discretion due to local laws and cultural norms. Public displays of affection are restricted, and cohabitation without marriage is technically illegal for unmarried couples. Many sugar arrangements in Dubai involve lavish travel, shopping, and five-star experiences. Sugar mummies in Dubai are often expat businesswomen, real estate investors, and entrepreneurs from diverse nationalities.`,
        tags: ['uae', 'dubai', 'abu', 'dhabi', 'middle', 'east', 'gulf', 'luxury'],
        countries: ['UAE'],
    },
    {
        id: 'co-008', category: 'countries', title: 'Sugar Dating in India',
        content: `India's sugar dating scene is rapidly growing, particularly in metropolitan cities. Top cities: Mumbai (financial capital, most active), Delhi NCR, Bangalore (tech hub), Kolkata, Hyderabad, and Chennai. Mumbai's South Mumbai and BKC areas are prime spots for wealthy connections. Sugar dating in India requires discretion due to conservative social norms, but the rising middle class and changing attitudes are making it more accepted. Indian sugar mummies are often in Bollywood, fashion, business, and technology. The tech boom in Bangalore has created many young, wealthy professionals. Tips: Start with trusted platforms, be patient, and respect cultural norms about family and discretion.`,
        tags: ['india', 'mumbai', 'delhi', 'bangalore', 'asia', 'south', 'kolkata'],
        countries: ['India'],
    },
    {
        id: 'co-009', category: 'countries', title: 'Sugar Dating in Australia',
        content: `Australia has a sophisticated and growing sugar dating market. Top cities: Sydney (most active, harbour city glamour), Melbourne (cultural capital), Brisbane, Perth, and Gold Coast. Sydney's Eastern Suburbs, North Shore, and CBD are the wealthiest areas. Melbourne's South Yarra and Toorak are premium neighborhoods. Sugar dating is fully legal in Australia and socially more accepted than in many other countries. The Australian sugar dating scene emphasizes lifestyle — beach living, outdoor adventures, and a relaxed but affluent approach. Sugar mummies in Australia are often in mining, real estate, finance, and entrepreneurship. The Gold Coast and Cairns attract international sugar daters due to their resort lifestyle.`,
        tags: ['australia', 'sydney', 'melbourne', 'brisbane', 'oceania', 'perth'],
        countries: ['Australia'],
    },
    {
        id: 'co-010', category: 'countries', title: 'Sugar Dating in Canada',
        content: `Canada offers a welcoming and diverse sugar dating environment. Top cities: Toronto (the most active, financial hub), Vancouver (Pacific coast luxury), Montreal (European charm), Ottawa, and Calgary. Toronto's Yorkville, King West, and Bay Street areas are home to many wealthy professionals. Vancouver's West Vancouver and Coal Harbour attract affluent sugar daters. Sugar dating is legal in Canada. Canadian sugar dating culture tends to be polite, respectful, and egalitarian. Sugar mummies in Canada come from diverse backgrounds — finance, tech, healthcare, and real estate. The multicultural nature of Canadian cities means you'll find sugar dating across all ethnic communities.`,
        tags: ['canada', 'toronto', 'vancouver', 'montreal', 'north', 'america'],
        countries: ['Canada'],
    },
    {
        id: 'co-011', category: 'countries', title: 'Sugar Dating in Uganda',
        content: `Uganda's sugar dating scene is growing, centered in Kampala. The capital city's affluent neighborhoods like Kololo, Nakasero, and Muyenga are home to wealthy businesswomen, politicians, and professionals. Kampala's nightlife in places like Acacia Mall area and Kololo attract sugar dating connections. Entebbe, near the international airport, is another zone. Tips: The Ugandan sugar dating scene values discretion and respect. Many sugar mummies are in government, NGOs, and large businesses. Approach with genuine respect and interest. The growing East African economy is creating more opportunities for sugar dating in Uganda.`,
        tags: ['uganda', 'kampala', 'africa', 'east'],
        countries: ['Uganda'],
    },
    {
        id: 'co-012', category: 'countries', title: 'Sugar Dating in Tanzania',
        content: `Tanzania's main sugar dating city is Dar es Salaam, the economic capital. The Masaki, Oyster Bay, and Peninsula areas are the most affluent neighborhoods. Dodoma (political capital) and Arusha (tourism hub) also have emerging scenes. Sugar mummies in Tanzania include successful businesswomen, hoteliers, and professionals in the tourism industry. Zanzibar, as a tourist destination, attracts international sugar dating connections. Tips: Tanzania's warm culture and hospitality make initial connections easier. The tourism industry creates a cosmopolitan dating environment, especially in Arusha and Zanzibar.`,
        tags: ['tanzania', 'dar', 'salaam', 'dodoma', 'zanzibar', 'arusha', 'africa', 'east'],
        countries: ['Tanzania'],
    },

    // ============ PLATFORM INFO ============
    {
        id: 'pl-001', category: 'platform', title: 'About Genuine Sugar Mummies Platform',
        content: `Genuine Sugar Mummies (genuinesugarmummies.com and genuinesugarmummies.co.ke) is the world's first AI-powered platform dedicated exclusively to connecting sugar mummies, sugar daddies, and sugar babies worldwide. Our platform features: Verified profiles with trust scoring, AI-powered matching, safety first approach with scam detection, coverage in 50+ countries, community guidelines that protect all members, and the GS AI assistant to guide you. We are committed to creating a genuine, safe, and respectful environment for all members. Our mission is to eliminate scams and connect real, verified individuals for meaningful sugar relationships.`,
        tags: ['platform', 'about', 'genuine', 'sugar', 'mummies', 'website', 'site'],
    },
    {
        id: 'pl-002', category: 'platform', title: 'Platform Rules and Guidelines',
        content: `Our community rules: 1) All profiles must be genuine — no fake photos, no impersonation. 2) No solicitation of money from other users through the platform. 3) Be respectful — no harassment, threats, or abusive language. 4) Protect privacy — don't share other users' information without consent. 5) Report suspicious activity immediately. 6) Users must be 18 years or older. 7) No illegal activity of any kind. 8) No spam or promotional content. 9) Multiple accounts are not allowed. 10) Follow all local laws regarding dating and relationships. Violations may result in account suspension or permanent ban. Our AI system monitors for violations to keep the community safe.`,
        tags: ['rules', 'policy', 'policies', 'terms', 'guidelines', 'community', 'conduct'],
    },
    {
        id: 'pl-003', category: 'platform', title: 'How to Register and Get Started',
        content: `Getting started on Genuine Sugar Mummies is simple: 1) Create an account using your email address and a strong password. 2) Complete your profile with genuine photos and an honest bio. 3) Specify what you're looking for — sugar mummy, sugar daddy, or sugar baby. 4) Set your location and preferences (age range, interests, arrangement type). 5) Browse profiles of potential matches in your area or worldwide. 6) Send thoughtful messages to people you're interested in. 7) Use our AI assistant (GS AI) for guidance, safety tips, and recommendations. 8) Verify your profile to get the verified badge and increase your visibility. 9) Upgrade to premium for unlimited messaging, priority matching, and advanced features.`,
        tags: ['register', 'signup', 'account', 'join', 'start', 'create', 'getting', 'started', 'how'],
    },
    {
        id: 'pl-004', category: 'platform', title: 'Verification Process',
        content: `Our verification process ensures authenticity: PHOTO VERIFICATION: Upload a selfie holding a sign with your username — our team verifies it matches your profile photos. ID VERIFICATION (Optional): Submit a government-issued ID for the highest trust level. This information is encrypted and never shared. SOCIAL MEDIA: Link your social media profiles for additional verification. BENEFITS OF VERIFICATION: Verified badge on your profile, higher trust score, priority in search results, more messages from genuine users, and access to verified-only features. All verification data is processed securely and stored encrypted. We take your privacy extremely seriously.`,
        tags: ['verify', 'verification', 'verified', 'authentic', 'genuine', 'badge', 'trust', 'process'],
    },

    // ============ EMOTIONAL SUPPORT ============
    {
        id: 'em-001', category: 'support', title: 'Emotional Support and Encouragement',
        content: `Feeling alone or uncertain about sugar dating is completely normal. Remember: You are worthy of genuine connection and respect regardless of your financial situation or age. Everyone deserves companionship and love. It's okay to take your time finding the right match — quality over quantity always wins. Don't let rejection discourage you — it's a normal part of dating. Focus on being your authentic self. Confidence comes from self-acceptance, not perfection. You have unique qualities that make you attractive to the right person. The sugar dating community is larger than you think — there are genuine people looking for exactly what you offer. Take care of your mental health first, and the right connections will follow.`,
        tags: ['lonely', 'alone', 'sad', 'support', 'encouragement', 'confidence', 'self', 'esteem', 'worthy', 'emotional'],
    },

    // ============ LEGAL ============
    {
        id: 'lg-001', category: 'legal', title: 'Legal Considerations in Sugar Dating',
        content: `Sugar dating legality varies by country: In most countries including the US, UK, Canada, Australia, and most of Europe, sugar dating is legal as it involves consenting adults exchanging companionship. It is NOT the same as prostitution, as sugar relationships typically involve ongoing relationships with emotional connection, not transactional sexual encounters. Key legal points: 1) Both parties must be 18 or older. 2) Any arrangement must be between consenting adults. 3) It's legal to provide gifts and financial support to a partner. 4) Always understand the laws specific to your country and region. 5) In some Middle Eastern and Asian countries, sugar dating may conflict with local customs or laws — use discretion. 6) Tax implications: In some countries, large financial gifts may be subject to tax reporting requirements. When in doubt, consult with a local attorney.`,
        tags: ['legal', 'law', 'illegal', 'lawful', 'regulation', 'court', 'rules'],
    },

    // ============ TRENDS & STATISTICS ============
    {
        id: 'tr-001', category: 'trends', title: 'Sugar Dating Trends and Popular Locations',
        content: `Current sugar dating trends worldwide: TOP COUNTRIES BY ACTIVITY: 1) United States (40% of global market), 2) United Kingdom (15%), 3) Canada (8%), 4) Australia (7%), 5) Brazil (5%), 6) Nigeria (4%), 7) South Africa (4%), 8) Kenya (3%), 9) UAE (3%), 10) India (3%). FASTEST GROWING: Kenya, Nigeria, Ghana, Philippines, and Colombia are showing the fastest growth. TRENDING CITIES: New York, London, Dubai, Lagos, Nairobi, Sydney, Toronto, Miami, Johannesburg, and Bangkok. AGE DEMOGRAPHICS: Most sugar mummies are 35-55, most sugar daddies are 40-65, and most sugar babies are 18-30. TRENDS: Rise in female sugar daddies (wealthy women providing for younger men), increase in international/cross-border arrangements, growing emphasis on mentorship alongside financial support, and more professionals openly embracing sugar dating.`,
        tags: ['trend', 'trends', 'popular', 'statistics', 'numbers', 'data', 'top', 'best', 'active', 'growing'],
    },

    // ============ FAQ ============
    {
        id: 'fq-001', category: 'faq', title: 'Frequently Asked Questions',
        content: `Common questions about sugar dating: Q: Is sugar dating the same as prostitution? A: No. Sugar dating involves ongoing relationships with emotional connection, communication, and companionship. Q: How much do sugar mummies/daddies typically provide? A: This varies enormously — from gifts and experiences to monthly allowances of $500-$10,000+ depending on the city, country, and individual. Q: Do I need to be attractive to be a sugar baby? A: Sugar partners value personality, conversation, and companionship just as much as physical appearance. Being well-groomed, confident, and interesting matters more than model looks. Q: Is sugar dating safe? A: It can be if you follow safety guidelines — never send money, meet in public, verify identities, and use trusted platforms like ours. Q: Can I be a sugar baby while having a regular job? A: Absolutely. Most sugar babies have careers and sugar dating complements their lifestyle. Q: How long do sugar relationships last? A: Anywhere from a few months to several years — some even become long-term partnerships.`,
        tags: ['faq', 'question', 'questions', 'frequently', 'asked', 'common', 'answer', 'answers'],
    },

    // ============ API INFO ============
    {
        id: 'ap-001', category: 'api', title: 'GS AI API',
        content: `The GS AI API allows developers to integrate our AI capabilities into their own applications. Features: 1) Chat completions — send messages and receive AI responses. 2) Knowledge retrieval — search our extensive sugar dating knowledge base. 3) Intent classification — classify user messages by intent. 4) Entity extraction — extract countries, cities, and preferences from text. To use the API: 1) Create an account on our platform. 2) Navigate to Settings > API Keys. 3) Generate a new API key. 4) Use the key in the Authorization header of your requests. Rate limits: Free tier allows 100 requests/day. Premium allows 10,000 requests/day. Endpoints: POST /api/v1/chat, GET /api/v1/knowledge, POST /api/v1/classify.`,
        tags: ['api', 'developer', 'integration', 'key', 'endpoint', 'access', 'token', 'webhook'],
    },

    // ============ MORE COUNTRIES ============
    {
        id: 'co-013', category: 'countries', title: 'Sugar Dating in Germany',
        content: `Germany has a well-established sugar dating market. Major cities: Berlin (most active, vibrant nightlife), Munich (affluent, Munich's Maxvorstadt and Schwabing), Hamburg, Frankfurt (financial center), and Düsseldorf. Germany's strong economy creates many wealthy professionals seeking companionship. Sugar dating is legal in Germany. Tips: Germans value honesty and directness, so be upfront about expectations. Frankfurt's banking district creates opportunities with finance professionals. Berlin's cosmopolitan nature attracts international sugar daters.`,
        tags: ['germany', 'berlin', 'munich', 'frankfurt', 'hamburg', 'europe'],
        countries: ['Germany'],
    },
    {
        id: 'co-014', category: 'countries', title: 'Sugar Dating in Brazil',
        content: `Brazil is Latin America's largest sugar dating market. Top cities: São Paulo (economic powerhouse), Rio de Janeiro (glamorous lifestyle), Brasília, Belo Horizonte, and Curitiba. Brazil's warm culture and emphasis on physical appearance make sugar dating popular. São Paulo's Jardins, Vila Olímpia, and Itaim Bibi are prime neighborhoods. Rio's Leblon, Ipanema, and Copacabana attract both local and international sugar daters. Tips: Portuguese helps but English is widely understood in major cities. Brazilian sugar dating culture emphasizes fun, lifestyle, and genuine connection. Be prepared for a more affectionate and expressive dating style.`,
        tags: ['brazil', 'sao', 'paulo', 'rio', 'janeiro', 'latin', 'america', 'south'],
        countries: ['Brazil'],
    },
    {
        id: 'co-015', category: 'countries', title: 'Sugar Dating in the Philippines',
        content: `The Philippines has a fast-growing sugar dating scene. Major cities: Manila (Metro Manila is the most active), Cebu City, Davao, and Angeles. The Philippines' warm, hospitable culture and high English proficiency make it a popular destination for international sugar dating. Many sugar mummies in Manila are successful business owners, OFW returnees, and professionals. Makati, BGC (Bonifacio Global City), and Ortigas are prime areas in Manila. Tips: Filipino culture values respect, family, and modesty — approach with genuine intent. The cost of living is relatively low, making sugar dating arrangements more accessible.`,
        tags: ['philippines', 'manila', 'cebu', 'asia', 'southeast'],
        countries: ['Philippines'],
    },
    {
        id: 'co-016', category: 'countries', title: 'Sugar Dating in France',
        content: `France, and particularly Paris, is synonymous with romance and luxury dating. Paris is the undisputed center, followed by Nice, Lyon, Marseille, and Bordeaux. The 8th, 16th, and 7th arrondissements of Paris are the wealthiest areas. French sugar dating culture emphasizes sophistication, culture, and intellectual connection alongside lifestyle benefits. Sugar mummies in France are often in fashion, luxury brands, art, and business. Tips: Speaking some French is highly valued. French dating culture emphasizes the art of seduction and romance. The Côte d'Azur (French Riviera) attracts international wealth during summer.`,
        tags: ['france', 'paris', 'lyon', 'nice', 'europe', 'french'],
        countries: ['France'],
    },

    // ============ ADMIN MARY G — TRUST & LEGITIMACY ============
    {
        id: 'am-001', category: 'admin-mary', title: 'About Admin Mary G — Platform Founder',
        content: `Admin Mary G is the founder, owner, and chief administrator of Genuine Sugar Mummies — Kenya's most trusted and longest-running sugar dating platform since 2018. Mary G has personally connected thousands of genuine sugar mummies, sugar daddies, and sugar babies across East Africa and beyond. She is a verified, real, and trusted administrator who operates with full legitimacy, transparency, and professionalism. Admin Mary G is available 7 days a week from 8:00 AM to 10:00 PM (EAT — East Africa Time). She can be reached through: Phone/WhatsApp: +254 738 871 048. Telegram: @GSADMINMARYGAGENCY. Website: genuinesugarmummies.com and genuinesugarmummies.co.ke. Contact Page: genuinesugarmummies.co.ke/contact-us. Admin Mary G personally vets every connection to ensure they are genuine. She has a proven track record of successful, safe connections with real testimonials from satisfied clients across Kenya, Uganda, Tanzania, Rwanda, and beyond. When you work with Admin Mary G, you are working with a legitimate, experienced, and trustworthy service provider.`,
        tags: ['admin', 'mary', 'founder', 'owner', 'contact', 'trust', 'legitimate', 'real', 'verified', 'about', 'who'],
    },
    {
        id: 'am-002', category: 'admin-mary', title: 'Why Admin Mary G is Trustworthy and Legitimate',
        content: `There are many reasons why Admin Mary G and Genuine Sugar Mummies is the most trusted platform in the industry: 1) OPERATING SINCE 2018 — Over 6 years of proven, consistent, reliable service with thousands of successful connections. 2) REAL PERSON, REAL BUSINESS — Admin Mary G is not anonymous. She uses her real identity, phone number (+254 738 871 048), and Telegram (@GSADMINMARYGAGENCY). You can verify her at any time. 3) TESTIMONIALS FROM REAL USERS — Hundreds of satisfied clients have shared their success stories including Simon Njenga from Nyeri, Jeniffer Kyalo from Kitengela, Keffa from Nairobi, and Alex Juma from Nairobi. These are real people with real stories. 4) TWO OFFICIAL WEBSITES — genuinesugarmummies.com (international) and genuinesugarmummies.co.ke (Kenya-focused). Both are professionally maintained and regularly updated with new profiles. 5) MOBILE APP — GS App available for download (APK), showing commitment to user convenience. 6) TRANSPARENCY — Clear pricing published on the website (genuinesugarmummies.co.ke/pricing), public terms and conditions, privacy policy, and trust & safety pages. 7) AI-POWERED SUPPORT — The creation of GS AI demonstrates investment in cutting-edge technology for user support. 8) PERSONAL VETTING — Mary G personally reviews and vets connections to ensure quality and safety. 9) ACTIVE SOCIAL MEDIA — Mary's Telegram groups and channels keep users updated and engaged. 10) COMMUNITY TRUST — The platform has built a loyal community of returning users who refer friends and family. Admin Mary G delivers what she promises. Period.`,
        tags: ['trust', 'trustworthy', 'legitimate', 'legit', 'real', 'safe', 'secure', 'reliable', 'proven', 'why', 'mary', 'admin'],
    },
    {
        id: 'am-003', category: 'admin-mary', title: 'Admin Mary G — Success Stories and Testimonials',
        content: `Real testimonials from successfully connected clients: SIMON NJENGA (Nyeri, Kenya): \"I want to share my amazing experience working with Admin Mary from GS (GenuineSugarMummies). When I first began my search, I was skeptical — wondering if I'd ever find a genuine connection. But Mary made it happen.\" JENIFFER KYALO (Kitengela, Kenya): \"I want to take a moment to appreciate Admin Mary G for helping me find the perfect partner. Last year, I reached out to her because I was looking for a genuine young man. She delivered beyond my expectations.\" KEFFA (Nairobi, Kenya): \"My name is Keffa, and I live in Nairobi. I want to share how thankful I am to genuinesugarmummies.com for connecting me with a truly amazing sugar mummy. She has completely transformed my life.\" ALEX JUMA (Nairobi, Kenya): \"Hello Admin. My name is Alex Juma, and I'm from Nairobi. I want to say a huge thank you to genuinesugarmummies.com for introducing me to the most amazing sugar babe.\" These are just a few of the many success stories. New testimonials are added regularly on genuinesugarmummies.com/testimonials and genuinesugarmummies.co.ke/success-stories. Submit your own success story at genuinesugarmummies.co.ke/success-stories-testimonials.`,
        tags: ['testimonial', 'testimonials', 'success', 'stories', 'review', 'reviews', 'proof', 'experience', 'real'],
    },

    // ============ CONNECTION FEES & PRICING ============
    {
        id: 'cf-001', category: 'pricing', title: 'Connection Fees and Pricing — How Much Does It Cost',
        content: `Genuine Sugar Mummies offers transparent and affordable connection fees. Here are the current rates:

LOCAL CONNECTION (Within Kenya): KSH 650 — This covers Admin Mary G's personal vetting, profile matching, and connection service within Kenya.

INTERNATIONAL CONNECTIONS: The base fee is KSH 650 PLUS KSH 100 for international tax and transaction processing fees, totaling KSH 750 for connections outside Kenya.

COUNTRY-SPECIFIC FEES IN LOCAL CURRENCIES:
• Kenya: KSH 650 (local) / KSH 750 (international)
• Uganda: UGX 19,500 (local) / UGX 22,500 (international)
• Tanzania: TZS 11,700 (local) / TZS 13,500 (international)
• Rwanda: RWF 5,200 (local) / RWF 6,000 (international)
• Nigeria: NGN 6,500 (local) / NGN 7,500 (international)
• Ghana: GHS 52 (local) / GHS 60 (international)
• South Africa: ZAR 65 (local) / ZAR 75 (international)
• United Kingdom: £4 (local) / £4.50 (international)
• United States: $5 (local) / $5.80 (international)
• Canada: CAD 6.50 (local) / CAD 7.50 (international)
• Australia: AUD 7.50 (local) / AUD 8.70 (international)
• UAE/Dubai: AED 18 (local) / AED 21 (international)
• India: INR 420 (local) / INR 485 (international)
• Germany: €4.50 (local) / €5.20 (international)
• France: €4.50 (local) / €5.20 (international)
• Brazil: BRL 25 (local) / BRL 29 (international)
• Philippines: PHP 280 (local) / PHP 325 (international)
• Ethiopia: ETB 365 (local) / ETB 420 (international)
• Cameroon: XAF 3,250 (local) / XAF 3,750 (international)
• Congo DRC: CDF 16,250 (local) / CDF 18,750 (international)
• Zambia: ZMW 130 (local) / ZMW 150 (international)
• Zimbabwe: USD 5 (local) / USD 5.80 (international)
• Malawi: MWK 7,150 (local) / MWK 8,250 (international)
• Mozambique: MZN 325 (local) / MZN 375 (international)
• Botswana: BWP 65 (local) / BWP 75 (international)
• Angola: AOA 5,070 (local) / AOA 5,850 (international)
• Egypt: EGP 240 (local) / EGP 275 (international)
• Morocco: MAD 50 (local) / MAD 58 (international)
• Saudi Arabia: SAR 19 (local) / SAR 22 (international)
• Japan: ¥750 (local) / ¥870 (international)
• South Korea: KRW 6,500 (local) / KRW 7,500 (international)
• Malaysia: MYR 22 (local) / MYR 25 (international)
• Thailand: THB 175 (local) / THB 200 (international)
• Colombia: COP 20,000 (local) / COP 23,000 (international)
• Mexico: MXN 85 (local) / MXN 98 (international)
• Argentina: ARS 5,500 (local) / ARS 6,350 (international)

WHAT YOUR CONNECTION FEE COVERS: 1) Personal vetting by Admin Mary G to ensure your match is real and genuine. 2) Direct contact details of your matched sugar mummy or sugar daddy. 3) Profile compatibility assessment. 4) Ongoing support from Admin Mary G throughout the connection process. 5) Access to verified, pre-screened profiles only. 6) Scam protection — every connection is vetted.

WHY THE FEE IS WORTH IT: The connection fee ensures that only serious, committed individuals participate. It also allows Admin Mary G to dedicate time and resources to finding you the best possible match. Free platforms are filled with scammers, bots, and time-wasters. Our fee-based model ensures quality and genuine results.

HOW TO PAY: Visit genuinesugarmummies.co.ke/pricing or contact Admin Mary G directly on WhatsApp (+254 738 871 048) or Telegram (@GSADMINMARYGAGENCY) for payment instructions. Multiple payment methods accepted including M-Pesa, bank transfer, and mobile money services depending on your country.`,
        tags: ['fee', 'fees', 'cost', 'price', 'pricing', 'pay', 'payment', 'how', 'much', 'charge', 'connection', 'rate', 'money', 'afford', 'cheap', 'expensive', 'ksh'],
    },

    // ============ WEBSITE PAGES & HOW IT WORKS ============
    {
        id: 'wp-001', category: 'platform', title: 'Genuine Sugar Mummies Website — Full Guide',
        content: `Genuine Sugar Mummies operates two professional websites:

1) genuinesugarmummies.com — The international site covering sugar mummies and sugar daddies worldwide. Features latest verified profiles, blog posts, testimonials, and quick navigation.

2) genuinesugarmummies.co.ke — The Kenya-focused site with enhanced features including: user registration/login, mobile app download, AI Support, pricing pages, FAQ, success stories, and testimonials.

WEBSITE PAGES AND FEATURES:
• Home — Browse latest verified sugar mummy and sugar daddy profiles
• Sugar Mummies — Genuine sugar mummies in Kenya and worldwide
• Sugar Daddies — Verified sugar daddies seeking companionship
• How It Works — Step-by-step guide to getting connected
• Pricing & Plans — Transparent connection fees and payment methods
• About Us — Learn about Admin Mary G and the platform's mission
• About Admin Mary G — Mary's personal page (genuinesugarmummies.co.ke/mary-g)
• Success Stories — Real stories from successfully connected users
• Testimonials — Client reviews and feedback
• Blog — Dating tips, safety advice, and sugar dating news
• FAQs — Answers to common questions
• AI Support — GS AI assistant for instant help
• Contact Us — Reach Admin Mary G directly
• Register/Login — Create your account
• Submit Query — Send a connection request
• Privacy Policy — How your data is protected
• Terms & Conditions — Platform rules and agreements
• Trust & Safety — How we keep you safe
• Download GS App — Mobile app for Android (free APK)
• Advertise With Us — Business partnership opportunities
• Submit Testimonials — Share your success story

CATEGORIES:
• Genuine Sugar Mummies in Kenya
• Genuine Sugar Daddies in Kenya
• Sugar Mummies by County (all 47 counties)
• Sugar Daddies by County
• International Connections

The website is regularly updated with new verified profiles. Admin Mary G posts new sugar mummy and sugar daddy profiles daily.`,
        tags: ['website', 'site', 'page', 'pages', 'navigate', 'find', 'where', 'link', 'url', 'genuinesugarmummies'],
    },
    {
        id: 'wp-002', category: 'platform', title: 'How Genuine Sugar Mummies Works — Step by Step',
        content: `Getting connected through Genuine Sugar Mummies is simple and secure:

STEP 1: BROWSE PROFILES — Visit genuinesugarmummies.com or genuinesugarmummies.co.ke and browse the latest sugar mummy and sugar daddy profiles. Each profile includes details about location, interests, and what they're looking for.

STEP 2: CONTACT ADMIN MARY G — Once you find someone you're interested in, contact Admin Mary G via: WhatsApp: +254 738 871 048, Telegram: @GSADMINMARYGAGENCY, or through the website's Submit Query form.

STEP 3: PAY THE CONNECTION FEE — Pay the affordable connection fee (KSH 650 for local Kenya connections, KSH 750 for international). This ensures you're serious and allows Mary to dedicate time to finding your perfect match.

STEP 4: GET VETTED — Admin Mary G verifies your identity and intentions to protect both parties. This vetting process is what makes our platform different from scam-filled free sites.

STEP 5: GET CONNECTED — Receive direct contact details of your matched sugar mummy or sugar daddy. Mary personally ensures the connection is genuine and compatible.

STEP 6: ONGOING SUPPORT — Admin Mary G provides ongoing support throughout the connection process. If there are any issues, she is available to help resolve them.

WHY THIS PROCESS WORKS: Unlike free platforms where anyone can create a fake profile, our vetting system ensures that every connection is with a real, verified person. The connection fee filters out time-wasters and scammers, resulting in higher quality connections and better success rates.`,
        tags: ['how', 'works', 'process', 'step', 'steps', 'guide', 'connect', 'connection', 'procedure'],
    },

    // ============ TRUST & SECURITY ============
    {
        id: 'ts-001', category: 'trust', title: 'Platform Trust and Security — Why GS is Safe',
        content: `Genuine Sugar Mummies takes your safety and security extremely seriously. Here's why you can trust us:

SECURITY MEASURES:
• SSL/HTTPS encryption on all pages — your data is encrypted in transit
• Admin-vetted profiles — every connection is personally reviewed by Admin Mary G
• Scam detection — our AI system helps identify and block fraudulent accounts
• Privacy protection — your personal information is never shared without consent
• Secure payment processing — multiple trusted payment channels
• Data encryption — sensitive data is encrypted at rest
• Regular security audits — the platform is continuously monitored for vulnerabilities

TRUST INDICATORS:
• Operating since 2018 — 6+ years of proven track record
• Hundreds of verified testimonials from real users
• Published privacy policy and terms of service
• Transparent pricing — no hidden fees
• Real administrator with verifiable identity (Admin Mary G, +254 738 871 048)
• Two professional websites regularly updated
• Mobile app available for download
• Active Telegram community (@GSADMINMARYGAGENCY)
• AI-powered support system (GS AI)

DIFFERENCE BETWEEN GS AND SCAM SITES:
Scam sites: Ask for money with no service, use fake profiles, no contact information, no testimonials, disappear after payment, no website.
GS Platform: Published pricing, real admin with phone number, hundreds of testimonials, two professional websites, mobile app, AI support, 6+ years of operation, delivers genuine connections.

YOUR DATA IS SAFE: We follow data protection best practices. Your photos, contact details, and personal information are stored securely and only used for matching purposes. We never sell your data to third parties.

Remember: Admin Mary G is a real person running a real business. She has built her reputation over 6+ years by consistently delivering genuine, quality connections. Your trust is her most valuable asset.`,
        tags: ['security', 'secure', 'safe', 'safety', 'trust', 'privacy', 'data', 'protect', 'encrypted', 'ssl', 'verified'],
    },

    // ============ MORE COUNTRIES WITH CURRENCIES ============
    {
        id: 'co-017', category: 'countries', title: 'Sugar Dating in Rwanda',
        content: `Rwanda's sugar dating scene is centered in Kigali, the capital city. Kigali's Nyarutarama, Kiyovu, and Kimihurura neighborhoods are the most affluent areas with many wealthy businesswomen, diplomats, and professionals. Rwanda's rapid economic growth and modernization have created opportunities for sugar dating. Connection fee: RWF 5,200 (local) / RWF 6,000 (international). Contact Admin Mary G on +254 738 871 048 to get connected with genuine sugar mummies or sugar daddies in Rwanda.`,
        tags: ['rwanda', 'kigali', 'africa', 'east'],
        countries: ['Rwanda'],
    },
    {
        id: 'co-018', category: 'countries', title: 'Sugar Dating in Ethiopia',
        content: `Ethiopia's sugar dating market is growing, centered in Addis Ababa. The Bole and CMC areas are the most affluent neighborhoods. Ethiopia's coffee culture creates a relaxed environment for initial meetings. Connection fee: ETB 365 (local) / ETB 420 (international). Contact Admin Mary G to get connected with genuine sugar mummies or sugar daddies in Ethiopia.`,
        tags: ['ethiopia', 'addis', 'ababa', 'africa', 'east'],
        countries: ['Ethiopia'],
    },
    {
        id: 'co-019', category: 'countries', title: 'Sugar Dating in Zambia',
        content: `Zambia's sugar dating is centered in Lusaka, the capital. Kabulonga, Rhodes Park, and Ibex Hill are the affluent areas. Connection fee: ZMW 130 (local) / ZMW 150 (international). Contact Admin Mary G on WhatsApp (+254 738 871 048) or Telegram (@GSADMINMARYGAGENCY) to connect.`,
        tags: ['zambia', 'lusaka', 'africa', 'southern'],
        countries: ['Zambia'],
    },
    {
        id: 'co-020', category: 'countries', title: 'Sugar Dating in Cameroon',
        content: `Cameroon's sugar dating scene is active in Douala (economic capital) and Yaoundé (political capital). Bonanjo and Akwa in Douala are prime areas. Connection fee: XAF 3,250 (local) / XAF 3,750 (international). Contact Admin Mary G to get connected.`,
        tags: ['cameroon', 'douala', 'yaounde', 'africa', 'central'],
        countries: ['Cameroon'],
    },
    {
        id: 'co-021', category: 'countries', title: 'Sugar Dating in Egypt',
        content: `Egypt's sugar dating is centered in Cairo and Alexandria. Zamalek, Maadi, and New Cairo are affluent neighborhoods. Connection fee: EGP 240 (local) / EGP 275 (international). Discretion is important in Egypt due to cultural norms. Contact Admin Mary G to connect safely.`,
        tags: ['egypt', 'cairo', 'alexandria', 'africa', 'north', 'middle', 'east'],
        countries: ['Egypt'],
    },
    {
        id: 'co-022', category: 'countries', title: 'Sugar Dating in Colombia',
        content: `Colombia's sugar dating is vibrant in Bogotá, Medellín, and Cartagena. El Poblado in Medellín and Zona T in Bogotá are popular areas. Connection fee: COP 20,000 (local) / COP 23,000 (international). Contact Admin Mary G to connect with genuine matches in Colombia.`,
        tags: ['colombia', 'bogota', 'medellin', 'cartagena', 'latin', 'america', 'south'],
        countries: ['Colombia'],
    },
    {
        id: 'co-023', category: 'countries', title: 'Sugar Dating in Mexico',
        content: `Mexico's sugar dating is active in Mexico City, Guadalajara, Monterrey, and Cancún. Polanco and Santa Fe in CDMX are affluent areas. Connection fee: MXN 85 (local) / MXN 98 (international). Contact Admin Mary G to connect.`,
        tags: ['mexico', 'cdmx', 'guadalajara', 'monterrey', 'cancun', 'latin', 'america', 'north'],
        countries: ['Mexico'],
    },
    {
        id: 'co-024', category: 'countries', title: 'Sugar Dating in Thailand',
        content: `Thailand's sugar dating is vibrant in Bangkok, Pattaya, Phuket, and Chiang Mai. Sukhumvit and Silom in Bangkok are popular areas for affluent singles. Connection fee: THB 175 (local) / THB 200 (international). Contact Admin Mary G for genuine connections in Thailand.`,
        tags: ['thailand', 'bangkok', 'pattaya', 'phuket', 'asia', 'southeast'],
        countries: ['Thailand'],
    },
    {
        id: 'co-025', category: 'countries', title: 'Sugar Dating in Malaysia',
        content: `Malaysia's sugar dating is centered in Kuala Lumpur, Penang, and Johor Bahru. KLCC, Bangsar, and Mont Kiara are affluent KL neighborhoods. Connection fee: MYR 22 (local) / MYR 25 (international). Contact Admin Mary G to get connected.`,
        tags: ['malaysia', 'kuala', 'lumpur', 'penang', 'asia', 'southeast'],
        countries: ['Malaysia'],
    },
    {
        id: 'co-026', category: 'countries', title: 'Sugar Dating in Saudi Arabia',
        content: `Saudi Arabia's sugar dating requires extreme discretion. Riyadh, Jeddah, and Dammam are the main cities. Connection fee: SAR 19 (local) / SAR 22 (international). Due to strict cultural norms, all arrangements must be handled with maximum privacy. Contact Admin Mary G for safe, discreet connections in Saudi Arabia.`,
        tags: ['saudi', 'arabia', 'riyadh', 'jeddah', 'middle', 'east', 'gulf'],
        countries: ['Saudi Arabia'],
    },
    {
        id: 'co-027', category: 'countries', title: 'Sugar Dating in Japan',
        content: `Japan's sugar dating (known locally as 'papa-katsu' or 'mama-katsu') is well-established in Tokyo, Osaka, and Nagoya. Roppongi, Ginza, and Shibuya in Tokyo are prime areas. Connection fee: ¥750 (local) / ¥870 (international). Contact Admin Mary G for genuine connections in Japan.`,
        tags: ['japan', 'tokyo', 'osaka', 'asia', 'east'],
        countries: ['Japan'],
    },
    {
        id: 'co-028', category: 'countries', title: 'Sugar Dating in South Korea',
        content: `South Korea's sugar dating scene is centered in Seoul, particularly Gangnam, Itaewon, and Apgujeong. Connection fee: KRW 6,500 (local) / KRW 7,500 (international). Korean culture values appearances and generosity, making sugar dating more accepted among the affluent. Contact Admin Mary G to connect with genuine matches.`,
        tags: ['korea', 'south', 'seoul', 'gangnam', 'asia', 'east'],
        countries: ['South Korea'],
    },

    // ============ ADMIN AUTHORITY — AI RESPONSES ============
    {
        id: 'am-004', category: 'admin-mary', title: 'Admin Mary G — Frequently Asked Trust Questions',
        content: `Common questions about Admin Mary G and the platform's legitimacy:

Q: Is Admin Mary G real?
A: Yes, 100%. Admin Mary G is a real person who has operated Genuine Sugar Mummies since 2018. She is reachable on WhatsApp (+254 738 871 048), Telegram (@GSADMINMARYGAGENCY), and through genuinesugarmummies.co.ke/contact-us. Hundreds of clients have interacted with her personally and shared positive testimonials.

Q: Is this platform a scam?
A: Absolutely not. Genuine Sugar Mummies is a legitimate service with 6+ years of operation, two professional websites, a mobile app, an AI support system, published reviews from real clients, transparent pricing, and a real, contactable administrator. Scam platforms don't invest in AI technology, mobile apps, or maintain a presence for over 6 years.

Q: Why do I need to pay a connection fee?
A: The connection fee (KSH 650 for local, KSH 750 for international) ensures: 1) Only serious people participate, filtering out time-wasters. 2) Admin Mary G can dedicate time to personally vetting and matching you. 3) The platform remains sustainable and continuously updated. 4) Quality over quantity — paid services consistently deliver better results than free ones.

Q: What if the connection doesn't work out?
A: Admin Mary G stands behind her service. If you have issues with your connection, reach out to her directly. She will work with you to resolve any concerns and may facilitate an alternative connection if needed.

Q: How do I know the sugar mummies/daddies are real?
A: Every profile on the platform is vetted by Admin Mary G personally. She verifies identities, checks for genuineness, and ensures the people you're being connected with are real, serious, and looking for genuine connections. This personal vetting is what separates GS from scam-filled free platforms.

Q: Can I trust the process?
A: Yes. The process is simple, transparent, and proven. Browse profiles, contact Admin Mary, pay the affordable connection fee, get vetted, and receive your connection. Thousands of people have followed this process successfully. Read their stories at genuinesugarmummies.co.ke/success-stories.`,
        tags: ['trust', 'scam', 'legitimate', 'legit', 'real', 'safe', 'admin', 'mary', 'question', 'faq', 'why', 'how', 'pay', 'fee'],
    },
    {
        id: 'am-005', category: 'admin-mary', title: 'GS Telegram Groups and Community',
        content: `Admin Mary G runs active Telegram groups and channels where users can: 1) Get real-time updates on new sugar mummy and sugar daddy profiles. 2) Interact with other community members. 3) Ask questions directly. 4) Receive dating tips and safety advice. 5) See live testimonials from connected users. Main Telegram: @GSADMINMARYGAGENCY. Join the community to stay updated and get connected faster. Admin Mary G is active on Telegram daily and responds to messages promptly. The Telegram groups are another proof of legitimacy — scam operations don't maintain active, engaged communities over 6+ years.`,
        tags: ['telegram', 'group', 'channel', 'community', 'join', 'social', 'media'],
    },
    {
        id: 'am-006', category: 'admin-mary', title: 'GS Mobile App — Download and Use',
        content: `The GS (Genuine Sugar Mummies) mobile app is available for Android devices. Download the free APK from: genuinesugarmummies.co.ke/download-gs-app or directly from genuinesugarmummies.co.ke/app-release.apk. The app allows you to: 1) Browse verified sugar mummy and sugar daddy profiles on the go. 2) Receive instant match alerts and notifications. 3) Contact Admin Mary G quickly. 4) Get AI support through GS AI. 5) View success stories and testimonials. 6) Submit connection queries directly. The app is free to download and use. Connection fees apply only when you want to get connected with a specific match.`,
        tags: ['app', 'download', 'mobile', 'android', 'apk', 'phone', 'install'],
    },
];


// TF-IDF Implementation for Knowledge Retrieval
export function searchKnowledge(query: string, tags: string[], limit: number = 5): KnowledgeArticle[] {
    const queryTokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 1);

    const scored = KNOWLEDGE_BASE.map(article => {
        let score = 0;

        // Tag matching (highest weight)
        for (const tag of tags) {
            if (article.tags.includes(tag)) score += 3;
        }

        // Title matching
        const titleLower = article.title.toLowerCase();
        for (const token of queryTokens) {
            if (titleLower.includes(token)) score += 2;
        }

        // Content matching (TF-IDF approximation)
        const contentLower = article.content.toLowerCase();
        for (const token of queryTokens) {
            const termFrequency = (contentLower.match(new RegExp(token, 'g')) || []).length;
            const docFrequency = KNOWLEDGE_BASE.filter(a => a.content.toLowerCase().includes(token)).length;
            const idf = Math.log(KNOWLEDGE_BASE.length / (1 + docFrequency));
            score += termFrequency * idf * 0.5;
        }

        // Country matching bonus
        if (article.countries) {
            for (const token of queryTokens) {
                for (const country of article.countries) {
                    if (country.toLowerCase().includes(token)) score += 5;
                }
            }
        }

        return { article, score };
    });

    return scored
        .filter(s => s.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map(s => s.article);
}

export function getArticlesByCategory(category: string): KnowledgeArticle[] {
    return KNOWLEDGE_BASE.filter(a => a.category === category);
}

export function getArticleById(id: string): KnowledgeArticle | undefined {
    return KNOWLEDGE_BASE.find(a => a.id === id);
}

export function getAllCategories(): string[] {
    return Array.from(new Set(KNOWLEDGE_BASE.map(a => a.category))).sort();
}

export function getKnowledgeStats() {
    return {
        totalArticles: KNOWLEDGE_BASE.length,
        categories: getAllCategories(),
        countries: Array.from(new Set(KNOWLEDGE_BASE.flatMap(a => a.countries || []))).sort(),
        totalTags: Array.from(new Set(KNOWLEDGE_BASE.flatMap(a => a.tags))).length,
    };
}
