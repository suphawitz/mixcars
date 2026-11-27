export type ImageAsset = { src: string; alt: string };

export type VehicleSpecs = {
  mileage: string;
  year: string;
  condition: string;
  transmission: string;
  topSpeed: string;
  power: string;
  zeroTo100: string;
  seats: string;
};

export type Vehicle = {
  slug: string;
  name: string;
  price: number;
  monthlyFrom: number;
  type: 'Luxury' | 'Performance' | 'SUV' | 'Everyday';
  brand: string;
  condition: 'New' | 'Certified Pre-Owned' | 'Used';
  description: string;
  cardImage: ImageAsset;
  detailImage: ImageAsset;
  specs: VehicleSpecs;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: ImageAsset;
  body: string[];
};

export type TeamMember = { name: string; role: string; photo: ImageAsset };

export type Testimonial = { quote: string; rating: number; name: string; vehicle: string; photo: ImageAsset };

export type SiteConfig = {
  brand: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  openingHours: string;
  contactPerson: { name: string; role: string; photo: ImageAsset };
};

const monthly = (price: number) => Math.round((price * 0.01554) / 10) * 10;

const img = (src: string, alt: string): ImageAsset => ({ src, alt });

export const vehicles: Vehicle[] = [
  {
    slug: 'porsche-911-gt3-rs',
    name: 'Porsche 911 GT3 RS',
    price: 241350,
    monthlyFrom: monthly(241350),
    type: 'Luxury',
    brand: 'Porsche',
    condition: 'New',
    description:
      'A track-focused masterpiece combining race-bred aerodynamics, precision engineering, and everyday usability.',
    cardImage: img('/images/porsche-gt3-rs.jpg', 'Porsche 911 GT3 RS with large rear wing at dusk'),
    detailImage: img('/images/hero-911.jpg', 'Porsche 911 parked on open tarmac'),
    specs: {
      mileage: '28,400 km',
      year: '2023',
      condition: 'New',
      transmission: 'Automatic',
      topSpeed: '296 km/h',
      power: '518 hp',
      zeroTo100: '3.0 s',
      seats: '2',
    },
  },
  {
    slug: 'lamborghini-huracan',
    name: 'Lamborghini Huracán',
    price: 265500,
    monthlyFrom: monthly(265500),
    type: 'Luxury',
    brand: 'Lamborghini',
    condition: 'New',
    description:
      'A naturally aspirated V10 icon with razor-sharp steering and a soundtrack you will never forget.',
    cardImage: img('/images/lamborghini-huracan.jpg', 'Green Lamborghini Huracán parked under a clear sky'),
    detailImage: img('/images/lamborghini-yellow.jpg', 'Yellow Lamborghini Huracán on the street'),
    specs: {
      mileage: '12,500 km',
      year: '2022',
      condition: 'New',
      transmission: 'Automatic',
      topSpeed: '325 km/h',
      power: '640 hp',
      zeroTo100: '2.9 s',
      seats: '2',
    },
  },
  {
    slug: 'bmw-m135i-xdrive',
    name: 'BMW M135i xDrive',
    price: 65000,
    monthlyFrom: monthly(65000),
    type: 'Everyday',
    brand: 'BMW',
    condition: 'Used',
    description:
      'A compact hot hatch with xDrive grip and M-Performance character — the perfect daily adrenaline fix.',
    cardImage: img('/images/bmw-m135i.jpg', 'Green BMW M135i xDrive hatchback at a motor show'),
    detailImage: img('/images/bmw-blue-coupe.jpg', 'Blue BMW coupe parked on a city street'),
    specs: {
      mileage: '24,600 km',
      year: '2020',
      condition: 'Used',
      transmission: 'Automatic',
      topSpeed: '250 km/h',
      power: '302 hp',
      zeroTo100: '4.8 s',
      seats: '5',
    },
  },
  {
    slug: 'mercedes-amg-gt-r',
    name: 'Mercedes AMG GT-R',
    price: 165000,
    monthlyFrom: monthly(165000),
    type: 'Performance',
    brand: 'Mercedes-Benz',
    condition: 'Certified Pre-Owned',
    description:
      'The Beast of the Green Hell — a hand-built V8 with motorsport DNA and unmistakable AMG presence.',
    cardImage: img('/images/amg-gtr.jpg', 'Dark gray Mercedes-AMG GT-R parked at a marina'),
    detailImage: img('/images/amg-yellow.jpg', 'Yellow Mercedes-AMG GT driving on a desert road'),
    specs: {
      mileage: '15,200 km',
      year: '2023',
      condition: 'Certified Pre-Owned',
      transmission: 'Automatic',
      topSpeed: '318 km/h',
      power: '577 hp',
      zeroTo100: '3.6 s',
      seats: '2',
    },
  },
  {
    slug: 'aston-martin-vantage',
    name: 'Aston Martin Vantage',
    price: 145900,
    monthlyFrom: monthly(145900),
    type: 'Luxury',
    brand: 'Aston Martin',
    condition: 'Certified Pre-Owned',
    description:
      'British grand touring at its sharpest — a twin-turbo V8 wrapped in unmistakably Aston lines.',
    cardImage: img('/images/aston-martin-vantage.jpg', 'Green Aston Martin Vantage coupe, front right view'),
    detailImage: img('/images/aston-martin-vantage.jpg', 'Green Aston Martin Vantage coupe, front right view'),
    specs: {
      mileage: '8,900 km',
      year: '2024',
      condition: 'Certified Pre-Owned',
      transmission: 'Automatic',
      topSpeed: '325 km/h',
      power: '656 hp',
      zeroTo100: '3.5 s',
      seats: '2',
    },
  },
  {
    slug: 'audi-rs3',
    name: 'Audi RS3',
    price: 63000,
    monthlyFrom: monthly(63000),
    type: 'Performance',
    brand: 'Audi',
    condition: 'Used',
    description:
      'Five cylinders of pure theater — the RS3 pairs daily usability with supercar-slaying pace.',
    cardImage: img('/images/audi-rs3.jpg', 'Blue Audi RS3 sedan with performance parts'),
    detailImage: img('/images/audi-dark.jpg', 'Dark Audi sedan parked in an underground garage'),
    specs: {
      mileage: '18,300 km',
      year: '2021',
      condition: 'Used',
      transmission: 'Automatic',
      topSpeed: '250 km/h',
      power: '394 hp',
      zeroTo100: '4.1 s',
      seats: '5',
    },
  },
  {
    slug: 'mclaren-720s',
    name: 'McLaren 720S',
    price: 299000,
    monthlyFrom: monthly(299000),
    type: 'Luxury',
    brand: 'McLaren',
    condition: 'New',
    description:
      'Carbon-tub lightness and relentless twin-turbo thrust — the 720S redefined the supercar benchmark.',
    cardImage: img('/images/mclaren-720s.jpg', 'White McLaren 720S, front three-quarter view'),
    detailImage: img('/images/mclaren-orange.jpg', 'Orange McLaren 720S, front right view'),
    specs: {
      mileage: '6,200 km',
      year: '2024',
      condition: 'New',
      transmission: 'Automatic',
      topSpeed: '341 km/h',
      power: '710 hp',
      zeroTo100: '2.9 s',
      seats: '2',
    },
  },
  {
    slug: 'bmw-x5',
    name: 'BMW X5',
    price: 90000,
    monthlyFrom: monthly(90000),
    type: 'SUV',
    brand: 'BMW',
    condition: 'Used',
    description:
      'The executive SUV that does everything — M-badged thrust when you want it, comfort when you do not.',
    cardImage: img('/images/bmw-x5.jpg', 'Gray BMW X5 M, rear three-quarter view'),
    detailImage: img('/images/bmw-x5.jpg', 'Gray BMW X5 M, rear three-quarter view'),
    specs: {
      mileage: '31,500 km',
      year: '2021',
      condition: 'Used',
      transmission: 'Automatic',
      topSpeed: '250 km/h',
      power: '523 hp',
      zeroTo100: '3.8 s',
      seats: '5',
    },
  },
  {
    slug: 'mercedes-amg-g63',
    name: 'Mercedes-AMG G63',
    price: 179000,
    monthlyFrom: monthly(179000),
    type: 'SUV',
    brand: 'Mercedes-Benz',
    condition: 'Certified Pre-Owned',
    description:
      'An icon in any postcode — hand-built, twin-turbocharged, and as uncompromising as it looks.',
    cardImage: img('/images/mercedes-g63.jpg', 'Silver Mercedes-AMG G63 parked among trees'),
    detailImage: img('/images/mercedes-g63.jpg', 'Silver Mercedes-AMG G63 parked among trees'),
    specs: {
      mileage: '21,000 km',
      year: '2022',
      condition: 'Certified Pre-Owned',
      transmission: 'Automatic',
      topSpeed: '220 km/h',
      power: '577 hp',
      zeroTo100: '4.5 s',
      seats: '5',
    },
  },
];

