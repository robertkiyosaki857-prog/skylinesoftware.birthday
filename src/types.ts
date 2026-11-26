export interface BirthdayTheme {
  id: string;
  name: string;
  category: string;
  tagline: string;
  celebrantName: string;
  milestoneHeadline: string;
  storyText: string;
  partyDate: string;
  venueName: string;
  venueCity: string;
  image: string;
  accentColor: string;
  badge: string;
  description: string;
  events: {
    name: string;
    date: string;
    time: string;
    location: string;
    icon: string;
  }[];
  musicTitle?: string;
  demoUrl: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  priceNum: number;
  highlight?: boolean;
  tagline: string;
  features: string[];
  popularBadge?: string;
  idealFor: string;
}

export interface ClientScenario {
  clients: number;
  pricePerClient: number;
  totalRevenue: number;
  timeCommitment: string;
  label: string;
}
