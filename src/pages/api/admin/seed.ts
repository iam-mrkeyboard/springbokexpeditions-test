import type { APIRoute } from 'astro';
import { runSDK, SDKCoreJs } from 'studiocms:sdk';

const allSeeds = {
  'section-nav': {
    slug: 'section-nav', title: 'Navigation', content: { logoUrl: '/images/logo.webp', logoAlt: 'SpringBok Expeditions', email: 'info@springbokexpeditions.com', phone: '+255 784 136 616', navItems: [{ label: 'Home', href: '/' }, { label: 'Safaris', href: '/safaris/' }, { label: 'Destination', href: '/destination/' }, { label: 'Zanzibar', href: '/zanzibar/' }, { label: 'About', href: '/about/' }, { label: 'Contact', href: '/contact/' }], ctaLabel: 'EMAIL NOW', ctaEmail: 'info@springbokexpeditions.com' },
  },
  'section-hero': {
    slug: 'section-hero', title: 'Hero', content: { subtitle: 'Welcome to SpringBokExpeditions', title: 'Experience the Wild Like Never Before', description: 'Immerse yourself in breathtaking landscapes, encounter majestic wildlife up close, and embark on extraordinary adventures.', backgroundImage: '/images/hero/hero-bg.webp', mapImage: '/images/hero/map.webp', buttons: [{ label: 'Safari', href: '/safaris/', variant: 'primary' }, { label: 'Destinations', href: '/destination/', variant: 'secondary' }] },
  },
  'section-services': {
    slug: 'section-services', title: 'Services', content: { subtitle: '', title: '', items: [{ iconUrl: '/images/services/wildlife.webp', title: 'Wildlife Safaris', description: "Explore Tanzania's iconic parks, from the Serengeti to Ngorongoro Crater.", linkLabel: 'Learn more', linkHref: '#' }, { iconUrl: '/images/services/trekking.webp', title: 'Mountain Trekking', description: "Conquer Africa's highest peaks!", linkLabel: 'Learn more', linkHref: '#' }, { iconUrl: '/images/services/cultural.webp', title: 'Cultural Experiences', description: "Connect with Tanzania's rich heritage.", linkLabel: 'Learn more', linkHref: '#' }, { iconUrl: '/images/services/custom.webp', title: 'Custom Adventures', description: 'Design your perfect trip!', linkLabel: 'Learn more', linkHref: '#' }] },
  },
  'section-discover': {
    slug: 'section-discover', title: 'Discover', content: { subtitle: 'SpringBokexpeditions', title: 'Discover Tanzania with SpringBok Expeditions!', description: 'Embark on a thrilling safari, witness the Great Migration, or trek Mt. Kilimanjaro.', imageUrl: '/images/discover.webp', imageAlt: 'Discover Tanzania' },
  },
  'section-features': {
    slug: 'section-features', title: 'Feature Cards', content: { subtitle: '', title: '', description: '', cards: [{ imageUrl: '/images/zanzibar-card.webp', imageAlt: 'Zanzibar', title: 'Explore Zanzibar', description: "Relax on Zanzibar's stunning beaches.", linkLabel: 'Discover More', linkHref: '/zanzibar/' }, { imageUrl: '/images/migration-card.webp', imageAlt: 'Migration', title: 'The Great Migration', description: 'Witness over 1.5 million wildebeest.', linkLabel: 'Discover More', linkHref: '/destination/' }] },
  },
  'section-destinations': {
    slug: 'section-destinations', title: 'Destinations', content: { subtitle: 'SpringBokexpeditions', title: 'Destination', items: [{ imageUrl: '/images/destinations/serengeti.webp', imageAlt: 'Serengeti', name: 'Serengeti National Park', description: 'Home to the Great Migration.', linkLabel: 'Explore Now', linkHref: '/serengeti-national-park/' }, { imageUrl: '/images/destinations/ngorongoro.webp', imageAlt: 'Ngorongoro', name: 'Ngorongoro Crater', description: 'A natural wonder.', linkLabel: 'Explore Now', linkHref: '/ngorongoro-crater/' }, { imageUrl: '/images/destinations/tarangire.webp', imageAlt: 'Tarangire', name: 'Tarangire National Park', description: 'Famous for elephant herds.', linkLabel: 'Explore Now', linkHref: '/tarangire-national-park/' }, { imageUrl: '/images/destinations/lake-manyara.webp', imageAlt: 'Lake Manyara', name: 'Lake Manyara National Park', description: 'Tree-climbing lions.', linkLabel: 'Explore Now', linkHref: '/lake-manyara-national-park/' }, { imageUrl: '/images/destinations/kilimanjaro.webp', imageAlt: 'Kilimanjaro', name: 'Kilimanjaro', description: 'Highest mountain in Africa.', linkLabel: 'Explore Now', linkHref: '/mt-kilimanjaro/' }, { imageUrl: '/images/destinations/zanzibar.webp', imageAlt: 'Zanzibar', name: 'Zanzibar', description: 'Tropical archipelago.', linkLabel: 'Explore Now', linkHref: '/zanzibar/' }], ctaLabel: 'Explore Destination', ctaHref: '/destination/' },
  },
  'section-packages': {
    slug: 'section-packages', title: 'Packages', content: { subtitle: 'SpringBokexpeditions', title: 'Safari & Tour Packages', items: [{ imageUrl: '/images/packages/serengeti-ngorongoro.webp', imageAlt: 'Serengeti', name: 'Serengeti & Ngorongoro Safari', description: 'Big Five & Migration.', linkLabel: 'Explore Now', linkHref: '#', location: 'Tanzania', duration: '10 Days' }, { imageUrl: '/images/packages/tarangire-manyara.webp', imageAlt: 'Tarangire', name: 'Tarangire & Lake Manyara', description: 'Elephants and flamingos.', linkLabel: 'Explore Now', linkHref: '#', location: 'Tanzania', duration: '10 Days' }, { imageUrl: '/images/packages/luxury-safari.webp', imageAlt: 'Luxury', name: 'Custom Luxury Safaris', description: 'Designed just for you.', linkLabel: 'Explore Now', linkHref: '#', location: 'Tanzania', duration: '10 Days' }, { imageUrl: '/images/packages/kilimanjaro.webp', imageAlt: 'Kilimanjaro', name: 'Mt. Kilimanjaro Climb', description: 'Multiple routes available.', linkLabel: 'Explore Now', linkHref: '#', location: 'Tanzania', duration: '7 Days' }, { imageUrl: '/images/packages/meru.webp', imageAlt: 'Meru', name: 'Mt. Meru Trekking', description: 'Scenic and less crowded.', linkLabel: 'Explore Now', linkHref: '#', location: 'Tanzania', duration: '5 Days' }], ctaLabel: 'Explore Safari Packages', ctaHref: '/safaris/' },
  },
  'section-why-us': {
    slug: 'section-why-us', title: 'Why Us', content: { subtitle: 'Why Choose Us', title: 'Unleash Your Adventure in Tanzania', description: 'Embark on a journey like no other.', highlights: ['Expert local guides', 'Customized itineraries', 'Sustainable travel', '24/7 support'] },
  },
  'section-faq': {
    slug: 'section-faq', title: 'FAQ', content: { subtitle: 'FAQ', title: 'Frequently Ask Questions', description: 'Common questions answered.', items: [{ question: 'What destinations do you offer?', answer: 'We provide customized and package tours across Tanzania.' }, { question: 'Do you offer customized packages?', answer: 'Yes! Tailor-made itineraries.' }, { question: 'When is the best time to visit?', answer: 'Year-round destination.' }] },
  },
  'section-footer': {
    slug: 'section-footer', title: 'Footer', content: { logoUrl: '/images/logo-footer.webp', description: 'Your trusted partner for Tanzanian adventures.', links: [{ label: 'About Us', href: '/about/' }, { label: 'Destination', href: '/destination/' }, { label: 'Safaris', href: '/safaris/' }, { label: 'Contact Us', href: '/contact/' }], socialLinks: [{ platform: 'Facebook', href: 'https://www.facebook.com/people/SpringBok-Expeditions/61574143054684/', iconName: 'facebook' }, { platform: 'WhatsApp', href: 'https://wa.link/ppr59p', iconName: 'whatsapp' }, { platform: 'Instagram', href: 'https://www.instagram.com/spring_bokexpeditions/', iconName: 'instagram' }], copyright: 'Copyright \u00a9 2025 SpringBokexpeditions.', developerCredit: 'Developed by Ab113Tech' },
  },
};

