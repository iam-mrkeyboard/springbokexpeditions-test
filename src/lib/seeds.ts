import type {
  NavigationData,
  HeroData,
  ServicesData,
  DiscoverData,
  FeatureCardsData,
  DestinationsData,
  PackagesData,
  WhyUsData,
  FAQData,
  FooterData,
  CtaData,
} from './schemas';

// ── Navigation ──
export const navigationFallback: NavigationData = {
  logoUrl: '/images/logo.webp',
  logoAlt: 'SpringBok Expeditions',
  email: 'info@springbokexpeditions.com',
  phone: '+255 784 136 616',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Safaris', href: '/safaris/' },
    { label: 'Destination', href: '/destination/' },
    { label: 'Zanzibar', href: '/zanzibar-the-pearl-of-the-swahili-coast/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  ctaLabel: 'EMAIL NOW',
  ctaEmail: 'info@springbokexpeditions.com',
};

// ── Hero ──
export const heroFallback: HeroData = {
  subtitle: 'Welcome to SpringBokExpeditions',
  title: 'Experience the Wild Like Never Before',
  description:
    'Immerse yourself in breathtaking landscapes, encounter majestic wildlife up close, and embark on extraordinary adventures curated for the true explorer. With expert guides and sustainable travel, every journey with Springbok Expeditions promises unforgettable moments in the heart of nature.',
  backgroundImage: '/images/hero/hero-bg.webp',
  buttons: [
    { label: 'Safari', href: '/safaris/', variant: 'primary' },
    { label: 'Destinations', href: '/destination/', variant: 'secondary' },
  ],
};

// ── Services ──
export const servicesFallback: ServicesData = {
  subtitle: '',
  title: '',
  items: [
    {
      iconUrl: '/images/services/wildlife.webp',
      title: 'Wildlife Safaris',
      description:
        "Explore Tanzania's iconic parks, from the Serengeti to Ngorongoro Crater, and witness the Big Five in their natural habitat.",
      linkLabel: 'Learn more',
      linkHref: '#',
    },
    {
      iconUrl: '/images/services/trekking.webp',
      title: 'Mountain Trekking',
      description:
        "Conquer Africa's highest peaks! Take on the challenge of Mt. Kilimanjaro.",
      linkLabel: 'Learn more',
      linkHref: '#',
    },
    {
      iconUrl: '/images/services/cultural.webp',
      title: 'Cultural Experiences',
      description:
        "Connect with Tanzania's rich heritage—walk with the Maasai, visit local villages, and experience traditional customs.",
      linkLabel: 'Learn more',
      linkHref: '#',
    },
    {
      iconUrl: '/images/services/custom.webp',
      title: 'Custom Adventures',
      description:
        "Design your perfect trip! Whether it's luxury safaris, off-the-beaten-path excursions, or a mix of wildlife and culture.",
      linkLabel: 'Learn more',
      linkHref: '#',
    },
  ],
};

// ── Discover Tanzania ──
export const discoverFallback: DiscoverData = {
  subtitle: 'SpringBokexpeditions',
  title: 'Discover Tanzania with SpringBok Expeditions!',
  description:
    'Embark on a thrilling safari, witness the **Great Migration**, or trek **Mt. Kilimanjaro**. Immerse yourself in local culture, meet the **Maasai**, and experience Tanzania\'s breathtaking landscapes. With a focus on **sustainable travel**, we create unforgettable adventures while supporting local communities. **Your journey begins here!**',
  imageUrl: '/images/discover.webp',
  imageAlt: 'Discover Tanzania',
};

// ── Feature Cards (Zanzibar + Migration) ──
export const featureCardsFallback: FeatureCardsData = {
  subtitle: '',
  title: '',
  description: '',
  cards: [
    {
      imageUrl: '/images/zanzibar-card.webp',
      imageAlt: 'View of the tropical island of Zanzibar',
      title: 'Explore Zanzibar',
      description: "Relax on Zanzibar's stunning white-sand beaches with crystal-clear waters.",
      linkLabel: 'Discover More',
      linkHref: '/zanzibar/',
    },
    {
      imageUrl: '/images/migration-card.webp',
      imageAlt: 'Wildebeest and Zebras at the Serengeti National Park',
      title: 'The Great Migration',
      description:
        'Witness one of nature\'s greatest spectacles as over 1.5 million wildebeest, zebras, and gazelles move across the Serengeti in search of fresh grazing lands.',
      linkLabel: 'Discover More',
      linkHref: '/destination/',
    },
  ],
};

// ── Destinations ──
export const destinationsFallback: DestinationsData = {
  subtitle: 'SpringBokexpeditions',
  title: 'Destination',
  items: [
    {
      imageUrl: '/images/destinations/serengeti.webp',
      imageAlt: 'Male and female lions eating zebras in Serengeti National Park',
      name: 'Serengeti National Park',
      description: 'Home to the Great Migration and abundant wildlife.',
      linkLabel: 'Explore Now',
      linkHref: '/serengeti-national-park/',
    },
    {
      imageUrl: '/images/destinations/ngorongoro.webp',
      imageAlt: 'Grey Crowned Crane in-flight in Ngorongoro Crater',
      name: 'Ngorongoro Crater',
      description: 'A natural wonder filled with diverse wildlife.',
      linkLabel: 'Explore Now',
      linkHref: '/ngorongoro-crater/',
    },
    {
      imageUrl: '/images/destinations/tarangire.webp',
      imageAlt: 'Elephant in Tarangire National Park, Tanzania',
      name: 'Tarangire National Park',
      description: 'Famous for its elephant herds and baobab trees.',
      linkLabel: 'Explore Now',
      linkHref: '/tarangire-national-park/',
    },
    {
      imageUrl: '/images/destinations/lake-manyara.webp',
      imageAlt: 'Flock of pink flamingos from Lake Manyara, Tanzania',
      name: 'Lake Manyara National Park',
      description: 'Renowned for tree-climbing lions and flamingos.',
      linkLabel: 'Explore Now',
      linkHref: '/lake-manyara-national-park/',
    },
    {
      imageUrl: '/images/destinations/kilimanjaro.webp',
      imageAlt: 'Hikers climbing Mount Kilimanjaro in Tanzania',
      name: 'Kilimanjaro',
      description: 'Mount Kilimanjaro is the highest mountain in Africa.',
      linkLabel: 'Explore Now',
      linkHref: '/mt-kilimanjaro/',
    },
    {
      imageUrl: '/images/destinations/zanzibar.webp',
      imageAlt: 'View of the tropical island of Zanzibar',
      name: 'Zanzibar',
      description: 'Zanzibar is a Tanzanian archipelago off the coast of East Africa.',
      linkLabel: 'Explore Now',
      linkHref: '/zanzibar-the-jewel-of-the-indian-ocean/',
    },
  ],
  ctaLabel: 'Explore Destination',
  ctaHref: '/destination/',
};

// ── Safari Packages ──
export const packagesFallback: PackagesData = {
  subtitle: 'SpringBokexpeditions',
  title: 'Safari & Tour Packages',
  items: [
    {
      imageUrl: '/images/packages/serengeti-ngorongoro.webp',
      imageAlt: 'Zebras in Ngorongoro',
      name: 'Serengeti & Ngorongoro Safari',
      description: 'Witness the Big Five & the Great Migration.',
      linkLabel: 'Explore Now',
      linkHref: '/serengeti-amp-ngorongoro-safari/',
      location: 'Tanzania',
      duration: '10 Days',
    },
    {
      imageUrl: '/images/packages/tarangire-manyara.webp',
      imageAlt: 'Impala grazing peacefully in the African savanna',
      name: 'Tarangire & Lake Manyara Safari',
      description: 'Elephants, tree-climbing lions, and flamingos.',
      linkLabel: 'Explore Now',
      linkHref: '#',
      location: 'Tanzania',
      duration: '10 Days',
    },
    {
      imageUrl: '/images/packages/luxury-safari.webp',
      imageAlt: 'Giraffe on Safari in Africa',
      name: 'Custom Luxury Safaris',
      description: 'Indulge in a luxurious safari experience designed just for you.',
      linkLabel: 'Explore Now',
      linkHref: '#',
      location: 'Tanzania',
      duration: '10 Days',
    },
    {
      imageUrl: '/images/packages/kilimanjaro.webp',
      imageAlt: 'Hikers climbing Mount Kilimanjaro',
      name: 'Mt. Kilimanjaro Climb',
      description: 'Marangu, Machame, and Lemosho routes.',
      linkLabel: 'Explore Now',
      linkHref: '#',
      location: 'Tanzania',
      duration: '7 Days',
    },
    {
      imageUrl: '/images/packages/meru.webp',
      imageAlt: 'Landscape of Mount Meru',
      name: 'Mt. Meru Trekking',
      description: 'A scenic and less crowded alternative.',
      linkLabel: 'Explore Now',
      linkHref: '#',
      location: 'Tanzania',
      duration: '5 Days',
    },
    {
      imageUrl: '/images/packages/zanzibar.webp',
      imageAlt: 'Travel to Zanzibar',
      name: 'Zanzibar – The Jewel of the Indian Ocean',
      description: 'Scenic views and exploration of Zanzibar.',
      linkLabel: 'Explore Now',
      linkHref: '#',
      location: 'Tanzania',
      duration: '5 Days',
    },
  ],
  ctaLabel: 'Explore Safari Tour Packages',
  ctaHref: '/safaris/',
};

// ── Why Choose Us ──
export const whyUsFallback: WhyUsData = {
  subtitle: 'Why Choose Us',
  title: 'Unleash Your Adventure in Tanzania',
  description:
    'Embark on a journey like no other with SpringBok Expeditions! Witness the Great Migration, conquer Mt. Kilimanjaro, dive into Zanzibar\'s turquoise waters, and immerse yourself in rich Maasai culture. Whether it\'s a thrilling safari, a scenic trek, or a beach escape, we craft unforgettable experiences tailored just for you.',
  highlights: [
    'Expert local guides with years of experience',
    'Customized itineraries for every traveler',
    'Sustainable travel supporting local communities',
    '24/7 support throughout your journey',
  ],
};

// ── FAQ ──
export const faqFallback: FAQData = {
  subtitle: 'FAQ',
  title: 'Frequently Ask Questions',
  description: 'SpringBok Expeditions answers common questions to help potential travelers.',
  items: [
    {
      question: 'What destinations do you offer in Tanzania?',
      answer: 'We provide customized and package tours across Tanzania, including Wildlife Safaris (Serengeti, Ngorongoro, Tarangire), Mountain Treks (Mt. Kilimanjaro, Mt. Meru), Beach Getaways (Zanzibar, Mafia, and Pemba Islands), and Cultural Tours (Maasai villages and local communities).',
    },
    {
      question: 'Do you offer customized safari packages?',
      answer: 'Yes! We specialize in tailor-made itineraries based on your preferences, budget, and travel style. Whether you want a luxury safari, budget-friendly adventure, or a mix of experiences, we can create the perfect trip for you.',
    },
    {
      question: 'When is the best time to visit Tanzania?',
      answer: 'Tanzania is a year-round destination. The best times depend on your interests: Wildebeest Migration (June to October), Dry Season for wildlife viewing (June to October), Green Season for lush landscapes and fewer crowds (November to May), and Climbing Kilimanjaro (January to March & June to October).',
    },
    {
      question: 'What should I pack for my safari or trek?',
      answer: 'For safaris: light, neutral-colored clothing, comfortable shoes, a hat, sunglasses, and a camera. For trekking: layered clothing, good hiking boots, gloves, and a headlamp. For Zanzibar: light summer wear, swimwear, and sunscreen.',
    },
    {
      question: 'Do you provide airport transfers?',
      answer: 'Yes! We offer airport pick-ups and drop-offs from major airports, including Kilimanjaro International Airport (JRO) and Zanzibar International Airport.',
    },
    {
      question: 'Is Tanzania safe for travelers?',
      answer: 'Absolutely! Tanzania is a safe and welcoming country for tourists. We ensure secure transport, guided tours, and experienced local guides for your safety and comfort.',
    },
    {
      question: 'Do I need a visa to visit Tanzania?',
      answer: 'Most travelers need a visa, which can be obtained online (eVisa) or on arrival. Check your country\'s visa requirements before traveling.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept payments via bank transfer, credit/debit cards, and mobile payment platforms. A deposit is required to confirm bookings.',
    },
    {
      question: 'Can I combine a safari with a Zanzibar beach holiday?',
      answer: 'Yes! Many travelers end their safari with a relaxing stay in Zanzibar. We offer seamless safari-to-beach package options.',
    },
    {
      question: 'How do I book a tour with SpringBok Expeditions?',
      answer: 'It\'s easy! Contact us via our website, email, or WhatsApp, and we\'ll help you plan your dream adventure.',
    },
  ],
};

// ── Footer ──
export const footerFallback: FooterData = {
  logoUrl: '/images/logo-footer.webp',
  description: 'Experience the wild like never before with SpringBok Expeditions — your trusted partner for unforgettable Tanzanian adventures.',
  links: [
    { label: 'About Us', href: '/about/' },
    { label: 'Destination', href: '/destination/' },
    { label: 'Safaris', href: '/safaris/' },
    { label: 'Contact Us', href: '/contact/' },
  ],
  socialLinks: [
    { platform: 'Facebook', href: 'https://www.facebook.com/people/SpringBok-Expeditions/61574143054684/', iconName: 'facebook' },
    { platform: 'WhatsApp', href: 'https://wa.link/ppr59p', iconName: 'whatsapp' },
    { platform: 'Instagram', href: 'https://www.instagram.com/spring_bokexpeditions/', iconName: 'instagram' },
  ],
  copyright: 'Copyright © 2025 SpringBokexpeditions. All rights reserved.',
  developerCredit: 'Developed by Ab113Tech',
};

// ── Call to Action Banner ──
export const ctaFallback: CtaData = {
  eyebrowImageUrl: '',
  title: 'Ready for your African adventure?',
  subtitle: 'Get in touch',
  buttonLabel: 'Contact us today',
  buttonHref: '/contact/',
};

// ── Per-page hero fallbacks ──
// Each page has its own hero content (matching springbokexpeditions.com).
// The component dispatches to the right fallback via getHeroFallback(page).

export const heroSafarisFallback: HeroData = {
  subtitle: 'Safari Tour Package',
  title: 'SAFARIS',
  description: 'Tailor-made Tanzania safaris — from the Serengeti plains to the Ngorongoro Crater, with expert local guides and hand-picked lodges.',
  backgroundImage: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/zebras-in-ngorongoro-r1ersayenazbfbyx7i2uwznqsg0ripm7y7jixeexf0.jpg',
  buttons: [],
};

export const heroDestinationFallback: HeroData = {
  subtitle: 'Destination Tour Package',
  title: 'Destination',
  description: "Tanzania's most iconic national parks and landmarks — Serengeti, Ngorongoro, Tarangire, Manyara, Kilimanjaro, Zanzibar.",
  backgroundImage: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/male-and-female-lions-eating-zebras-in-serengeti-national-park-1-r1ex9ds7ksrlo1paeouvp9ayksn9e4071noh9y7cto.jpg',
  buttons: [],
};

// ── Per-page destinations fallback (destination) ──
export const destinationsDestinationFallback: DestinationsData = {
  subtitle: 'SpringBokexpeditions',
  title: 'Destination',
  items: [
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/male-and-female-lions-eating-zebras-in-serengeti-national-park-1-r1ex9ds7ksrlo1paeouvp9ayksn9e4071noh9y7cto.jpg',
      imageAlt: 'Male and female lions eating zebras in Serengeti National Park',
      name: 'Serengeti National Park',
      description: 'Home to the Great Migration and abundant wildlife.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/serengeti-national-park/',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/grey-crowned-crane-in-flight-in-ngorongoro-crater-r1eqeo37r918cm2g1jp2r0khiyo023khgjdhme0bzg.jpg',
      imageAlt: 'Grey Crowned Crane in-flight in Ngorongoro Crater',
      name: 'Ngorongoro Crater',
      description: 'A natural wonder filled with diverse wildlife.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/ngorongoro-crater/',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/elephant-loxodonta-africana-tarangire-national-park-tanzania-r1eqffcj9g2jpayumdh99bour4xn9bkp8aakjevwz0.jpg',
      imageAlt: 'Elephant, Loxodonta africana, Tarangire National Park, Tanzania',
      name: 'Tarangire National Park',
      description: 'Famous for its elephant herds and baobab trees.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/tarangire-national-park/',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/flock-of-pink-flamingos-from-lake-manyara-tanzania-r1eqknc98b7w7bds4mqn4091k7720sb0m4roir56ek.jpg',
      imageAlt: 'Flock of pink flamingos from Lake Manyara, Tanzania',
      name: 'Lake Manyara National Park',
      description: 'Renowned for tree-climbing lions and flamingos.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/lake-manyara-national-park/',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/hikers-climbing-mount-kilimanjaro-in-tanzania-r1eqnyprc9rb5skdrkc9eo4l04uo6cgxejmcgw86gc.jpg',
      imageAlt: 'Hikers climbing Mount Kilimanjaro in Tanzania',
      name: 'Kilimanjaro',
      description: 'Mount Kilimanjaro is a dormant volcano in Tanzania. It is the highest mountain in Africa.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/mt-kilimanjaro/',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/view-of-the-tropical-island-of-zanzibar-featuring-a-serene-bay-r1ep2ba462u72sb2en80h7utdd082nllh768txpg30.jpg',
      imageAlt: 'View of the tropical island of Zanzibar, featuring a serene bay',
      name: 'Zanzibar',
      description: 'Zanzibar is a Tanzanian archipelago off the coast of East Africa.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/zanzibar-the-jewel-of-the-indian-ocean/',
    },
  ],
  ctaLabel: 'Explore Destination',
  ctaHref: '/destination/',
};

