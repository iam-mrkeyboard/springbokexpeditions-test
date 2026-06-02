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
  WhyVisitData,
  GalleryData,
  ItineraryData,
  BestTimeData,
  PackageIncludesData,
  WhoWeAreData,
  WhyTravelData,
  AdventuresData,
  ContactInfoData,
  ContactFormData,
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

export const ctaZanzibarFallback: CtaData = {
  eyebrowImageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/Springbokexpeditions-White-1024x722.png',
  title: 'Book your Zanzibar adventure today!',
  subtitle: 'Paradise awaits',
  buttonLabel: 'Plan my trip',
  buttonHref: '/contact/',
};

// ── Zanzibar hero fallback ──
export const heroZanzibarFallback: HeroData = {
  subtitle: 'Zanzibar – The Island of Paradise',
  title: 'Zanzibar – The Pearl of the Swahili Coast',
  description: 'Zanzibar, a breathtaking island off the coast of Tanzania, is a world-renowned destination known for its pristine white-sand beaches, turquoise waters, and rich cultural heritage. Whether you seek relaxation, adventure, or history, Zanzibar offers a perfect escape.',
  backgroundImage: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/g439143598f0267136cf737516416d67663349d89c1d03dfc5e28b90b3e5eee1e1db72adfb2e2f41d96713f1fa90271b0cb9549f4cc5470f6a100b0d3a644fed3_1280-2130807.jpg',
  buttons: [],
};

// ── Zanzibar WhyVisit fallback ──
export const whyVisitZanzibarFallback: WhyVisitData = {
  subtitle: 'Top Attractions in Zanzibar',
  title: 'Why Visit Zanzibar?',
  description: "Zanzibar, also known as the 'Spice Island,' is an exotic tropical destination off the coast of Tanzania, famous for its pristine white sandy beaches, turquoise waters, rich history, and vibrant culture. The island offers a perfect blend of relaxation, adventure, and heritage, making it a dream destination for travelers.",
  points: [
    'World-Class Beaches – Powdery white sand and crystal-clear waters.',
    'Rich History & Culture – A unique blend of African, Arab, and European influences.',
    'Exotic Spice Tours – Explore Zanzibar\u2019s famous spice plantations.',
    'Incredible Marine Life – Snorkeling and diving in vibrant coral reefs.',
    'Luxurious & Affordable Stays – From budget bungalows to five-star resorts.',
  ],
};

// ── Zanzibar Gallery fallback ──
export const galleryZanzibarFallback: GalleryData = {
  subtitle: '',
  title: '',
  images: [
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/pexels-photo-5859005-5859005-scaled.jpg',
      imageAlt: 'Woman reading on beach with coconut drink and sunglasses in Zanzibar',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/g68d75a27e4a3966f6d6d7ea9a6960d128ba13793c5f5e6e9fc8ed7205fee0fe8b00c382ba415dc12f3f4c215b3d8c55266b82d6bc86845a2734778d3fd13c8ca_1280-4948796.jpg',
      imageAlt: 'Tropical island of Zanzibar with lush vegetation and turquoise water',
    },
  ],
};

