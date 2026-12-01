export const CLINIC_INFO = {
  name: 'Elim Dental Clinic',
  tagline: 'Bright Smiles, Gentle Care in Rongai',
  shortAddress: 'Macjo Arcade, Magadi Road, Rongai',
  fullAddress: 'Macjo Arcade, 3rd Floor, Rm 9D, Magadi Road, Ongata Rongai, Kajiado, Kenya',
  hoursShort: 'Mon–Fri 7am–6pm, Sat 7am–5pm',
  hoursDetailed: [
    { days: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '7:00 AM – 5:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  phoneDisplay: '+254 720 736 400',
  phoneHref: 'tel:+254720736400',
  whatsappNumber: '254720736400',
  mapsUrl: 'https://maps.google.com/?q=Macjo+Arcade+9D+Magadi+Road+Ongata+Rongai+Kenya',
  areasServed: 'Ongata Rongai · Langata · Karen · Ngong',
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CLINIC_IMAGES = {
  heroReception: {
    src: '/assets/clinic/reception_desk_main.jpg',
    cropClass: 'object-cover object-center',
  },
  receptionLounge: {
    src: '/assets/clinic/hero_lounge_reception.jpg',
    cropClass: 'object-cover object-center',
  },
  receptionNhif: {
    src: '/assets/clinic/reception_nhif.jpg',
    cropClass: 'object-cover object-center',
  },
  waitingArea: {
    src: '/assets/clinic/waiting_area.jpg',
    cropClass: 'object-cover object-center',
  },
  dentalChair: {
    src: '/assets/clinic/dental_chair.jpg',
    cropClass: 'object-cover object-center',
  },
  buildingSign: {
    src: '/assets/clinic/building_sign.jpg',
    cropClass: 'object-cover object-center',
  },
  pediatricCare: {
    src: '/assets/clinic/pediatric_care.jpg',
    cropClass: 'object-cover object-center',
  },
  servicesBanner: {
    src: '/assets/clinic/services_banner.jpg',
    cropClass: 'object-cover object-center',
  },
  bracesLounge: {
    src: '/assets/clinic/braces_lounge.jpg',
    cropClass: 'object-cover object-center',
  },
  logo: {
    src: '/assets/clinic/elim_logo.jpg',
    cropClass: 'object-contain',
  },
} as const;

export type ServiceCategory = 'all' | 'preventive' | 'cosmetic' | 'restorative';

export interface DentalService {
  id: string;
  title: string;
  description: string;
  priceHint: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'Sparkles'
    | 'Sun'
    | 'ShieldCheck'
    | 'Smile'
    | 'HeartHandshake'
    | 'Stethoscope'
    | 'Layers'
    | 'Baby';
}

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'cleaning',
    title: 'Teeth Cleaning & Polishing',
    description: 'Remove stains and tartar for a fresh smile.',
    priceHint: 'From KSh 3,500',
    category: 'preventive',
    iconName: 'Sparkles',
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    description: 'Safe whitening for a brighter smile in 1 visit.',
    priceHint: 'From KSh 12,000',
    category: 'cosmetic',
    iconName: 'Sun',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description: 'Pain-free root canal to save your tooth.',
    priceHint: 'From KSh 8,500',
    category: 'restorative',
    iconName: 'ShieldCheck',
  },
  {
    id: 'braces',
    title: 'Dental Braces / Orthodontics',
    description: 'Metal & clear braces for kids and adults.',
    priceHint: 'From KSh 45,000',
    category: 'cosmetic',
    iconName: 'Smile',
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Permanent replacement for missing teeth.',
    priceHint: 'From KSh 65,000',
    category: 'restorative',
    iconName: 'Layers',
  },
  {
    id: 'extraction',
    title: 'Tooth Extraction',
    description: 'Gentle, safe removal including wisdom teeth.',
    priceHint: 'From KSh 2,500',
    category: 'restorative',
    iconName: 'Stethoscope',
  },
  {
    id: 'fillings',
    title: 'Dental Fillings & Crowns',
    description: 'Fix cavities and broken teeth naturally.',
    priceHint: 'From KSh 3,000',
    category: 'restorative',
    iconName: 'HeartHandshake',
  },
  {
    id: 'kids',
    title: 'Kids Dentistry',
    description: 'Friendly check-ups for children in a calm space.',
    priceHint: 'From KSh 2,000',
    category: 'preventive',
    iconName: 'Baby',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Experienced Dentists',
    description:
      'Qualified Kenyan dental practitioners experienced in family, cosmetic, orthodontic, and restorative procedures.',
  },
  {
    number: '02',
    title: 'Gentle & Pain-Free Care',
    description:
      'Modern numbing techniques, unhurried appointments, and a calm approach tailored for anxious adults and kids.',
  },
  {
    number: '03',
    title: 'Affordable & Transparent Prices',
    description:
      'Clear KSh pricing explained upfront before any treatment begins, with NHIF, insurance & M-Pesa accepted.',
  },
  {
    number: '04',
    title: 'Same-Day Appointments in Rongai',
    description:
      'Open early from 7:00 AM Monday through Saturday at Macjo Arcade on Magadi Road, with walk-ins welcome.',
  },
];

export interface ChatMessage {
  sender: 'patient' | 'agent';
  text: string;
  time: string;
}

export interface ChatScenario {
  id: string;
  label: string;
  messages: ChatMessage[];
}

export const AI_BOOKING_SCENARIOS: ChatScenario[] = [
  {
    id: 'cleaning',
    label: 'Teeth Cleaning',
    messages: [
      {
        sender: 'patient',
        text: 'Hi, I want teeth cleaning on Saturday morning',
        time: '09:14',
      },
      {
        sender: 'agent',
        text: 'Hi! We have Saturday 10:00 AM or 11:30 AM available. Which one works for you?',
        time: '09:14',
      },
      {
        sender: 'patient',
        text: '10 AM',
        time: '09:15',
      },
      {
        sender: 'agent',
        text: "Done! You're booked for Saturday 10:00 AM at Elim Dental, Macjo Arcade. See you then!",
        time: '09:15',
      },
    ],
  },
  {
    id: 'kids',
    label: 'Kids Check-up',
    messages: [
      {
        sender: 'patient',
        text: 'Hello, can I book a gentle check-up for my 6-year-old after school?',
        time: '11:42',
      },
      {
        sender: 'agent',
        text: 'Of course! Our family dentist has Thursday at 4:00 PM or Friday at 3:30 PM open. Which suits you best?',
        time: '11:42',
      },
      {
        sender: 'patient',
        text: 'Thursday 4:00 PM works great',
        time: '11:43',
      },
      {
        sender: 'agent',
        text: "Confirmed for Thursday 4:00 PM at Elim Dental, Macjo Arcade. We'll send a reminder before your visit!",
        time: '11:43',
      },
    ],
  },
  {
    id: 'urgent',
    label: 'Same-Day Toothache',
    messages: [
      {
        sender: 'patient',
        text: 'Hi, I have a painful molar. Do you have any slot today in Rongai?',
        time: '07:28',
      },
      {
        sender: 'agent',
        text: 'Sorry to hear that! We keep urgent walk-in slots open. Can you come in today at 9:30 AM or 12:00 PM?',
        time: '07:28',
      },
      {
        sender: 'patient',
        text: '9:30 AM please',
        time: '07:29',
      },
      {
        sender: 'agent',
        text: "You're prioritized for 9:30 AM today at Macjo Arcade, 9D Magadi Rd. Our dentist will check and ease the pain gently.",
        time: '07:29',
      },
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  cropClass: string;
  alt: string;
  primary?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception',
    title: 'Reception & Front Desk',
    caption: 'Warm check-in counter at Elim Dental Clinic, Macjo Arcade',
    src: CLINIC_IMAGES.heroReception.src,
    cropClass: CLINIC_IMAGES.heroReception.cropClass,
    alt: 'Elim Dental Clinic wooden reception desk with Elim Dental Clinic sign and roll-up banner',
    primary: true,
  },
  {
    id: 'waiting-area',
    title: 'Waiting Area',
    caption: 'Comfortable family lounge with kids pediatric care zone',
    src: CLINIC_IMAGES.waitingArea.src,
    cropClass: CLINIC_IMAGES.waitingArea.cropClass,
    alt: 'Elim Dental Clinic waiting area with brown sofa, TV, water dispenser, and family mural',
    primary: true,
  },
  {
    id: 'dental-chair',
    title: 'Dental Chair',
    caption: 'Clean, modern dental treatment suite for pain-free care',
    src: CLINIC_IMAGES.dentalChair.src,
    cropClass: CLINIC_IMAGES.dentalChair.cropClass,
    alt: 'Elim Dental Clinic treatment room with blue dental chair and overhead surgical light',
    primary: true,
  },
  {
    id: 'building-sign',
    title: 'Building / Sign',
    caption: 'Look for our sign on Magadi Road — 3rd Floor, Room 9D',
    src: CLINIC_IMAGES.buildingSign.src,
    cropClass: CLINIC_IMAGES.buildingSign.cropClass,
    alt: 'Exterior view of Elim Dental Clinic signage on the 3rd floor along Magadi Road in Ongata Rongai',
    primary: true,
  },
  {
    id: 'pediatric-care',
    title: 'Pediatric Care & NHIF Desk',
    caption: 'Dedicated children’s dental care & NHIF accredited clinic',
    src: CLINIC_IMAGES.pediatricCare.src,
    cropClass: CLINIC_IMAGES.pediatricCare.cropClass,
    alt: 'Elim Dental Clinic front desk next to pediatric dental care poster and NHIF sign',
    primary: true,
  },
  {
    id: 'services-banner',
    title: 'Services Banner & Surgery 2',
    caption: 'Full list of treatments & accepted insurance cards',
    src: CLINIC_IMAGES.servicesBanner.src,
    cropClass: CLINIC_IMAGES.servicesBanner.cropClass,
    alt: 'Surgery 2 door and Our Dental Services roll-up banner listing accepted insurance cards',
    primary: true,
  },
  {
    id: 'braces-lounge',
    title: 'Braces & Patient Lounge',
    caption: 'Orthodontic consultations & bright family waiting hall',
    src: CLINIC_IMAGES.bracesLounge.src,
    cropClass: CLINIC_IMAGES.bracesLounge.cropClass,
    alt: 'Elim Dental Clinic patient lounge featuring dental braces treatment poster',
  },
  {
    id: 'reception-lounge',
    title: 'Reception & Family Lounge',
    caption: 'Spacious reception counter overlooking the waiting lounge',
    src: CLINIC_IMAGES.receptionLounge.src,
    cropClass: CLINIC_IMAGES.receptionLounge.cropClass,
    alt: 'View of Elim Dental Clinic reception desk and Smiles are always in Fashion waiting lounge',
  },
  {
    id: 'reception-nhif',
    title: 'NHIF Accredited & Services Board',
    caption: 'Accredited dental care with transparent treatment options',
    src: CLINIC_IMAGES.receptionNhif.src,
    cropClass: CLINIC_IMAGES.receptionNhif.cropClass,
    alt: 'Elim Dental Clinic NHIF accredited wall plaque and services offered board',
  },
];

export interface PatientReview {
  id: string;
  quote: string;
  author: string;
  location: string;
  service: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'mary',
    quote: 'Very gentle and friendly. My kids are no longer scared of the dentist.',
    author: 'Mary',
    location: 'Rongai',
    service: 'Kids Dentistry',
  },
  {
    id: 'kevin',
    quote: 'I got my cleaning and whitening done in one visit. My teeth look brand new.',
    author: 'Kevin',
    location: 'Langata',
    service: 'Cleaning & Whitening',
  },
  {
    id: 'grace',
    quote: 'Best dental clinic in Rongai. Booked on WhatsApp in 1 minute.',
    author: 'Grace',
    location: 'Karen',
    service: 'WhatsApp Booking',
  },
];

export interface PricingTier {
  id: string;
  title: string;
  price: string;
  subtitle: string;
  includes: string[];
  featured?: boolean;
  whatsappService: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'cleaning-tier',
    title: 'Teeth Cleaning & Polishing',
    price: 'From KSh 3,500',
    subtitle: 'Complete preventive hygiene visit for adults & teens',
    includes: [
      'Full dental & gum examination',
      'Ultrasonic plaque & tartar scaling',
      'Stain removal & gentle polishing',
      'Personalized home care guidance',
    ],
    featured: true,
    whatsappService: 'Teeth Cleaning & Polishing (From KSh 3,500)',
  },
  {
    id: 'whitening-tier',
    title: 'In-Clinic Teeth Whitening',
    price: 'From KSh 12,000',
    subtitle: 'Noticeably brighter teeth in a single safe appointment',
    includes: [
      'Shade assessment & sensitivity check',
      'Protective gum barrier application',
      'Single-visit LED whitening session',
      'Post-whitening care kit tips',
    ],
    whatsappService: 'Teeth Whitening (From KSh 12,000)',
  },
  {
    id: 'fillings-extraction-tier',
    title: 'Fillings & Gentle Extractions',
    price: 'From KSh 3,000',
    subtitle: 'Pain-free cavity repair or safe tooth removal',
    includes: [
      'Local numbing for comfort',
      'Tooth-colored composite fillings',
      'Simple or wisdom tooth extraction',
      'Clear aftercare & follow-up check',
    ],
    whatsappService: 'Dental Filling or Extraction (From KSh 3,000)',
  },
];