export const posts: Post[] = [
  {
    slug: 'mclaren-and-aston-martin-arrive-at-mixcars',
    title: 'McLaren and Aston Martin Arrive at MixCars',
    date: 'October 26, 2025',
    excerpt:
      'Two of the most coveted names in British performance have joined our Bangkok showroom floor.',
    cover: img('/images/mclaren-orange.jpg', 'Orange McLaren 720S, front right view'),
    body: [
      'We are thrilled to announce that McLaren and Aston Martin have officially joined the MixCars lineup. Both marques arrive with hand-selected examples of their most celebrated models, from the 720S to the latest Vantage.',
      'Every car in this arrival has passed our 160-point inspection and has been prepared by our in-house detailing studio before reaching the floor.',
      'As always, each vehicle comes with verified service history, transparent pricing, and a test-drive invitation — no appointment necessary during opening hours.',
      'Visit our Bangkok showroom to see both arrivals in person, or explore them online in the Vehicles section.',
    ],
  },
  {
    slug: '2025-porsche-lineup-unveiled',
    title: 'The 2025 Porsche Lineup, Unveiled',
    date: 'October 20, 2025',
    excerpt:
      'Porsche’s newest model year brings sharper GT3 RS aerodynamics and a more usable daily 911 than ever.',
    cover: img('/images/hero-911.jpg', 'Silver Porsche 911 parked on open tarmac'),
    body: [
      'Porsche has unveiled its 2025 lineup, and the headline act remains the 911 GT3 RS — now with even more focused aerodynamics and the track hardware that made its name.',
      'For buyers who want the 911 experience every day, the Carrera range gains subtle refinements to ride and infotainment while keeping the flat-six character intact.',
      'Our showroom currently holds several 2023–2024 911 examples, including a GT3 RS with the Weissach package. Each one is sold with a full Porsche service record.',
      'Book a visit to compare them back to back — there is no substitute for hearing them in person.',
    ],
  },
  {
    slug: 'how-to-choose-the-perfect-luxury-car',
    title: 'How to Choose the Perfect Luxury Car',
    date: 'October 12, 2025',
    excerpt:
      'Performance, presence, or practicality — a simple framework for narrowing down your next luxury car.',
    cover: img('/images/lamborghini-yellow.jpg', 'Yellow Lamborghini Huracán on the street'),
    body: [
      'The right luxury car is the one that fits your week, not just your wishlist. Start by being honest about usage: how many seats, how much luggage, and which roads you actually drive.',
      'Next, decide between character and convenience. A naturally aspirated V10 and a twin-turbo V8 deliver very different Mondays — test both before deciding.',
      'Finally, look at total cost of ownership: servicing, insurance, and depreciation vary wildly across the segment, and our advisors can walk you through real numbers for every model we stock.',
      'Our team is happy to arrange back-to-back test drives so the choice makes itself.',
    ],
  },
  {
    slug: 'leasing-vs-financing-what-s-better-for-you',
    title: 'Leasing vs Financing: What’s Better for You?',
    date: 'October 5, 2025',
    excerpt:
      'Two roads to the same steering wheel — how to decide between a lease and a finance plan.',
    cover: img('/images/bmw-blue-coupe.jpg', 'Blue BMW coupe parked on a city street'),
    body: [
      'Leasing keeps monthly payments low and lets you move into a new car every few years, but you never build equity toward the vehicle.',
      'Financing costs more per month while the plan runs, yet the car is yours at the end — usually the better path if you keep cars longer than three years.',
      'At MixCars both routes can be structured around your budget, with flexible terms and balloon options on selected stock.',
      'The honest answer comes from the numbers: bring your annual mileage and budget, and we will model both plans side by side in minutes.',
    ],
  },
];

