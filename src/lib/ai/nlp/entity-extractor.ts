// GS AI — Entity Extractor
// Extracts countries, cities, ages, genders, preferences from user text

export interface ExtractedEntities {
    countries: string[];
    cities: string[];
    ageRange: { min?: number; max?: number } | null;
    gender: 'male' | 'female' | 'any' | null;
    seekingType: 'sugar_mummy' | 'sugar_daddy' | 'either' | null;
    preferences: string[];
}

const COUNTRY_MAP: Record<string, string> = {
    // Africa
    'kenya': 'Kenya', 'nairobi': 'Kenya', 'mombasa': 'Kenya', 'kisumu': 'Kenya',
    'nigeria': 'Nigeria', 'lagos': 'Nigeria', 'abuja': 'Nigeria', 'ibadan': 'Nigeria', 'kano': 'Nigeria',
    'south africa': 'South Africa', 'johannesburg': 'South Africa', 'cape town': 'South Africa', 'durban': 'South Africa', 'pretoria': 'South Africa',
    'ghana': 'Ghana', 'accra': 'Ghana', 'kumasi': 'Ghana',
    'tanzania': 'Tanzania', 'dar es salaam': 'Tanzania', 'dodoma': 'Tanzania',
    'uganda': 'Uganda', 'kampala': 'Uganda',
    'ethiopia': 'Ethiopia', 'addis ababa': 'Ethiopia',
    'cameroon': 'Cameroon', 'douala': 'Cameroon', 'yaounde': 'Cameroon',
    'zimbabwe': 'Zimbabwe', 'harare': 'Zimbabwe',
    'egypt': 'Egypt', 'cairo': 'Egypt', 'alexandria': 'Egypt',
    'morocco': 'Morocco', 'casablanca': 'Morocco', 'marrakech': 'Morocco',
    'senegal': 'Senegal', 'dakar': 'Senegal',
    'rwanda': 'Rwanda', 'kigali': 'Rwanda',
    'botswana': 'Botswana', 'gaborone': 'Botswana',
    'zambia': 'Zambia', 'lusaka': 'Zambia',
    'mozambique': 'Mozambique', 'maputo': 'Mozambique',
    'angola': 'Angola', 'luanda': 'Angola',
    'ivory coast': 'Ivory Coast', 'abidjan': 'Ivory Coast',
    'congo': 'Congo', 'kinshasa': 'Congo', 'brazzaville': 'Congo',
    'sudan': 'Sudan', 'khartoum': 'Sudan',
    'mali': 'Mali', 'bamako': 'Mali',
    'niger': 'Niger', 'niamey': 'Niger',
    'madagascar': 'Madagascar',
    'mauritius': 'Mauritius',
    'namibia': 'Namibia', 'windhoek': 'Namibia',
    'malawi': 'Malawi', 'lilongwe': 'Malawi',

    // Europe
    'uk': 'United Kingdom', 'united kingdom': 'United Kingdom', 'london': 'United Kingdom', 'manchester': 'United Kingdom', 'birmingham': 'United Kingdom', 'england': 'United Kingdom', 'scotland': 'United Kingdom', 'britain': 'United Kingdom',
    'germany': 'Germany', 'berlin': 'Germany', 'munich': 'Germany', 'hamburg': 'Germany', 'frankfurt': 'Germany',
    'france': 'France', 'paris': 'France', 'marseille': 'France', 'lyon': 'France',
    'italy': 'Italy', 'rome': 'Italy', 'milan': 'Italy', 'naples': 'Italy',
    'spain': 'Spain', 'madrid': 'Spain', 'barcelona': 'Spain',
    'netherlands': 'Netherlands', 'amsterdam': 'Netherlands', 'rotterdam': 'Netherlands',
    'belgium': 'Belgium', 'brussels': 'Belgium',
    'switzerland': 'Switzerland', 'zurich': 'Switzerland', 'geneva': 'Switzerland',
    'sweden': 'Sweden', 'stockholm': 'Sweden',
    'norway': 'Norway', 'oslo': 'Norway',
    'denmark': 'Denmark', 'copenhagen': 'Denmark',
    'finland': 'Finland', 'helsinki': 'Finland',
    'austria': 'Austria', 'vienna': 'Austria',
    'portugal': 'Portugal', 'lisbon': 'Portugal',
    'ireland': 'Ireland', 'dublin': 'Ireland',
    'greece': 'Greece', 'athens': 'Greece',
    'poland': 'Poland', 'warsaw': 'Poland',
    'czech': 'Czech Republic', 'prague': 'Czech Republic',
    'turkey': 'Turkey', 'istanbul': 'Turkey', 'ankara': 'Turkey',
    'russia': 'Russia', 'moscow': 'Russia',
    'ukraine': 'Ukraine', 'kyiv': 'Ukraine',

    // Americas
    'usa': 'United States', 'us': 'United States', 'united states': 'United States', 'america': 'United States',
    'new york': 'United States', 'los angeles': 'United States', 'chicago': 'United States', 'houston': 'United States', 'miami': 'United States', 'las vegas': 'United States', 'san francisco': 'United States', 'atlanta': 'United States', 'dallas': 'United States',
    'canada': 'Canada', 'toronto': 'Canada', 'vancouver': 'Canada', 'montreal': 'Canada', 'ottawa': 'Canada',
    'brazil': 'Brazil', 'sao paulo': 'Brazil', 'rio': 'Brazil', 'rio de janeiro': 'Brazil',
    'mexico': 'Mexico', 'mexico city': 'Mexico', 'cancun': 'Mexico',
    'colombia': 'Colombia', 'bogota': 'Colombia', 'medellin': 'Colombia',
    'argentina': 'Argentina', 'buenos aires': 'Argentina',
    'chile': 'Chile', 'santiago': 'Chile',
    'peru': 'Peru', 'lima': 'Peru',
    'jamaica': 'Jamaica', 'kingston': 'Jamaica',
    'trinidad': 'Trinidad', 'barbados': 'Barbados',

    // Asia
    'india': 'India', 'mumbai': 'India', 'delhi': 'India', 'bangalore': 'India', 'kolkata': 'India',
    'china': 'China', 'beijing': 'China', 'shanghai': 'China', 'shenzhen': 'China',
    'japan': 'Japan', 'tokyo': 'Japan', 'osaka': 'Japan',
    'south korea': 'South Korea', 'seoul': 'South Korea',
    'philippines': 'Philippines', 'manila': 'Philippines', 'cebu': 'Philippines',
    'thailand': 'Thailand', 'bangkok': 'Thailand', 'pattaya': 'Thailand',
    'malaysia': 'Malaysia', 'kuala lumpur': 'Malaysia',
    'singapore': 'Singapore',
    'indonesia': 'Indonesia', 'jakarta': 'Indonesia', 'bali': 'Indonesia',
    'vietnam': 'Vietnam', 'ho chi minh': 'Vietnam', 'hanoi': 'Vietnam',
    'pakistan': 'Pakistan', 'karachi': 'Pakistan', 'lahore': 'Pakistan',
    'bangladesh': 'Bangladesh', 'dhaka': 'Bangladesh',
    'sri lanka': 'Sri Lanka', 'colombo': 'Sri Lanka',
    'uae': 'UAE', 'dubai': 'UAE', 'abu dhabi': 'UAE',
    'saudi': 'Saudi Arabia', 'saudi arabia': 'Saudi Arabia', 'riyadh': 'Saudi Arabia', 'jeddah': 'Saudi Arabia',
    'qatar': 'Qatar', 'doha': 'Qatar',
    'kuwait': 'Kuwait',
    'bahrain': 'Bahrain',
    'oman': 'Oman',
    'israel': 'Israel', 'tel aviv': 'Israel',
    'lebanon': 'Lebanon', 'beirut': 'Lebanon',

    // Oceania
    'australia': 'Australia', 'sydney': 'Australia', 'melbourne': 'Australia', 'brisbane': 'Australia', 'perth': 'Australia',
    'new zealand': 'New Zealand', 'auckland': 'New Zealand', 'wellington': 'New Zealand',
};