// ── Zanzibar Itinerary fallback (6 days) ──
export const itineraryZanzibarFallback: ItineraryData = {
  subtitle: 'Itinerary',
  title: 'Your 6-Day Zanzibar Journey',
  days: [
    {
      day: 'Day 1',
      title: 'Arrival & Stone Town Exploration',
      description: 'Arrival at Zanzibar International Airport. Private transfer to a luxury hotel in Stone Town. Explore Stone Town\u2019s historic sites: House of Wonders, Old Fort, Freddie Mercury Museum. Dinner at a rooftop restaurant with stunning sunset views. Overnight in Stone Town.',
    },
    {
      day: 'Day 2',
      title: 'Spice Farm Tour & Nungwi Beach',
      description: 'Morning: Spice Tour \u2013 Discover cloves, vanilla, nutmeg, and cinnamon farms. Afternoon: Transfer to Nungwi Beach \u2013 One of Zanzibar\u2019s best beaches. Activities: Relax, swim, or try water sports. Sunset cocktails and seafood dinner by the beach. Overnight at a luxury beach resort in Nungwi.',
    },
    {
      day: 'Day 3',
      title: 'Mnemba Atoll Snorkeling & Dolphin Watching',
      description: 'Boat trip to Mnemba Atoll. Swim with dolphins and snorkel in crystal-clear waters. Lunch on a secluded beach. Relax and enjoy Nungwi Beach in the evening. Overnight at a luxury beachfront resort.',
    },
    {
      day: 'Day 4',
      title: 'Jozani Forest & The Rock Restaurant',
      description: 'Morning: Jozani Forest \u2013 See the endangered Red Colobus Monkeys. Afternoon: Visit Paje and Jambiani Beach \u2013 Known for kitesurfing and relaxation. Lunch at The Rock Restaurant \u2013 A world-famous dining spot on the ocean. Overnight at a beachfront resort in Paje.',
    },
    {
      day: 'Day 5',
      title: 'Prison Island & Sunset Dhow Cruise',
      description: 'Morning: Boat trip to Prison Island \u2013 Meet giant Aldabra tortoises. Afternoon: Shopping and leisure in Stone Town. Evening: Traditional dhow cruise with sunset views. Farewell dinner with a Swahili seafood feast. Overnight in Stone Town.',
    },
    {
      day: 'Day 6',
      title: 'Departure',
      description: 'Relaxing breakfast by the beach. Private transfer to Zanzibar International Airport for departure.',
    },
  ],
};

// ── Zanzibar BestTime fallback ──
export const bestTimeZanzibarFallback: BestTimeData = {
  subtitle: 'Best Time to Visit',
  title: 'When to Plan Your Trip',
  seasons: [
    {
      season: 'Dry Season',
      months: 'June – October',
      description: 'Ideal for beach activities, sightseeing, and pleasant weather.',
    },
    {
      season: 'Warm & Sunny',
      months: 'December – February',
      description: 'Perfect for diving and snorkeling in warm, clear waters.',
    },
    {
      season: 'Rainy Season',
      months: 'March – May',
      description: 'Fewer crowds, lush landscapes, and lower prices.',
    },
  ],
};

// ── Zanzibar PackageIncludes fallback ──
export const packageIncludesZanzibarFallback: PackageIncludesData = {
  subtitle: "What's Included",
  title: 'Package Includes',
  items: [
    '5-star accommodation in beachfront resorts and Stone Town',
    'Private transfers and guided tours',
    'Luxury dining experiences and activities',
    'Snorkeling, boat cruises, and cultural excursions',
  ],
};

// ── About hero fallback ──
export const heroAboutFallback: HeroData = {
  subtitle: 'SpringBokExpeditions',
  title: 'About',
  description: 'At SpringBok Expeditions, we are more than just a travel company — we are passionate storytellers of Tanzania\u2019s breathtaking landscapes, rich cultures, and unforgettable wildlife encounters.',
  backgroundImage: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/v-01-02.jpg',
  buttons: [],
};

// ── About WhoWeAre fallback ──
export const whoWeAreAboutFallback: WhoWeAreData = {
  subtitle: 'SpringBokExpeditions',
  title: 'Who We Are',
  paragraphs: [
    'We are a locally owned and operated tour company, committed to responsible tourism that benefits local communities and conserves the natural beauty of Tanzania. Our team of expert guides, travel planners, and hospitality professionals ensures that every journey is seamless, exciting, and deeply enriching.',
  ],
  imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/pexels-photo-30629757-30629757-scaled.jpg',
  imageAlt: 'A dramatic scene of wildebeest crossing a river during migration in the Serengeti',
};