export const team: TeamMember[] = [
  {
    name: 'Nattapong Suksawat',
    role: 'Founder & CEO',
    photo: img('/images/portrait-men-32.jpg', 'Portrait of Nattapong Suksawat'),
  },
  {
    name: 'Somchai Jaidee',
    role: 'Lead Service Advisor',
    photo: img('/images/portrait-men-85.jpg', 'Portrait of Somchai Jaidee'),
  },
  {
    name: 'Ploy Wongsawat',
    role: 'Sales Director',
    photo: img('/images/portrait-women-65.jpg', 'Portrait of Ploy Wongsawat'),
  },
];

export const testimonials: Testimonial[] = [
  {
    photo: img('/images/portrait-men-11.jpg', 'Portrait of Arthit Wongsakul'),
    quote:
      'From the first call to the handover, everything felt effortless. The Huracán was exactly as described — not a single surprise.',
    rating: 5,
    name: 'Arthit Wongsakul',
    vehicle: 'Lamborghini Huracán',
  },
  {
    photo: img('/images/portrait-women-50.jpg', 'Portrait of Melissa Tan'),
    quote:
      'Transparent pricing and a genuinely stress-free trade-in. I had my 911 valued and delivered within a week.',
    rating: 4.9,
    name: 'Melissa Tan',
    vehicle: 'Porsche 911',
  },
  {
    photo: img('/images/portrait-men-29.jpg', 'Portrait of Somchai Rattanaporn'),
    quote:
      'The team walked me through financing options with real numbers, no pressure. Best car-buying experience I have had.',
    rating: 5,
    name: 'Somchai Rattanaporn',
    vehicle: 'BMW M4',
  },
  {
    photo: img('/images/portrait-men-52.jpg', 'Portrait of Daniel Weiss'),
    quote:
      'They sourced the exact RS7 spec I wanted and handled every document. Communication was excellent throughout.',
    rating: 4.9,
    name: 'Daniel Weiss',
    vehicle: 'Audi RS7',
  },
  {
    photo: img('/images/portrait-women-26.jpg', 'Portrait of Napat Kiatprasert'),
    quote:
      'A fair trade-in value, a spotless Range Rover, and a delivery to my door. Could not ask for more.',
    rating: 4.8,
    name: 'Napat Kiatprasert',
    vehicle: 'Range Rover Sport',
  },
];

export const site: SiteConfig = {
  brand: 'MixCars®',
  city: 'Bangkok',
  address: '989 Rama I Road, Pathum Wan, Bangkok 10330, Thailand',
  phone: '+66 2 123 4567',
  email: 'hello@mixcars.com',
  openingHours: 'Mon–Sat, 9:00 AM – 7:00 PM',
  contactPerson: {
    name: 'Ploy Wongsawat',
    role: 'Sales Director',
    photo: img('/images/portrait-women-65.jpg', 'Portrait of Ploy Wongsawat'),
  },
};