// ── Per-page packages fallback (safaris) ──
export const packagesSafarisFallback: PackagesData = {
  subtitle: 'SpringBokexpeditions',
  title: 'Safari Tour Package',
  items: [
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/zebras-in-ngorongoro-r1ersayenazbfbyx7i2uwznqsg0ripm7y7jixeexf0.jpg',
      imageAlt: 'Zebras in Ngorongoro',
      name: 'Serengeti & Ngorongoro Safari',
      description: 'Witness the Big Five & the Great Migration.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/serengeti-ngorongoro-safari/',
      location: 'Tanzania',
      duration: '4 Days',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/impala-grazing-peacefully-in-the-african-savanna-r1erzvjlp9cgy8yyzrwo02vf26p7ixodnoqc3n6rak.jpg',
      imageAlt: 'Impala grazing peacefully in the African savanna',
      name: 'Tarangire & Lake Manyara Safari',
      description: 'Elephants, tree-climbing lions, and flamingos.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/tarangire-lake-manyara-safari/',
      location: 'Tanzania',
      duration: '3 Days',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/giraffe-on-safari-in-africa-r1es2vn1j7gg1elygkmrgtlfdhwf44liejr6agqhf0.jpg',
      imageAlt: 'Giraffe on Safari in Africa',
      name: 'Custom Luxury Safaris',
      description: 'Exclusive lodges and private game drives.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/custom-luxury-safaris/',
      location: 'Tanzania',
      duration: '7 Days',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/hikers-climbing-mount-kilimanjaro-in-tanzania-r1eqnyprc9rb5skdrkc9eo4l04uo6cgxejmcgw86gc.jpg',
      imageAlt: 'Hikers climbing Mount Kilimanjaro in Tanzania',
      name: 'Mt. Kilimanjaro Climb',
      description: '(Marangu, Machame, Lemosho routes).',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/kilimanjaro-expedition/',
      location: 'Tanzania',
      duration: '8 Days',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/lanskape_meru-r1esmwl954vdebiqiq9m39nz016y3z3mto4ldp1iuk.jpg',
      imageAlt: 'Mount Meru landscape',
      name: 'Mt. Meru Trekking',
      description: 'A scenic and less crowded alternative.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/mt-meru-2/',
      location: 'Tanzania',
      duration: '5 Days',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/elementor/thumbs/travel-r1zevt8137s08twv6zl1yc9pkx8v2b8wlvllptorl8.jpg',
      imageAlt: 'Travel to Zanzibar',
      name: 'Zanzibar – The Pearl of the Swahili Coast',
      description: 'A scenic views and exploration of Zanzibar.',
      linkLabel: 'Explore Now',
      linkHref: 'https://springbokexpeditions.com/zanzibar-the-pearl-of-the-swahili-coast/',
      location: 'Tanzania',
      duration: '6 Days',
    },
  ],
  ctaLabel: 'Explore Safari Tour Packages',
  ctaHref: '/safaris/',
};

