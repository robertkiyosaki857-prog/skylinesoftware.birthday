import { BirthdayTheme, PricingPackage } from '../types';
import safariImg from '../assets/images/birthday_jungle_safari_1795688617715.jpg';
import princessImg from '../assets/images/birthday_princess_castle_1795688616199.jpg';
import neonImg from '../assets/images/birthday_neon_milestone_1795688616570.jpg';
import jubileeImg from '../assets/images/birthday_golden_jubilee_1795688617716.jpg';

export const BIRTHDAY_THEMES: BirthdayTheme[] = [
  {
    id: 'bday-safari-01',
    name: 'Wild One Jungle Safari (1st Birthday)',
    demoUrl: 'https://bdayjoy-safari.vercel.app/',
    category: '1st Birthday / Kids Theme',
    tagline: 'Interactive 3D pop-up invitation, baby milestone timeline, cake countdown & Google Maps venue',
    celebrantName: 'Baby Aarav Turns 1',
    milestoneHeadline: 'Twelve Months of Giggles, First Steps & Sunshine',
    storyText:
      'From his very first tiny yawn in the hospital to taking his first wobbly steps across the living room—Aarav has filled our home with endless laughter. Join us for a wild afternoon of balloons, magic shows, and his very first birthday cake!',
    partyDate: 'December 12, 2026',
    venueName: 'The Pavilion Garden Lawns',
    venueCity: 'Indiranagar, Bengaluru',
    image: safariImg,
    accentColor: '#38bdf8',
    badge: '3D Pop-Up Safari',
    description:
      'Interactive 3D Safari 1st Birthday invitation website featuring baby milestone memories, live countdown timer, balloon confetti, venue navigation, and guestbook wishes.',
    events: [
      { name: 'Safari Welcome & Balloon Arch', date: 'Dec 12, 2026', time: '04:30 PM', location: 'Palm Entrance', icon: 'Sparkles' },
      { name: 'Jungle Magic & Puppet Show', date: 'Dec 12, 2026', time: '05:30 PM', location: 'Kids Fun Zone', icon: 'Music' },
      { name: 'Grand Cake Cutting & Smash', date: 'Dec 12, 2026', time: '06:45 PM', location: 'Center Stage', icon: 'Heart' },
      { name: 'Family Dinner & Return Gifts', date: 'Dec 12, 2026', time: '07:30 PM', location: 'Garden Courtyard', icon: 'GlassWater' },
    ],
    musicTitle: 'Playful Acoustic Ukulele & Birthday Chimes',
  },
  {
    id: 'bday-princess-02',
    name: 'Enchanted Princess Garden (Kids Party)',
    demoUrl: 'https://bdayjoy-princess.vercel.app/',
    category: 'Kids Theme / Pastel Floral',
    tagline: 'Pastel butterfly animations, virtual gift scratch card, party schedule & live RSVP',
    celebrantName: 'Ananya’s 5th Birthday',
    milestoneHeadline: 'Five Magical Years of Sparkles, Stories & Dreams',
    storyText:
      'Our little dreamer is turning five! Put on your favorite party outfit and step into an enchanted afternoon filled with cotton candy, bubble artistry, tiara crafts, and a fairy-tale cake celebration.',
    partyDate: 'November 28, 2026',
    venueName: 'Rosewood Conservatory Hall',
    venueCity: 'Bandra West, Mumbai',
    image: princessImg,
    accentColor: '#60a5fa',
    badge: 'Animated Fairy Garden',
    description:
      'Dreamy pastel floral birthday invitation with animated butterflies, interactive gift reveal, kids activity schedule, and instant WhatsApp RSVP.',
    events: [
      { name: 'Tiara Welcome & Photo Booth', date: 'Nov 28, 2026', time: '05:00 PM', location: 'Floral Archway', icon: 'Sparkles' },
      { name: 'Bubble Art & Princess Games', date: 'Nov 28, 2026', time: '05:45 PM', location: 'Storybook Lawn', icon: 'Music' },
      { name: 'Royal 3-Tier Cake Ceremony', date: 'Nov 28, 2026', time: '07:00 PM', location: 'Crystal Gazebo', icon: 'Heart' },
      { name: 'Kids Feast & Goodie Hampers', date: 'Nov 28, 2026', time: '07:45 PM', location: 'Banquet Terrace', icon: 'GlassWater' },
    ],
    musicTitle: 'Dreamy Music Box & Gentle Harp',
  },
  {
    id: 'bday-neon-03',
    name: 'Midnight Rooftop Neon Bash (21st / 25th / 30th)',
    demoUrl: 'https://bdayjoy-rooftop.vercel.app/',
    category: 'Milestone / Adult Party',
    tagline: 'Sleek twilight countdown, dress-code card, DJ lineup, Polaroid gallery & RSVP',
    celebrantName: 'Riya’s 25th Milestone',
    milestoneHeadline: 'Quarter Century Celebration Under the City Lights',
    storyText:
      'Turning 25 calls for skyline views, good music, and all my favorite people in one room! Come ready for rooftop mocktails, live DJ beats, and a midnight sparkler toast.',
    partyDate: 'December 19, 2026',
    venueName: 'SkyDeck Rooftop Lounge',
    venueCity: 'CyberHub, Gurugram',
    image: neonImg,
    accentColor: '#06b6d4',
    badge: 'Skyline Party Theme',
    description:
      'High-energy modern rooftop birthday invitation with sleek midnight aesthetic, event timeline, Google Maps pin, and instant guest RSVP.',
    events: [
      { name: 'Sunset Cocktails & Polaroids', date: 'Dec 19, 2026', time: '07:30 PM', location: 'West Sky Terrace', icon: 'GlassWater' },
      { name: 'Live DJ & Neon Dance Floor', date: 'Dec 19, 2026', time: '09:00 PM', location: 'Main Rooftop Deck', icon: 'Music' },
      { name: 'Sparkler Cake & Champagne Toast', date: 'Dec 19, 2026', time: '11:30 PM', location: 'VIP Lounge Table', icon: 'Sparkles' },
    ],
    musicTitle: 'Upbeat Deep House Lounge Instrumental',
  },
  {
    id: 'bday-jubilee-04',
    name: '60th Golden Jubilee Family Celebration',
    demoUrl: 'https://bdayjoy-jubilee.vercel.app/',
    category: '60th / 50th Family Milestone',
    tagline: 'Royal gold scroll invite, family tribute gallery, dinner timings & elder-friendly Maps',
    celebrantName: 'Papa’s 60th Golden Jubilee',
    milestoneHeadline: 'Celebrating Sixty Years of Grace, Wisdom & Family Love',
    storyText:
      'Six decades of inspiring everyone around him—we are bringing three generations of family and lifelong friends together for a warm evening of music, cherished memories, and a grand celebratory dinner.',
    partyDate: 'January 10, 2027',
    venueName: 'Heritage Courtyard Banquet',
    venueCity: 'C-Scheme, Jaipur',
    image: jubileeImg,
    accentColor: '#22d3ee',
    badge: 'Golden Milestone Scroll',
    description:
      'Warm Indian family milestone birthday invitation designed for 50th, 60th, and 75th celebrations with tribute messages, family photo gallery, and 1-tap venue directions.',
    events: [
      { name: 'Tilak Welcome & High Tea', date: 'Jan 10, 2027', time: '05:30 PM', location: 'Marigold Courtyard', icon: 'Sparkles' },
      { name: 'Family Tribute & Video Screening', date: 'Jan 10, 2027', time: '06:45 PM', location: 'Grand Darbar Hall', icon: 'Music' },
      { name: '60th Milestone Cake & Blessings', date: 'Jan 10, 2027', time: '07:45 PM', location: 'Golden Stage', icon: 'Heart' },
      { name: 'Traditional Family Gala Dinner', date: 'Jan 10, 2027', time: '08:30 PM', location: 'Heritage Dining Lawn', icon: 'GlassWater' },
    ],
    musicTitle: 'Warm Acoustic Flute & Classical Strings',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'quick-ecard',
    name: 'QUICK VIDEO & E-CARD',
    price: '₹299',
    priceNum: 299,
    tagline: '100% upfront UPI · Fast impulse order for everyday birthdays',
    features: [
      'Ready-Made Animated Birthday E-Invite / Video',
      'Instant WhatsApp & Family Group Sharing',
      'Birthday Date, Time, Venue & Theme Song',
      'Mobile-Friendly Vertical 9:16 Format',
      '2-Minute Customization From Your Phone',
    ],
    idealFor: 'Daily impulse orders from parents & friends (like ₹249–₹299 UPI sales)',
  },
  {
    id: 'interactive-3d',
    name: '3D INTERACTIVE PORTAL',
    price: '₹499',
    priceNum: 499,
    highlight: true,
    popularBadge: 'Most Popular · Daily ₹499 Sweet Spot',
    tagline: '100% upfront prepaid · 60–200 orders/mo = ₹30,000 to ₹1,00,000/mo',
    features: [
      'Full 3D Animated Birthday Website Link',
      'Kids, 1st Birthday & Milestone Cultural Themes',
      'Live Party Countdown + Google Maps Venue Pin',
      'Photo Gallery + Interactive Birthday Wishes Wall',
      'One-Tap WhatsApp Guest Sharing & RSVP Count',
      '2-Minute Automated Setup on Your Phone',
    ],
    idealFor: 'Parents, surprise planners & daily repeat family orders',
  },
  {
    id: 'milestone-vip',
    name: 'MILESTONE & 1ST BDAY VIP',
    price: '₹999',
    priceNum: 999,
    tagline: '100% upfront prepaid · High-margin 1st birthday & 50th/60th portal',
    features: [
      'Everything in ₹499 Interactive Portal',
      '12-Month Baby Milestone / Life Tribute Timeline',
      'Custom Brand Logo + Personalized Invite URL',
      'Dress Code, Return-Gift & Meal RSVP Tracker',
      'Custom Background Music & Confetti Effects',
    ],
    idealFor: 'Grand 1st birthdays, 50th/60th jubilees & event planners',
  },
];