// ── About Gallery fallback (2 extra images) ──
export const galleryAboutFallback: GalleryData = {
  subtitle: '',
  title: '',
  images: [
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/pexels-photo-30629757-30629757-scaled.jpg',
      imageAlt: 'Wildebeest crossing a river during the Great Migration in the Serengeti',
    },
    {
      imageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/pexels-photo-30629333-30629333-scaled.jpg',
      imageAlt: 'Close-up view of green vervet monkeys grooming each other in Tarangire National Park',
    },
  ],
};

// ── About WhyTravel fallback ──
export const whyTravelAboutFallback: WhyTravelData = {
  subtitle: 'SpringBokExpeditions',
  title: 'Why Travel With Us?',
  points: [
    'Expertly Curated Safaris – Whether it\u2019s the Great Migration in the Serengeti, the majestic Ngorongoro Crater, or trekking Mount Kilimanjaro, we provide tailor-made experiences that match your travel style.',
    'Local Expertise – Our guides are highly knowledgeable about Tanzania\u2019s wildlife, history, and hidden gems.',
    'Sustainable & Ethical Travel – We support local communities and conservation efforts, ensuring responsible tourism.',
    'Personalized Service – Whether you prefer luxury lodges or off-the-grid adventures, we design trips that suit your budget and preferences.',
  ],
};

// ── About Adventures fallback ──
export const adventuresAboutFallback: AdventuresData = {
  subtitle: 'SpringBokExpeditions',
  title: 'Our Adventures',
  items: [
    { icon: '🌍', name: 'Wildlife Safaris', description: 'Witness Africa\u2019s iconic Big Five in their natural habitat.' },
    { icon: '🏔', name: 'Mountain Treks', description: 'Conquer the peaks of Kilimanjaro and Meru.' },
    { icon: '🏝', name: 'Zanzibar Getaways', description: 'Relax on white-sand beaches with crystal-clear waters.' },
    { icon: '🦁', name: 'Cultural Tours', description: 'Experience the traditions of the Maasai, Hadzabe, and other indigenous communities.' },
  ],
};

// ── About CTA fallback ──
export const ctaAboutFallback: CtaData = {
  eyebrowImageUrl: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/Springbokexpeditions-White-1024x722.png',
  title: 'Let\u2019s start planning!',
  subtitle: 'Join us for the journey of a lifetime.',
  buttonLabel: 'Contact us today',
  buttonHref: '/contact/',
};

// ── Contact hero fallback ──
export const heroContactFallback: HeroData = {
  subtitle: 'Need Help?',
  title: 'Get in Touch',
  description: "We'd love to hear from you! Whether you have questions about our tours, need assistance planning your trip, or simply want to say hello, feel free to reach out.",
  backgroundImage: 'https://springbokexpeditions.com/wp-content/uploads/2025/02/RT-01.png',
  buttons: [],
};

// ── Contact ContactInfo fallback (3 blocks) ──
export const contactInfoContactFallback: ContactInfoData = {
  blocks: [
    { title: 'Locations',  lines: ['SpringBok Expeditions,', 'Arusha, Tanzania'] },
    { title: 'Email Us',   lines: ['info@springbokexpeditions.com'] },
    { title: 'Call Us',    lines: ['+255 784 136 616'] },
  ],
};

// ── Contact ContactForm fallback ──
export const contactFormContactFallback: ContactFormData = {
  subtitle: 'Send a Message',
  title: 'How can we help?',
  description: 'Fill out the form below and our team will get back to you within 24 hours.',
  submitLabel: 'Submit',
  successMessage: 'Thanks! We\u2019ll be in touch shortly.',
};

// ── Fallback dispatchers ──
export function getHeroFallback(page: string): HeroData {
  switch (page) {
    case 'safaris':     return heroSafarisFallback;
    case 'destination': return heroDestinationFallback;
    case 'zanzibar':    return heroZanzibarFallback;
    case 'about':       return heroAboutFallback;
    case 'contact':     return heroContactFallback;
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
    case 'zanzibar':    return ctaZanzibarFallback;
    case 'about':       return ctaAboutFallback;
    default:            return ctaFallback;
  }
}