// ── Per-page CTA fallbacks ──
export const ctaSafarisFallback: CtaData = {
  eyebrowImageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/Springbokexpeditions-White-1024x722.png',
  title: "Discover Africa's Untamed Beauty.",
  subtitle: "Journey Through Tanzania's Iconic Landscapes.",
  buttonLabel: 'Contact us today',
  buttonHref: '/contact/',
};

export const ctaDestinationFallback: CtaData = {
  eyebrowImageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/Springbokexpeditions-White-1024x722.png',
  title: 'Where the Wild Things Are – Join the Safari!',
  subtitle: 'Adventure & Wildlife',
  buttonLabel: 'Contact us today',
  buttonHref: '/contact/',
};

// ── Fallback dispatchers ──
export function getHeroFallback(page: string): HeroData {
  switch (page) {
    case 'safaris':     return heroSafarisFallback;
    case 'destination': return heroDestinationFallback;
    default:            return heroFallback;
  }
}

export function getPackagesFallback(page: string): PackagesData {
  return page === 'safaris' ? packagesSafarisFallback : packagesFallback;
}

export function getDestinationsFallback(page: string): DestinationsData {
  return page === 'destination' ? destinationsDestinationFallback : destinationsFallback;
}

export function getCtaFallback(page: string): CtaData {
  switch (page) {
    case 'safaris':     return ctaSafarisFallback;
    case 'destination': return ctaDestinationFallback;
    default:            return ctaFallback;
  }
}

// ── Slug-to-Seed Map ──
export const allSeeds = {
  'section-nav': navigationFallback,
  'section-hero': heroFallback,
  'section-services': servicesFallback,
  'section-discover': discoverFallback,
  'section-features': featureCardsFallback,
  'section-destinations': destinationsFallback,
  'section-packages': packagesFallback,
  'section-why-us': whyUsFallback,
  'section-faq': faqFallback,
  'section-footer': footerFallback,
  'section-cta': ctaFallback,
} as const;

export type SectionSlug = keyof typeof allSeeds;
