import { z } from 'zod';

// ── Navigation ──
export const NavigationSchema = z.object({
  logoUrl: z.string(),
  logoAlt: z.string(),
  email: z.string(),
  phone: z.string(),
  navItems: z.array(z.object({
    label: z.string(),
    href: z.string(),
  })),
  ctaLabel: z.string(),
  ctaEmail: z.string(),
});
export type NavigationData = z.infer<typeof NavigationSchema>;

// ── Hero ──
export const HeroSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  backgroundImage: z.string(),
  buttons: z.array(z.object({
    label: z.string(),
    href: z.string(),
    variant: z.enum(['primary', 'secondary']),
  })),
});
export type HeroData = z.infer<typeof HeroSchema>;

// ── Services ──
export const ServicesSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    iconUrl: z.string(),
    title: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
  })),
});
export type ServicesData = z.infer<typeof ServicesSchema>;

// ── Discover Tanzania ──
export const DiscoverSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  imageUrl: z.string(),
  imageAlt: z.string(),
});
export type DiscoverData = z.infer<typeof DiscoverSchema>;

// ── Feature Cards (Zanzibar + Migration) ──
export const FeatureCardsSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  cards: z.array(z.object({
    imageUrl: z.string(),
    imageAlt: z.string(),
    title: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
  })),
});
export type FeatureCardsData = z.infer<typeof FeatureCardsSchema>;

// ── Destinations ──
export const DestinationsSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    imageUrl: z.string(),
    imageAlt: z.string(),
    name: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
  })),
  ctaLabel: z.string(),
  ctaHref: z.string(),
});
export type DestinationsData = z.infer<typeof DestinationsSchema>;

// ── Safari Packages ──
export const PackagesSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    imageUrl: z.string(),
    imageAlt: z.string(),
    name: z.string(),
    description: z.string(),
    linkLabel: z.string(),
    linkHref: z.string(),
    location: z.string(),
    duration: z.string(),
  })),
  ctaLabel: z.string(),
  ctaHref: z.string(),
});
export type PackagesData = z.infer<typeof PackagesSchema>;

// ── Why Choose Us ──
export const WhyUsSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  highlights: z.array(z.string()),
});
export type WhyUsData = z.infer<typeof WhyUsSchema>;

// ── FAQ ──
export const FAQSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  items: z.array(z.object({
    question: z.string(),
    answer: z.string(),
  })),
});
export type FAQData = z.infer<typeof FAQSchema>;

// ── Footer ──
export const FooterSchema = z.object({
  logoUrl: z.string(),
  description: z.string(),
  links: z.array(z.object({
    label: z.string(),
    href: z.string(),
  })),
  socialLinks: z.array(z.object({
    platform: z.string(),
    href: z.string(),
    iconName: z.string(),
  })),
  copyright: z.string(),
  developerCredit: z.string(),
});
export type FooterData = z.infer<typeof FooterSchema>;

// ── Call to Action Banner ──
export const CtaSchema = z.object({
  eyebrowImageUrl: z.string().optional(),
  title: z.string(),
  subtitle: z.string(),
  buttonLabel: z.string(),
  buttonHref: z.string(),
});
export type CtaData = z.infer<typeof CtaSchema>;

// ── Why Visit (bulleted checklist) ──
export const WhyVisitSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string().optional(),
  points: z.array(z.string()),
});
export type WhyVisitData = z.infer<typeof WhyVisitSchema>;

// ── Gallery ──
export const GallerySchema = z.object({
  subtitle: z.string().optional(),
  title: z.string().optional(),
  images: z.array(z.object({
    imageUrl: z.string(),
    imageAlt: z.string(),
  })),
});
export type GalleryData = z.infer<typeof GallerySchema>;

// ── Itinerary (day-by-day timeline) ──
export const ItinerarySchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  days: z.array(z.object({
    day: z.string(),
    title: z.string(),
    description: z.string(),
  })),
});
export type ItineraryData = z.infer<typeof ItinerarySchema>;

// ── Best Time (seasonal breakdown) ──
export const BestTimeSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  seasons: z.array(z.object({
    season: z.string(),
    months: z.string(),
    description: z.string(),
  })),
});
export type BestTimeData = z.infer<typeof BestTimeSchema>;

// ── Package Includes (checklist) ──
export const PackageIncludesSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.string()),
});
export type PackageIncludesData = z.infer<typeof PackageIncludesSchema>;

// ── Who We Are (text + image block) ──
export const WhoWeAreSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  paragraphs: z.array(z.string()),
  imageUrl: z.string(),
  imageAlt: z.string(),
});
export type WhoWeAreData = z.infer<typeof WhoWeAreSchema>;

// ── Why Travel With Us (bulleted checklist) ──
export const WhyTravelSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  points: z.array(z.string()),
});
export type WhyTravelData = z.infer<typeof WhyTravelSchema>;

// ── Adventures (icon-tile grid) ──
export const AdventuresSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  items: z.array(z.object({
    icon: z.string(),
    name: z.string(),
    description: z.string(),
  })),
});
export type AdventuresData = z.infer<typeof AdventuresSchema>;

// ── Contact Info (3-up info blocks) ──
export const ContactInfoSchema = z.object({
  blocks: z.array(z.object({
    title: z.string(),
    lines: z.array(z.string()),
  })),
});
export type ContactInfoData = z.infer<typeof ContactInfoSchema>;

// ── Contact Form (form fields schema) ──
export const ContactFormSchema = z.object({
  subtitle: z.string(),
  title: z.string(),
  description: z.string(),
  submitLabel: z.string(),
  successMessage: z.string(),
});
export type ContactFormData = z.infer<typeof ContactFormSchema>;