export function getWhyVisitFallback(page: string): WhyVisitData {
  return page === 'zanzibar' ? whyVisitZanzibarFallback : {
    subtitle: '',
    title: '',
    description: '',
    points: [],
  };
}

export function getGalleryFallback(page: string): GalleryData {
  if (page === 'zanzibar') return galleryZanzibarFallback;
  if (page === 'about')    return galleryAboutFallback;
  return { images: [] };
}

export function getItineraryFallback(page: string): ItineraryData {
  return page === 'zanzibar' ? itineraryZanzibarFallback : {
    subtitle: '',
    title: '',
    days: [],
  };
}

export function getBestTimeFallback(page: string): BestTimeData {
  return page === 'zanzibar' ? bestTimeZanzibarFallback : {
    subtitle: '',
    title: '',
    seasons: [],
  };
}

export function getPackageIncludesFallback(page: string): PackageIncludesData {
  return page === 'zanzibar' ? packageIncludesZanzibarFallback : {
    subtitle: '',
    title: '',
    items: [],
  };
}

export function getWhoWeAreFallback(page: string): WhoWeAreData {
  return page === 'about' ? whoWeAreAboutFallback : {
    subtitle: '',
    title: '',
    paragraphs: [],
    imageUrl: '',
    imageAlt: '',
  };
}

export function getWhyTravelFallback(page: string): WhyTravelData {
  return page === 'about' ? whyTravelAboutFallback : {
    subtitle: '',
    title: '',
    points: [],
  };
}

export function getAdventuresFallback(page: string): AdventuresData {
  return page === 'about' ? adventuresAboutFallback : {
    subtitle: '',
    title: '',
    items: [],
  };
}

export function getContactInfoFallback(page: string): ContactInfoData {
  return page === 'contact' ? contactInfoContactFallback : {
    blocks: [],
  };
}

export function getContactFormFallback(page: string): ContactFormData {
  return page === 'contact' ? contactFormContactFallback : {
    subtitle: '',
    title: '',
    description: '',
    submitLabel: 'Submit',
    successMessage: 'Thanks!',
  };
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

// ── Per-page section seeds (5 new pages) ──
// Each page's content sections, ready to be written to StudioCMSPageData
// with the corresponding page key. Shared sections (section-nav,
// section-footer) stay on page='home' so the Layout component picks
// them up for every public page.
export const pageSeeds: Record<string, Record<string, unknown>> = {
  safaris: {
    'section-hero':    heroSafarisFallback,
    'section-packages': packagesSafarisFallback,
    'section-cta':     ctaSafarisFallback,
  },
  destination: {
    'section-hero':        heroDestinationFallback,
    'section-destinations': destinationsDestinationFallback,
    'section-cta':         ctaDestinationFallback,
  },
  zanzibar: {
    'section-hero':             heroZanzibarFallback,
    'section-why-visit':        whyVisitZanzibarFallback,
    'section-gallery':          galleryZanzibarFallback,
    'section-itinerary':        itineraryZanzibarFallback,
    'section-best-time':        bestTimeZanzibarFallback,
    'section-package-includes': packageIncludesZanzibarFallback,
    'section-cta':              ctaZanzibarFallback,
  },
  about: {
    'section-hero':      heroAboutFallback,
    'section-who-we-are': whoWeAreAboutFallback,
    'section-gallery':   galleryAboutFallback,
    'section-why-travel': whyTravelAboutFallback,
    'section-adventures': adventuresAboutFallback,
    'section-cta':       ctaAboutFallback,
  },
  contact: {
    'section-hero':         heroContactFallback,
    'section-contact-info': contactInfoContactFallback,
    'section-contact-form': contactFormContactFallback,
  },
};