const CITY_MAP: Record<string, string> = {
    'nairobi': 'Nairobi', 'mombasa': 'Mombasa', 'lagos': 'Lagos', 'abuja': 'Abuja',
    'johannesburg': 'Johannesburg', 'cape town': 'Cape Town', 'durban': 'Durban',
    'accra': 'Accra', 'kampala': 'Kampala', 'dar es salaam': 'Dar es Salaam',
    'london': 'London', 'manchester': 'Manchester', 'paris': 'Paris', 'berlin': 'Berlin',
    'new york': 'New York', 'los angeles': 'Los Angeles', 'chicago': 'Chicago', 'miami': 'Miami', 'houston': 'Houston',
    'toronto': 'Toronto', 'vancouver': 'Vancouver', 'sydney': 'Sydney', 'melbourne': 'Melbourne',
    'dubai': 'Dubai', 'mumbai': 'Mumbai', 'tokyo': 'Tokyo', 'singapore': 'Singapore',
    'cairo': 'Cairo', 'casablanca': 'Casablanca', 'istanbul': 'Istanbul',
    'sao paulo': 'São Paulo', 'rio de janeiro': 'Rio de Janeiro',
    'bangkok': 'Bangkok', 'manila': 'Manila', 'kuala lumpur': 'Kuala Lumpur',
    'harare': 'Harare', 'lusaka': 'Lusaka', 'kigali': 'Kigali', 'addis ababa': 'Addis Ababa',
    'atlanta': 'Atlanta', 'dallas': 'Dallas', 'san francisco': 'San Francisco', 'las vegas': 'Las Vegas',
    'amsterdam': 'Amsterdam', 'rome': 'Rome', 'madrid': 'Madrid', 'barcelona': 'Barcelona',
    'stockholm': 'Stockholm', 'oslo': 'Oslo', 'copenhagen': 'Copenhagen',
    'bogota': 'Bogotá', 'lima': 'Lima', 'santiago': 'Santiago', 'buenos aires': 'Buenos Aires',
};