export const POST: APIRoute = async ({ request }) => {
  const authHeader = request.headers.get('x-seed-key');
  if (authHeader !== 'seed-springbok-2025') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const results: string[] = [];

  for (const [slug, seed] of Object.entries(allSeeds)) {
    try {
      const existing = await runSDK(SDKCoreJs.GET.page.bySlug(slug)).catch(() => null);

      if (existing?.defaultContent) {
        await runSDK(SDKCoreJs.UPDATE.pageContent({ id: existing.defaultContent.id, contentId: existing.id, contentLang: 'en', content: JSON.stringify(seed.content) }));
        results.push(`${slug}: updated`);
      } else {
        await runSDK(SDKCoreJs.POST.page({
          pageData: {
            title: seed.title,
            slug: seed.slug,
            package: 'studiocms',
            description: '',
            contentLang: 'en',
            showOnNav: false,
            draft: false,
            showAuthor: false,
            showContributors: false,
            categories: '[]',
            tags: '[]',
            authorId: 'system',
            contributorIds: '[]',
            augments: '[]',
            publishedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
          pageContent: {
            content: JSON.stringify(seed.content),
            contentLang: 'en',
          },
        }));
        results.push(`${slug}: created`);
      }
    } catch (err) {
      results.push(`${slug}: error - ${String(err)}`);
    }
  }

  return new Response(JSON.stringify({ results }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