export function extractEntities(normalized: string, tokens: string[]): ExtractedEntities {
    const countries: Set<string> = new Set();
    const cities: Set<string> = new Set();

    // Check for country/city mentions (check bigrams and trigrams first for multi-word names)
    const words = normalized.split(' ');
    for (let i = 0; i < words.length; i++) {
        const w1 = words[i];
        const w2 = i < words.length - 1 ? `${words[i]} ${words[i + 1]}` : '';
        const w3 = i < words.length - 2 ? `${words[i]} ${words[i + 1]} ${words[i + 2]}` : '';

        if (w3 && COUNTRY_MAP[w3]) countries.add(COUNTRY_MAP[w3]);
        if (w2 && COUNTRY_MAP[w2]) countries.add(COUNTRY_MAP[w2]);
        if (COUNTRY_MAP[w1]) countries.add(COUNTRY_MAP[w1]);

        if (w3 && CITY_MAP[w3]) cities.add(CITY_MAP[w3]);
        if (w2 && CITY_MAP[w2]) cities.add(CITY_MAP[w2]);
        if (CITY_MAP[w1]) cities.add(CITY_MAP[w1]);
    }

    // Extract age range
    let ageRange: ExtractedEntities['ageRange'] = null;
    const ageMatch = normalized.match(/(\d{2})\s*[-–to]+\s*(\d{2})/);
    if (ageMatch) {
        ageRange = { min: parseInt(ageMatch[1]), max: parseInt(ageMatch[2]) };
    } else {
        const singleAge = normalized.match(/(?:age|aged?|around|above|over|under|below)\s*(\d{2})/);
        if (singleAge) {
            const age = parseInt(singleAge[1]);
            if (normalized.includes('above') || normalized.includes('over')) {
                ageRange = { min: age };
            } else if (normalized.includes('under') || normalized.includes('below')) {
                ageRange = { max: age };
            } else {
                ageRange = { min: Math.max(age - 5, 18), max: age + 5 };
            }
        }
    }

    // Detect gender / seeking type
    let gender: ExtractedEntities['gender'] = null;
    let seekingType: ExtractedEntities['seekingType'] = null;

    if (/sugar\s*mum|sugarmum|rich\s*wom|wealthy\s*wom|cougar|older\s*wom|mature\s*wom/i.test(normalized)) {
        seekingType = 'sugar_mummy';
        gender = 'female';
    } else if (/sugar\s*dad|sugardad|rich\s*man|wealthy\s*man|older\s*man/i.test(normalized)) {
        seekingType = 'sugar_daddy';
        gender = 'male';
    }

    if (!gender) {
        if (/\b(woman|women|female|lady|ladies|girl|she|her)\b/.test(normalized)) gender = 'female';
        else if (/\b(man|men|male|guy|guys|gentleman|he|him)\b/.test(normalized)) gender = 'male';
    }

    // Extract preferences
    const preferences: string[] = [];
    const prefPatterns = [
        { pattern: /\bgenerous\b/i, pref: 'generous' },
        { pattern: /\brich\b/i, pref: 'wealthy' },
        { pattern: /\bwealthy\b/i, pref: 'wealthy' },
        { pattern: /\bserious\b/i, pref: 'serious' },
        { pattern: /\bcasual\b/i, pref: 'casual' },
        { pattern: /\bdiscreet\b/i, pref: 'discreet' },
        { pattern: /\blong[\s-]*term\b/i, pref: 'long-term' },
        { pattern: /\bshort[\s-]*term\b/i, pref: 'short-term' },
        { pattern: /\bfun\b/i, pref: 'fun' },
        { pattern: /\btravel\b/i, pref: 'travel' },
        { pattern: /\blocal\b/i, pref: 'local' },
        { pattern: /\binternational\b/i, pref: 'international' },
        { pattern: /\bverified\b/i, pref: 'verified' },
    ];

    for (const { pattern, pref } of prefPatterns) {
        if (pattern.test(normalized)) preferences.push(pref);
    }

    return {
        countries: Array.from(countries),
        cities: Array.from(cities),
        ageRange,
        gender,
        seekingType,
        preferences,
    };
}

export function getCountryInfo(country: string): string | null {
    const info: Record<string, string> = Object.keys(COUNTRY_MAP).reduce((acc, key) => {
        const val = COUNTRY_MAP[key];
        if (!acc[val]) acc[val] = val;
        return acc;
    }, {} as Record<string, string>);
    return info[country] || null;
}

export function getAllCountries(): string[] {
    return Array.from(new Set(Object.values(COUNTRY_MAP))).sort();
}
