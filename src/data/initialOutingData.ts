import {
  AnnouncementItem,
  FacilityZone,
  GalleryItem,
  ScheduleActivity,
  ScoreRecord,
  Team,
  TeamMember,
} from '../types/outing';

export const OUTING_PHOTOS = {
  poster: '/assets/aistudio/final_1x_adb824ac.png',
  resortPavilion: '/src/assets/images/resort_sunset_pavilion_1795677820424.jpg',
  kayakRegatta: '/src/assets/images/outing_kayak_regatta_1795677821768.jpg',
  turfRelay: '/src/assets/images/outing_turf_relay_1795677825017.jpg',
  bonfireGala: '/src/assets/images/outing_bonfire_gala_1795677825011.jpg',
};

export const OUTING_META = {
  eventTitle: 'VYBE 2026',
  eventSubtitle: 'Annual Company Outing',
  tagline: 'Feel the Vibe. Live the Moment!',
  kickoffIsoDate: '2026-12-04T07:30:00',
  datesDisplay: 'December 04 – December 06, 2026',
  durationDisplay: '3 Days · 2 Nights',
  venueName: 'Alpenfels Sunset Ridge & Lake Resort',
  venueLocation: 'North Ridge Valley, Highland Horizon Sector',
  departureHub: 'HQ North Plaza · Charter Gates A–D',
  assemblyTime: '07:15 AM Assembly · 07:30 AM Departure',
  travelDuration: '2h 15m Express Highway Route',
  distanceDisplay: '118 km North via Alpine Ridge Pkwy',
  googleMapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Lake+Lucerne+Switzerland&travelmode=driving',
  totalAttendees: 80,
  totalTeams: 6,
  officialPosterUrl: '/assets/aistudio/final_1x_adb824ac.png',
  resortHeroPhotoUrl: '/src/assets/images/resort_sunset_pavilion_1795677820424.jpg',
};

export const ROUTE_CHECKPOINTS = [
  {
    step: '01',
    time: '07:15 AM',
    place: 'HQ North Plaza · Gates A–D',
    detail: 'Check in with your Team Captain, collect wristband & load luggage.',
  },
  {
    step: '02',
    time: '07:30 AM',
    place: 'Charter Coach Convoy Departure',
    detail: 'Direct express highway route with onboard coffee & music.',
  },
  {
    step: '03',
    time: '09:00 AM',
    place: 'Highland Vista Scenic Rest Stop',
    detail: '15-minute mountain lookout stretch & team group photo.',
  },
  {
    step: '04',
    time: '10:00 AM',
    place: 'Alpenfels Sunset Ridge & Lake Resort',
    detail: 'Express QR room key drop & welcome lakeside brunch.',
  },
];

export const THEME_DATA = {
  title: 'VYBE 2026',
  kicker: 'Annual Outing Official Theme',
  tagline: 'Feel the Vibe. Live the Moment!',
  narrative:
    'VYBE 2026 is all about flipping the switch from Work Mode OFF to VYBE Mode ON. Over three unforgettable days against sunset mountain horizons, we unplug from daily routines, rally with our 6 power-packed squads, and celebrate the energy, music, and camaraderie that power our crew.',
  videoTeaser: {
    title: 'VYBE 2026 Official Reveal Teaser — "Flip the Switch"',
    duration: '02:14',
    resolution: '4K Reveal Film',
    chapters: [
      { time: '00:00', label: 'Work Mode: OFF' },
      { time: '00:38', label: 'VYBE Mode: ON — The Sunset Horizon' },
      { time: '01:12', label: '6 Teams | 1 VYBE 2026' },
      { time: '01:48', label: 'Destination Reveal & Night Festival' },
    ],
  },
  posters: [
    {
      id: 'poster-1',
      code: 'POSTER-01',
      title: 'Official VYBE 2026 Hero Poster',
      format: 'Key Art · Work Mode OFF / VYBE Mode ON',
      caption:
        'The official VYBE 2026 annual outing key art featuring the sunset mountain horizon and mode toggle switch.',
      aspect: '16:9',
      imageSrc: '/assets/aistudio/image_78d41b12.png',
    },
    {
      id: 'poster-2',
      code: 'POSTER-02',
      title: 'Lake Lucerne Kayak Regatta & Arena Trials',
      format: 'Competition Showcase · 6 Squads',
      caption:
        'High-energy tandem kayak heats, turf sprint relays, and championship multiplier trials across North Cove.',
      aspect: '16:9',
      imageSrc: '/src/assets/images/outing_kayak_regatta_1795677821768.jpg',
    },
    {
      id: 'poster-3',
      code: 'POSTER-03',
      title: 'Starlight Bonfire & Lakeside Gala Night',
      format: 'Evening Pass Key Art · 16:9',
      caption:
        'Twilight concert, bonfire session, and championship trophy celebration by the lake.',
      aspect: '16:9',
      imageSrc: '/src/assets/images/outing_bonfire_gala_1795677825011.jpg',
    },
  ],
  pillars: [
    {
      code: '01',
      title: 'Cross-Department Synergy',
      description:
        'Every team blends Engineering, Product, Design, Operations, and GTM members who rarely collaborate day-to-day.',
    },
    {
      code: '02',
      title: 'Balanced Competition Matrix',
      description:
        'Points are distributed across pre-outing challenges, high-energy outdoor relays, water trials, and trivia showdowns.',
    },
    {
      code: '03',
      title: 'Restorative Unplugging',
      description:
        'Dedicated open blocks for lake kayaking, cedar sauna circuits, trail hikes, and unhurried lakeside dining.',
    },
    {
      code: '04',
      title: 'The VYBE Cup Legacy',
      description:
        'The winning team claims the engraved VYBE 2026 Cup and selects our Q1 company charity impact partner.',
    },
  ],
};

export const FACILITY_ZONES: FacilityZone[] = [
  {
    id: 'zone-1',
    code: 'ZONE-A1',
    name: 'North Ridge Main Pavilion & Lakeside Deck',
    category: 'Grounds',
    summary:
      'Central check-in lobby, welcome lounge, and panoramic glass assembly hall overlooking the alpine lake.',
    capacity: '220 Guests Seated',
    operatingHours: '24 Hours (Concierge Desk)',
    highlights: [
      'Express QR Badge Check-In Desk',
      'Lakeside Sunset Firepits',
      'Main Keynote & Trivia Amphitheater',
    ],
    mapCoordinates: { x: 28, y: 35 },
    wireframeLabel: 'Main Pavilion',
    imageSrc: '/src/assets/images/resort_sunset_pavilion_1795677820424.jpg',
  },
  {
    id: 'zone-2',
    code: 'ZONE-B2',
    name: 'Pinecrest Lakefront Cabins & Suites',
    category: 'Accommodation',
    summary:
      'Private twin-share and executive alpine suites with heated slate floors, private balconies, and high-speed fiber.',
    capacity: '90 Suites & 12 Timber Villas',
    operatingHours: 'Check-In 11:30 AM · Check-Out 01:00 PM',
    highlights: [
      'Pre-assigned Digital Room Keys',
      'Private Lake or Forest View Balconies',
      'In-Room Outing Swag Pack & Merch',
    ],
    mapCoordinates: { x: 64, y: 26 },
    wireframeLabel: 'Lakefront Suites',
    imageSrc: '/src/assets/images/resort_sunset_pavilion_1795677820424.jpg',
  },
  {
    id: 'zone-3',
    code: 'ZONE-C3',
    name: 'Timber Hearth Terrace & Evening Bonfire Lounge',
    category: 'Dining',
    summary:
      'All-day culinary pavilion serving buffet breakfasts, wood-fired lunches, and the Day 2 Championship Gala dinner.',
    capacity: '180 Indoor + 80 Terrace',
    operatingHours: '07:00 AM – 11:30 PM',
    highlights: [
      'Live Wood-Fired Grill & Vegan Stations',
      'Lakeside Bonfire Ring & String Lights',
      'Dedicated Dietary Concierge',
    ],
    mapCoordinates: { x: 46, y: 62 },
    wireframeLabel: 'Bonfire Terrace',
    imageSrc: '/src/assets/images/outing_bonfire_gala_1795677825011.jpg',
  },
  {
    id: 'zone-4',
    code: 'ZONE-D4',
    name: 'Highland Turf Arena & Regatta Launch Dock',
    category: 'Arena',
    summary:
      'Regulation multi-sport turf field, modular tactical obstacle rigs, and lakeside kayak regatta launch dock.',
    capacity: '6 Simultaneous Team Lanes',
    operatingHours: '08:00 AM – 07:00 PM',
    highlights: [
      'Electronic Timing Gates & Scoreboard',
      'Tandem Kayak Regatta Fleet',
      'Spectator Bleachers & Audio Booth',
    ],
    mapCoordinates: { x: 75, y: 68 },
    wireframeLabel: 'Turf Arena & Dock',
    imageSrc: '/src/assets/images/outing_turf_relay_1795677825017.jpg',
  },
  {
    id: 'zone-5',
    code: 'ZONE-E5',
    name: 'Coach Terminal & Welcome Hub',
    category: 'Logistics',
    summary:
      'Charter bus arrival bay, luggage drop-off carousel, and emergency medical & organizer command post.',
    capacity: '6 Charter Coaches',
    operatingHours: '06:30 AM – 10:00 PM',
    highlights: [
      'Direct Luggage-to-Room Transfer',
      'Lost & Found Command Desk',
      'Return Shuttle Boarding Gates A–D',
    ],
    mapCoordinates: { x: 18, y: 74 },
    wireframeLabel: 'Coach Welcome Hub',
    imageSrc: '/src/assets/images/outing_kayak_regatta_1795677821768.jpg',
  },
];

export const PACKING_CHECKLIST = [
  {
    id: 'pack-1',
    item: 'Employee ID / QR Boarding Pass (Digital or Printed)',
    category: 'Mandatory',
  },
  {
    id: 'pack-2',
    item: 'Team Colored Athletic Jersey (Distributed at Office / Check-in)',
    category: 'Competition',
  },
  {
    id: 'pack-3',
    item: 'Trail Running / High-Grip Sneakers for Arena & Obstacle Relays',
    category: 'Footwear',
  },
  {
    id: 'pack-4',
    item: 'Light Windbreaker or Alpine Fleece for Evening Bonfire',
    category: 'Apparel',
  },
  {
    id: 'pack-5',
    item: 'Smart Casual Attire for Day 2 Championship Gala Night',
    category: 'Evening',
  },
  {
    id: 'pack-6',
    item: 'Swimwear & Quick-Dry Towel for Lake Regatta & Thermal Pool',
    category: 'Leisure',
  },
];

export const INITIAL_TEAMS: Team[] = [
  {
    id: 'team-01',
    code: 'TEAM 01',
    name: 'Kiraak Crew',
    emoji: '🔥',
    tagline: 'Blazing Precision. Unstoppable Momentum.',
    themeIdentity: 'Crimson Flame & Tactical Trailblazers',
    element: 'Fire & Pulse',
    manifesto:
      'Led by Captain Sudheer Yedunuri, Kiraak Crew brings relentless fire and rapid-fire coordination across trivia, relays, and arena showdowns.',
    captainId: 't1-capt',
    captainMessage:
      'Bring the fire to every challenge—from the opening parade to the grand finale, Kiraak Crew plays to win!',
    basePoints: 0,
    winsCount: 2,
    patternLabel: 'KIRAAK CREW · TEAM 01',
    gradientFrom: '#B80D58',
    gradientTo: '#FF2A85',
    accentHex: '#C81E52',
    imageSrc: '/src/assets/images/outing_turf_relay_1795677825017.jpg',
    strengths: [
      { label: 'Pre-VYBE Trivia & Recall', score: 98 },
      { label: 'Creative Meme Battles', score: 94 },
      { label: 'Arena Sprint Relays', score: 92 },
    ],
  },
  {
    id: 'team-02',
    code: 'TEAM 02',
    name: 'Tezo Mafia',
    emoji: '⚡',
    tagline: 'Strike Fast. Electrify the Arena.',
    themeIdentity: 'Solar Volt & High-Speed Specialists',
    element: 'Amber Lightning',
    manifesto:
      'Led by Captain Santhosh Samudrala, Tezo Mafia strikes with high-voltage speed and consistency across every challenge.',
    captainId: 't2-capt',
    captainMessage:
      'High energy, sharp teamwork, and full throttle in every heat—let us light up the VYBE 2026 scoreboard!',
    basePoints: 0,
    winsCount: 3,
    patternLabel: 'TEZO MAFIA · TEAM 02',
    gradientFrom: '#E65100',
    gradientTo: '#FFD400',
    accentHex: '#B45309',
    imageSrc: '/src/assets/images/outing_kayak_regatta_1795677821768.jpg',
    strengths: [
      { label: 'All-Event Consistency', score: 96 },
      { label: 'Floor Logo Hunt Speed', score: 93 },
      { label: 'Desk Décor & Visual Vibe', score: 91 },
    ],
  },
  {
    id: 'team-03',
    code: 'TEAM 03',
    name: 'Dune Palyam',
    emoji: '🦅',
    tagline: 'Soar Higher. Own the Horizon.',
    themeIdentity: 'Violet Phoenix & Strategic Navigators',
    element: 'Phoenix & Aether',
    manifesto:
      'Led by Captain Hasnu Zama, Dune Palyam combines fearless strategy, creative flair, and clutch finishes.',
    captainId: 't3-capt',
    captainMessage:
      'Every checkpoint and every buzzer counts—rise together and let Dune Palyam claim the VYBE Cup!',
    basePoints: 0,
    winsCount: 2,
    patternLabel: 'DUNE PALYAM · TEAM 03',
    gradientFrom: '#5B047A',
    gradientTo: '#C91CE0',
    accentHex: '#6D28D9',
    imageSrc: '/src/assets/images/outing_bonfire_gala_1795677825011.jpg',
    strengths: [
      { label: 'Lake Regatta & Water Trials', score: 97 },
      { label: 'Creative Meme & Vibe Battles', score: 93 },
      { label: 'Team Rhythm & Morale', score: 95 },
    ],
  },
  {
    id: 'team-04',
    code: 'TEAM 04',
    name: 'Tezo Samrat',
    emoji: '👑',
    tagline: 'Rule the Arena. Claim the Crown.',
    themeIdentity: 'Emerald Spartans & Royal Strategists',
    element: 'Emerald Crown',
    manifesto:
      'Led by Captain Srinivas Anumala, Tezo Samrat is built for high-pressure physical and tactical showdowns.',
    captainId: 't4-capt',
    captainMessage:
      'Stand shoulder to shoulder in the turf arena and tug-of-war brackets—Tezo Samrat plays with championship poise!',
    basePoints: 0,
    winsCount: 2,
    patternLabel: 'TEZO SAMRAT · TEAM 04',
    gradientFrom: '#046C4E',
    gradientTo: '#10B981',
    accentHex: '#047857',
    imageSrc: '/src/assets/images/resort_sunset_pavilion_1795677820424.jpg',
    strengths: [
      { label: 'Power & Arena Finals', score: 97 },
      { label: 'Pre-VYBE Trivia Precision', score: 91 },
      { label: 'Floor Logo Hunt Navigation', score: 90 },
    ],
  },
  {
    id: 'team-05',
    code: 'TEAM 05',
    name: 'Goonies Gone Wild',
    emoji: '🌊',
    tagline: 'Ride the Vortex. Unleash the Wild.',
    themeIdentity: 'Ocean Surge & Endurance Challengers',
    element: 'Tide & Vortex',
    manifesto:
      'Led by Captain Mahesh Bonala, Goonies Gone Wild flows seamlessly across water trials, orienteering, and rapid relays.',
    captainId: 't5-capt',
    captainMessage:
      'Keep our momentum rolling like a tidal wave—back every teammate and dominate the regatta and ridge relays!',
    basePoints: 0,
    winsCount: 2,
    patternLabel: 'GOONIES GONE WILD · TEAM 05',
    gradientFrom: '#1D4ED8',
    gradientTo: '#0EA5E9',
    accentHex: '#0369A1',
    imageSrc: '/src/assets/images/outing_kayak_regatta_1795677821768.jpg',
    strengths: [
      { label: 'Kayak Regatta Coordination', score: 96 },
      { label: 'Cipher & Compass Orienteering', score: 92 },
      { label: 'Sprint Baton Handoffs', score: 90 },
    ],
  },
  {
    id: 'team-06',
    code: 'TEAM 06',
    name: 'Thaggedhe Le',
    emoji: '🛡️',
    tagline: 'Never Back Down. Boundless Energy.',
    themeIdentity: 'Orchid Unstoppable & Puzzle Masters',
    element: 'Infinity Shield',
    manifesto:
      'Led by Captain Liyakhath, Thaggedhe Le unlocks complex ciphers, trivia rounds, and synchronized team challenges without ever backing down.',
    captainId: 't6-capt',
    captainMessage:
      'Thaggedhe Le never backs down—stay locked in, back each other up, and outsmart the field in every round!',
    basePoints: 0,
    winsCount: 1,
    patternLabel: 'THAGGEDHE LE · TEAM 06',
    gradientFrom: '#8E0B6C',
    gradientTo: '#FF6B3D',
    accentHex: '#7E22CE',
    imageSrc: '/src/assets/images/outing_bonfire_gala_1795677825011.jpg',
    strengths: [
      { label: 'Cipher & Riddle Solving', score: 97 },
      { label: 'Cross-Team Synergy', score: 94 },
      { label: 'Fireside Trivia Speed', score: 91 },
    ],
  },
];

interface RawTeamRosterSpec {
  teamId: string;
  captain: { name: string; gender: 'men' | 'women'; portraitId: number; role: string; dept: string };
  members: { name: string; gender: 'men' | 'women'; portraitId: number; role: string; dept: string }[];
}

const RAW_TEAM_ROSTERS: RawTeamRosterSpec[] = [
  // TEAM 1: KIRAAK CREW
  {
    teamId: 'team-01',
    captain: {
      name: 'Sudheer Yedunuri',
      gender: 'men',
      portraitId: 11,
      role: 'Kiraak Crew Captain · Senior Software Engineer',
      dept: 'Engineering',
    },
    members: [
      { name: 'Sai Charan Vanamala', gender: 'men', portraitId: 12, role: 'Engineering Manager', dept: 'Engineering' },
      { name: 'Archisman Kundu', gender: 'men', portraitId: 13, role: 'Engineering Lead', dept: 'Engineering' },
      { name: 'Tarun Veerabrahma', gender: 'men', portraitId: 14, role: 'Full Stack Engineer', dept: 'Engineering' },
      { name: 'Mahender Pottavathina', gender: 'men', portraitId: 15, role: 'Backend Engineer', dept: 'Engineering' },
      { name: 'Deepthi.P', gender: 'women', portraitId: 11, role: 'Product Designer', dept: 'Design' },
      { name: 'Akella Sai Srujana', gender: 'women', portraitId: 12, role: 'Analytics Engineer', dept: 'Data & AI' },
      { name: 'Bharani Peddakotla', gender: 'men', portraitId: 16, role: 'Data Scientist', dept: 'Data & AI' },
      { name: 'Lav Kumar', gender: 'men', portraitId: 17, role: 'Senior Systems Engineer', dept: 'Engineering' },
      { name: 'Sarfaraj Ahemad', gender: 'men', portraitId: 18, role: 'Cloud Solutions Architect', dept: 'Platform' },
      { name: 'Revanth Kumar', gender: 'men', portraitId: 19, role: 'Software Engineer', dept: 'Engineering' },
      { name: 'Abhir Jadhav', gender: 'men', portraitId: 20, role: 'Software Engineer', dept: 'Engineering' },
      { name: 'Sai Surya Vamshi Mendikar', gender: 'men', portraitId: 21, role: 'Mobile Application Engineer', dept: 'Engineering' },
      { name: 'Disha Das', gender: 'women', portraitId: 13, role: 'Product Designer', dept: 'Design' },
    ],
  },
  // TEAM 2: TEZO MAFIA
  {
    teamId: 'team-02',
    captain: {
      name: 'Santhosh Samudrala',
      gender: 'men',
      portraitId: 22,
      role: 'Tezo Mafia Captain · QA Automation Lead',
      dept: 'Quality',
    },
    members: [
      { name: 'Bitrugu Sravan Kumar', gender: 'men', portraitId: 23, role: 'Data Engineering Lead', dept: 'Data & AI' },
      { name: 'Akshita Pattnaik', gender: 'women', portraitId: 14, role: 'Product Designer', dept: 'Design' },
      { name: 'Aditya Namburi', gender: 'men', portraitId: 24, role: 'Software Engineer', dept: 'Engineering' },
      { name: 'Gade Harika', gender: 'women', portraitId: 15, role: 'Product Designer', dept: 'Design' },
      { name: 'Aryan Chatterjee', gender: 'men', portraitId: 25, role: 'AI & ML Engineer', dept: 'Data & AI' },
      { name: 'Sayandhana Nayar', gender: 'women', portraitId: 16, role: 'QA Analyst', dept: 'Quality' },
      { name: 'Anusree Eluri', gender: 'women', portraitId: 17, role: 'Software Engineer', dept: 'Engineering' },
      { name: 'Hanumantha Reddy', gender: 'men', portraitId: 26, role: 'Data Engineer', dept: 'Data & AI' },
      { name: 'Shreyas Vishnupurikar', gender: 'men', portraitId: 27, role: 'Product Analyst', dept: 'Product' },
      { name: 'Rupesh Kumar Badam', gender: 'men', portraitId: 28, role: 'Full Stack Engineer', dept: 'Engineering' },
      { name: 'Sakethram Nandiraju', gender: 'men', portraitId: 29, role: 'Analytics Consultant', dept: 'Data & AI' },
      { name: 'Viswanath CH', gender: 'men', portraitId: 30, role: 'Systems Architect', dept: 'Infrastructure' },
      { name: 'Surendra Yalamanchili', gender: 'men', portraitId: 31, role: 'DevOps Specialist', dept: 'Cloud Ops' },
    ],
  },
  // TEAM 3: DUNE PALYAM
  {
    teamId: 'team-03',
    captain: {
      name: 'Hasnu Zama',
      gender: 'men',
      portraitId: 32,
      role: 'Dune Palyam Captain · Platform Specialist',
      dept: 'Platform',
    },
    members: [
      { name: 'Jajan James', gender: 'men', portraitId: 69, role: 'Creative & Experience Lead', dept: 'Design' },
      { name: 'Siva Gnani Meruga', gender: 'men', portraitId: 34, role: 'QA Automation Engineer', dept: 'Quality' },
      { name: 'Samit Krishna', gender: 'men', portraitId: 35, role: 'Data Engineer', dept: 'Data & AI' },
      { name: 'A SRAVANTHI', gender: 'women', portraitId: 18, role: 'Quality Assurance Specialist', dept: 'Quality' },
      { name: 'Kiran Mahara', gender: 'men', portraitId: 36, role: 'Platform Engineer', dept: 'Platform' },
      { name: 'Lakshmi Sravya Saripella', gender: 'women', portraitId: 19, role: 'Business Analyst', dept: 'Product' },
      { name: 'Ramyasri Sanaboina', gender: 'women', portraitId: 20, role: 'Software Developer', dept: 'Engineering' },
      { name: 'Harikanth Nakka', gender: 'men', portraitId: 37, role: 'Cloud Engineer', dept: 'Cloud Ops' },
      { name: 'Ruthesh Medaboina', gender: 'men', portraitId: 38, role: 'Full Stack Engineer', dept: 'Engineering' },
      { name: 'Syed Sayeed', gender: 'men', portraitId: 39, role: 'Senior Full Stack Engineer', dept: 'Engineering' },
      { name: 'I V N Sai Nitin', gender: 'men', portraitId: 40, role: 'DevSecOps Engineer', dept: 'Security' },
      { name: 'Vankayala Raj Kamal', gender: 'men', portraitId: 41, role: 'Enterprise Solutions Lead', dept: 'Delivery' },
      { name: 'Aamir', gender: 'men', portraitId: 33, role: 'Data Analyst', dept: 'Data & AI' },
    ],
  },
  // TEAM 4: TEZO SAMRAT
  {
    teamId: 'team-04',
    captain: {
      name: 'Srinivas Anumala',
      gender: 'men',
      portraitId: 42,
      role: 'Tezo Samrat Captain · Principal Consultant',
      dept: 'Delivery',
    },
    members: [
      { name: 'Seetharamudu Botchala', gender: 'men', portraitId: 43, role: 'Site Reliability Engineer', dept: 'Cloud Ops' },
      { name: 'Veeranjaneylu Gogasani', gender: 'men', portraitId: 44, role: 'Practice Head', dept: 'Engineering' },
      { name: 'Preetam', gender: 'men', portraitId: 45, role: 'Cloud Ops Engineer', dept: 'Cloud Ops' },
      { name: 'Shruti Shreya', gender: 'women', portraitId: 21, role: 'Product Marketing Associate', dept: 'Growth' },
      { name: 'Sonali gurrala', gender: 'women', portraitId: 22, role: 'Business Analyst', dept: 'Product' },
      { name: 'Smaranika Bhuyan', gender: 'women', portraitId: 23, role: 'Frontend Specialist', dept: 'Engineering' },
      { name: 'Ganthagoru Ambika', gender: 'women', portraitId: 24, role: 'UX Specialist', dept: 'Design' },
      { name: 'Shyamsundar Sriramdas', gender: 'men', portraitId: 46, role: 'Product Delivery Lead', dept: 'Product' },
      { name: 'Habib Mohammed Abdul Illa', gender: 'men', portraitId: 47, role: 'Platform Engineer', dept: 'Engineering' },
      { name: 'Chaitanya Madduri', gender: 'men', portraitId: 48, role: 'Data Architect', dept: 'Data & AI' },
      { name: 'Saurav Chatterjee', gender: 'men', portraitId: 49, role: 'AI/ML Specialist', dept: 'Data & AI' },
      { name: 'Abdul Rahman', gender: 'men', portraitId: 50, role: 'Systems Engineer', dept: 'Infrastructure' },
    ],
  },
  // TEAM 5: GOONIES GONE WILD
  {
    teamId: 'team-05',
    captain: {
      name: 'Mahesh Bonala',
      gender: 'men',
      portraitId: 51,
      role: 'Goonies Gone Wild Captain · DevOps Engineer',
      dept: 'Cloud Ops',
    },
    members: [
      { name: 'Suresh Ventrapati', gender: 'men', portraitId: 52, role: 'Principal Engineer', dept: 'Engineering' },
      { name: 'Irfan Shaik', gender: 'men', portraitId: 53, role: 'Site Reliability Engineer', dept: 'Cloud Ops' },
      { name: 'Kushagra Tripathi', gender: 'men', portraitId: 54, role: 'Senior Backend Engineer', dept: 'Engineering' },
      { name: 'Naresh Gangadhara', gender: 'men', portraitId: 55, role: 'Cloud Architect', dept: 'Platform' },
      { name: 'Amrutha Kanjiparambil', gender: 'women', portraitId: 25, role: 'People Experience Specialist', dept: 'People & Culture' },
      { name: 'Bhargavi Kandru', gender: 'women', portraitId: 26, role: 'Product & Delivery Lead', dept: 'Product' },
      { name: 'Bhavana Kakumanu', gender: 'women', portraitId: 27, role: 'Frontend Developer', dept: 'Engineering' },
      { name: 'Kunal Sharma', gender: 'men', portraitId: 56, role: 'Product Strategist', dept: 'Product' },
      { name: 'Marepalli Nikhil Kumar', gender: 'men', portraitId: 57, role: 'Full Stack Developer', dept: 'Engineering' },
      { name: 'Nitish Dubey', gender: 'men', portraitId: 58, role: 'Solutions Engineer', dept: 'Delivery' },
      { name: 'Sai Charan Rendedla', gender: 'men', portraitId: 59, role: 'Full Stack Developer', dept: 'Engineering' },
    ],
  },
  // TEAM 6: THAGGEDHE LE
  {
    teamId: 'team-06',
    captain: {
      name: 'Liyakhath',
      gender: 'men',
      portraitId: 60,
      role: 'Thaggedhe Le Captain · Platform Director',
      dept: 'Platform',
    },
    members: [
      { name: 'Vineel', gender: 'men', portraitId: 61, role: 'Software Developer', dept: 'Engineering' },
      { name: 'Gavaskar', gender: 'men', portraitId: 62, role: 'Architecture Lead', dept: 'Engineering' },
      { name: 'Pruthvi Raju', gender: 'men', portraitId: 63, role: 'Full Stack Developer', dept: 'Engineering' },
      { name: 'Ajay Keelu', gender: 'men', portraitId: 64, role: 'Product Analyst', dept: 'Product' },
      { name: 'Bandari Chandrika', gender: 'women', portraitId: 28, role: 'Product Manager', dept: 'Product' },
      { name: 'Sindhuja Thogaru', gender: 'women', portraitId: 29, role: 'Business Intelligence Lead', dept: 'Data & AI' },
      { name: 'Puja Pradhan', gender: 'women', portraitId: 30, role: 'People Operations Partner', dept: 'People & Culture' },
      { name: 'Nyshitha Rathna Mala Thota', gender: 'women', portraitId: 31, role: 'Frontend Engineer', dept: 'Engineering' },
      { name: 'Thuladhar', gender: 'men', portraitId: 65, role: 'Backend Specialist', dept: 'Engineering' },
      { name: 'Saurabh Kumar', gender: 'men', portraitId: 66, role: 'Backend Developer', dept: 'Engineering' },
      { name: 'Sindhur Mariganti', gender: 'men', portraitId: 67, role: 'Data & AI Lead', dept: 'Data & AI' },
      { name: 'Dinesh Rachapudi', gender: 'men', portraitId: 68, role: 'Senior Software Engineer', dept: 'Engineering' },
    ],
  },
];

const CAPTAIN_STORY_MAP: Record<
  string,
  { bio: string; funTraits: string[] }
> = {
  'team-01': {
    bio: 'Brace yourselves for Captain Sudheer Yedunuri! Leading Kiraak Crew with razor-sharp engineering instincts and unmatched energy, Sudheer brings rapid-fire coordination to every trivia round, relay, and arena showdown on the road to the VYBE 2026 Cup!',
    funTraits: [
      'Fire-Captain',
      'Trivia Grandmaster',
      'Dance Floor Dynamo',
      'Meme Maestro',
    ],
  },
  'team-02': {
    bio: 'Get ready for Captain Santhosh Samudrala! Precision-driven and always two steps ahead, Santhosh keeps Tezo Mafia operating at peak voltage from the kayak regatta to the grand finale tug-of-war!',
    funTraits: [
      'Volt Strategist',
      'Team Cheerleader',
      'Regatta Pacer',
      'Vibe Catalyst',
    ],
  },
  'team-03': {
    bio: 'Make way for Captain Hasnu Zama! Whether navigating forest checkpoints or orchestrating last-second buzzer victories, Hasnu keeps Dune Palyam soaring under pressure with bold strategy and non-stop laughs!',
    funTraits: [
      'Phoenix Commander',
      'Clutch Buzzer Ace',
      'Bonfire Storyteller',
      'Tactical Anchor',
    ],
  },
  'team-04': {
    bio: 'All hail Captain Srinivas Anumala! A natural leader who brings out the best in every teammate, Srinivas combines sharp game-theory tactics with pure festival joy as Tezo Samrat charges toward the VYBE 2026 crown!',
    funTraits: [
      'Samrat Strategist',
      'Obstacle Blitz Pro',
      'Team Cheerleader',
      'Late-Night Jammer',
    ],
  },
  'team-05': {
    bio: 'Ride the wave with Captain Mahesh Bonala! Blending calm leadership with unstoppable competitive drive, Mahesh turns every obstacle relay and lake trial into a masterclass in teamwork for Goonies Gone Wild!',
    funTraits: [
      'Wave Navigator',
      'Relay Sprinter',
      'Squad Hype-Master',
      'Strategy Maestro',
    ],
  },
  'team-06': {
    bio: 'Enter the arena with Captain Liyakhath! Calm under pressure and fearless in head-to-head competition, Liyakhath leads Thaggedhe Le with unshakeable focus and legendary hype—never backing down from any challenge!',
    funTraits: [
      'Shield Commander',
      'Tug-of-War Titan',
      'Playlist Curator',
      'Arena Motivator',
    ],
  },
};

export const INITIAL_MEMBERS: TeamMember[] = RAW_TEAM_ROSTERS.flatMap(
  (roster, teamIdx) => {
    const tNum = teamIdx + 1;
    const baseEmpNum = 1810 + teamIdx * 15;
    const teamName =
      INITIAL_TEAMS.find((t) => t.id === roster.teamId)?.name || `Team 0${tNum}`;
    const captainStory = CAPTAIN_STORY_MAP[roster.teamId] || {
      bio: `Leading ${teamName} into VYBE 2026 across all pre-outing and resort arena showdowns.`,
      funTraits: [
        'Dance Floor Dynamo',
        'Team Cheerleader',
        'Fire-Captain',
        'Meme Maestro',
      ],
    };

    const captainMember: TeamMember = {
      id: `t${tNum}-capt`,
      name: roster.captain.name,
      employeeId: `Emp. ID - ${baseEmpNum}`,
      role: roster.captain.role,
      department: roster.captain.dept,
      location: `Tezo Hub · ${teamName}`,
      teamId: roster.teamId,
      isCaptain: true,
      bio: captainStory.bio,
      funTraits: captainStory.funTraits,
      specialty: 'Team Captain & Strategy Anchor',
      eventsParticipating: [
        'Pre-VYBE Trivia Night',
        'Highland Obstacle Blitz',
        'Grand Finale Tug-of-War',
      ],
      avatarUrl: `https://randomuser.me/api/portraits/${roster.captain.gender}/${roster.captain.portraitId}.jpg`,
    };

    const squadMembers: TeamMember[] = roster.members.map((m, idx) => ({
      id: `t${tNum}-mem-${idx + 1}`,
      name: m.name,
      employeeId: `Emp. ID - ${baseEmpNum + idx + 1}`,
      role: m.role,
      department: m.dept,
      location: `Tezo Hub · ${teamName}`,
      teamId: roster.teamId,
      isCaptain: false,
      bio: `Core squad member representing ${teamName} at VYBE 2026.`,
      specialty: 'Arena & Regatta Contender',
      eventsParticipating: [
        'Cipher & Compass Trial',
        'Lake Lucerne Kayak Regatta',
      ],
      avatarUrl: `https://randomuser.me/api/portraits/${m.gender}/${m.portraitId}.jpg`,
    }));

    return [captainMember, ...squadMembers];
  }
);

export const INITIAL_SCHEDULE: ScheduleActivity[] = [
  // DAY 1
  {
    id: 'act-101',
    day: 'Day 1',
    dateLabel: 'Friday, Dec 04',
    startTime: '07:30 AM',
    endTime: '08:15 AM',
    title: 'HQ Assembly & Charter Coach Boarding',
    location: 'HQ North Plaza · Gates A–D',
    category: 'Logistics',
    description:
      'Check in with your Team Captain, collect your travel wristband and hydration kit, and board your assigned coach.',
    dressCode: 'Travel Comfort + Team Cap',
    coordinator: 'Logistics Desk · Samira K.',
  },
  {
    id: 'act-102',
    day: 'Day 1',
    dateLabel: 'Friday, Dec 04',
    startTime: '11:00 AM',
    endTime: '12:30 PM',
    title: 'Resort Arrival, Express Key Drop & Welcome Brunch',
    location: 'North Ridge Main Pavilion & Atrium',
    category: 'Dining',
    description:
      'QR room key collection with direct luggage transfer to cabins, followed by an alpine buffet brunch overlooking the lake.',
    dressCode: 'Casual',
    coordinator: 'Hospitality Team',
  },
  {
    id: 'act-103',
    day: 'Day 1',
    dateLabel: 'Friday, Dec 04',
    startTime: '01:30 PM',
    endTime: '02:45 PM',
    title: 'Opening Ceremony: VYBE Mode Kickoff & 6-Team Parade',
    location: 'Highland Turf Arena',
    category: 'Competition',
    description:
      'Official kickoff ceremony, unveiling of the VYBE 2026 Cup, and each of the 6 teams’ entrance formation.',
    pointsAvailable: 100,
    dressCode: 'Full Team Jersey',
    coordinator: 'Event Committee · Jordan T.',
    isHappeningNow: true,
  },
  {
    id: 'act-104',
    day: 'Day 1',
    dateLabel: 'Friday, Dec 04',
    startTime: '03:15 PM',
    endTime: '05:30 PM',
    title: 'Event 01: Cipher & Compass Ridge Orienteering',
    location: 'Forest Trail Checkpoints 1–6',
    category: 'Competition',
    description:
      'All 6 squads navigate 6 topographic checkpoints, solving engineering and company-history ciphers before sunset.',
    pointsAvailable: 150,
    dressCode: 'Trail Sneakers + Team Jersey',
    coordinator: 'Arena Marshals',
  },
  {
    id: 'act-105',
    day: 'Day 1',
    dateLabel: 'Friday, Dec 04',
    startTime: '07:30 PM',
    endTime: '10:30 PM',
    title: 'Lakeside Wood-Fired Dinner & Fireside Trivia Showdown',
    location: 'The Boathouse & Timber Hearth Hall',
    category: 'Competition',
    description:
      'Long-table feast followed by a 4-round live buzzer trivia battle covering pop culture, strategy, and company lore.',
    pointsAvailable: 120,
    dressCode: 'Warm Alpine Casual',
    coordinator: 'Quizmaster Alex & Culinary Team',
  },

  // DAY 2
  {
    id: 'act-201',
    day: 'Day 2',
    dateLabel: 'Saturday, Dec 05',
    startTime: '07:30 AM',
    endTime: '09:00 AM',
    title: 'Sunrise Alpine Breakfast & Captain Strategy Briefing',
    location: 'Timber Hearth Dining Terrace',
    category: 'Dining',
    description:
      'Fuel up with hot espresso, eggs benedict, and mountain pastries while the 6 Captains submit final heat lineups.',
    dressCode: 'Athletic Gear',
    coordinator: 'Hospitality Team',
  },
  {
    id: 'act-202',
    day: 'Day 2',
    dateLabel: 'Saturday, Dec 05',
    startTime: '09:30 AM',
    endTime: '12:00 PM',
    title: 'Event 03: Highland Obstacle Blitz & Alpine Ridge Relay',
    location: 'Highland Turf Arena',
    category: 'Competition',
    description:
      'High-octane 6-lane relay featuring balance beams, cargo nets, puzzle locks, and team sprint baton handoffs.',
    pointsAvailable: 200,
    dressCode: 'Team Jersey + Grip Footwear',
    coordinator: 'Head Referee Marcus',
  },
  {
    id: 'act-203',
    day: 'Day 2',
    dateLabel: 'Saturday, Dec 05',
    startTime: '01:30 PM',
    endTime: '03:45 PM',
    title: 'Event 04: Lake Lucerne Kayak Regatta & Buoy Retrieval',
    location: 'Boathouse Launch Dock',
    category: 'Competition',
    description:
      'Tandem kayak relay across the North Cove to retrieve weighted multiplier buoys and return to the harbor bell.',
    pointsAvailable: 200,
    dressCode: 'Quick-Dry Sportswear + Life Vest (Provided)',
    coordinator: 'Water Safety & Marine Crew',
  },
  {
    id: 'act-204',
    day: 'Day 2',
    dateLabel: 'Saturday, Dec 05',
    startTime: '04:00 PM',
    endTime: '06:30 PM',
    title: 'Open Leisure Block: Thermal Sauna, Zipline & Trail Lounge',
    location: 'Resort Spa & Canopy Ridge',
    category: 'Leisure',
    description:
      'Unstructured downtime to recharge in the cedar sauna, ride the dual alpine zipline, or relax at the acoustic coffee lounge.',
    dressCode: 'Resort Casual / Spa Wear',
    coordinator: 'Resort Concierge',
  },
  {
    id: 'act-205',
    day: 'Day 2',
    dateLabel: 'Saturday, Dec 05',
    startTime: '07:30 PM',
    endTime: '11:30 PM',
    title: 'VYBE 2026 Championship Gala Dinner, Awards & Live DJ',
    location: 'North Ridge Grand Glass Pavilion',
    category: 'Keynote',
    description:
      'Annual reflection toast, recognition of standout contributors, live neon concert, and starlight bonfire social.',
    dressCode: 'Smart Casual / Cosmic Neon',
    coordinator: 'Executive & Culture Committee',
  },

  // DAY 3
  {
    id: 'act-301',
    day: 'Day 3',
    dateLabel: 'Sunday, Dec 06',
    startTime: '08:30 AM',
    endTime: '10:00 AM',
    title: 'Lazy Sunday Lakefront Brunch',
    location: 'Timber Hearth Dining Hall',
    category: 'Dining',
    description:
      'Relaxed morning brunch with artisan bakery stations, fresh smoothies, and specialty coffee bar.',
    dressCode: 'Casual',
    coordinator: 'Hospitality Team',
  },
  {
    id: 'act-302',
    day: 'Day 3',
    dateLabel: 'Sunday, Dec 06',
    startTime: '10:15 AM',
    endTime: '11:45 AM',
    title: 'Grand Finale: Championship Tug-of-War & VYBE Cup Crowning',
    location: 'Highland Turf Arena',
    category: 'Competition',
    description:
      'Double-multiplier 6-team bracket clash followed by the official VYBE 2026 Trophy presentation and all-company photo.',
    pointsAvailable: 250,
    dressCode: 'Team Jersey',
    coordinator: 'All Captains & Marshals',
  },
  {
    id: 'act-303',
    day: 'Day 3',
    dateLabel: 'Sunday, Dec 06',
    startTime: '12:30 PM',
    endTime: '01:30 PM',
    title: 'Cabin Check-Out & Return Charter Coach Departure',
    location: 'Coach Terminal & Logistics Hub',
    category: 'Logistics',
    description:
      'Drop room keycards at the express bowl, verify luggage loading at your bus bay, and depart for HQ.',
    dressCode: 'Travel Comfort',
    coordinator: 'Logistics Desk · Samira K.',
  },
];

export const INITIAL_SCORE_RECORDS: ScoreRecord[] = [
  {
    id: 'scr-1',
    teamId: 'team-01',
    activityName: 'Pre-VYBE Trivia Night',
    day: 'Day 1',
    points: 150,
    note: '1st Place — Undefeated across all 4 trivia rounds',
    timestamp: '2d ago',
    awardedBy: 'Quizmaster Alex',
  },
  {
    id: 'scr-2',
    teamId: 'team-01',
    activityName: 'Meme Battles: Work Mode Edition',
    day: 'Day 1',
    points: 110,
    note: 'Highest employee reaction count across Tezo',
    timestamp: '3d ago',
    awardedBy: 'All-Hands Vote',
  },
  {
    id: 'scr-3',
    teamId: 'team-02',
    activityName: 'Desk Décor: VYBE Edition',
    day: 'Day 1',
    points: 100,
    note: 'High-voltage neon bay transformation',
    timestamp: '3d ago',
    awardedBy: 'Culture Jury',
  },
  {
    id: 'scr-4',
    teamId: 'team-02',
    activityName: 'Floor Logo Hunt',
    day: 'Day 1',
    points: 155,
    note: 'Fastest floor sweep time under 14 minutes',
    timestamp: '4d ago',
    awardedBy: 'Game Master Jordan',
  },
  {
    id: 'scr-5',
    teamId: 'team-03',
    activityName: 'Meme Battles: Work Mode Edition',
    day: 'Day 1',
    points: 145,
    note: 'Viral Work Mode OFF / VYBE Mode ON reel',
    timestamp: '4d ago',
    awardedBy: 'All-Hands Vote',
  },
  {
    id: 'scr-6',
    teamId: 'team-03',
    activityName: 'Pre-VYBE Trivia Night',
    day: 'Day 1',
    points: 95,
    note: 'Music & company lore lightning round surge',
    timestamp: '5d ago',
    awardedBy: 'Quizmaster Alex',
  },
  {
    id: 'scr-7',
    teamId: 'team-04',
    activityName: 'Floor Logo Hunt',
    day: 'Day 1',
    points: 130,
    note: 'Hidden VYBE emblems decoded across Floors 1–5',
    timestamp: '5d ago',
    awardedBy: 'Game Master Jordan',
  },
  {
    id: 'scr-8',
    teamId: 'team-04',
    activityName: 'Pre-VYBE Trivia Night',
    day: 'Day 1',
    points: 95,
    note: 'Perfect score in Round 3 technical trivia',
    timestamp: '6d ago',
    awardedBy: 'Quizmaster Alex',
  },
  {
    id: 'scr-9',
    teamId: 'team-05',
    activityName: 'Desk Décor: VYBE Edition',
    day: 'Day 1',
    points: 120,
    note: 'Ocean vortex lounge setup & LED wave wall',
    timestamp: '6d ago',
    awardedBy: 'Culture Jury',
  },
  {
    id: 'scr-10',
    teamId: 'team-05',
    activityName: 'Floor Logo Hunt',
    day: 'Day 1',
    points: 90,
    note: 'Completed all bonus cipher clues',
    timestamp: '7d ago',
    awardedBy: 'Game Master Jordan',
  },
  {
    id: 'scr-11',
    teamId: 'team-06',
    activityName: 'Pre-VYBE Trivia Night',
    day: 'Day 1',
    points: 115,
    note: 'Fastest buzzer average in cipher round',
    timestamp: '7d ago',
    awardedBy: 'Quizmaster Alex',
  },
  {
    id: 'scr-12',
    teamId: 'team-06',
    activityName: 'Meme Battles: Work Mode Edition',
    day: 'Day 1',
    points: 80,
    note: 'Fan-favorite Friday deployment meme',
    timestamp: '8d ago',
    awardedBy: 'All-Hands Vote',
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'vybe-2026-official-theme-key-art',
    caption: '',
    type: 'photo',
    day: 'Day 1',
    teamId: 'all',
    uploadedBy: 'Jajan James',
    department: 'Design',
    timestamp: 'Just now',
    likes: 88,
    aspectRatio: '4:3',
    wireframeSpec: 'Photo',
    imageSrc: '/assets/aistudio/final_1x_adb824ac.png',
  },
  {
    id: 'gal-2',
    title: 'vybe-2026-turf-relay-celebration',
    caption: '',
    type: 'photo',
    day: 'Day 1',
    teamId: 'team-01',
    uploadedBy: 'Sudheer Yedunuri',
    department: 'Engineering',
    timestamp: '2h ago',
    likes: 42,
    aspectRatio: '4:3',
    wireframeSpec: 'Photo',
    imageSrc: '/src/assets/images/outing_turf_relay_1795677825017.jpg',
  },
  {
    id: 'gal-3',
    title: 'vybe-2026-alpine-kayak-regatta',
    caption: '',
    type: 'photo',
    day: 'Day 2',
    teamId: 'team-02',
    uploadedBy: 'Santhosh Samudrala',
    department: 'Quality',
    timestamp: '1h ago',
    likes: 54,
    aspectRatio: '4:3',
    wireframeSpec: 'Photo',
    imageSrc: '/src/assets/images/outing_kayak_regatta_1795677821768.jpg',
  },
  {
    id: 'gal-4',
    title: 'vybe-2026-starlight-bonfire-gala',
    caption: '',
    type: 'photo',
    day: 'Day 2',
    teamId: 'team-03',
    uploadedBy: 'Hasnu Zama',
    department: 'Platform',
    timestamp: '45m ago',
    likes: 49,
    aspectRatio: '4:3',
    wireframeSpec: 'Photo',
    imageSrc: '/src/assets/images/outing_bonfire_gala_1795677825011.jpg',
  },
  {
    id: 'gal-5',
    title: 'vybe-2026-alpenfels-sunset-pavilion',
    caption: '',
    type: 'photo',
    day: 'Day 1',
    teamId: 'team-04',
    uploadedBy: 'Srinivas Anumala',
    department: 'Delivery',
    timestamp: '35m ago',
    likes: 38,
    aspectRatio: '4:3',
    wireframeSpec: 'Photo',
    imageSrc: '/src/assets/images/resort_sunset_pavilion_1795677820424.jpg',
  },
];

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Meet the 6 Official Teams for VYBE 2026!',
    message:
      'All 6 power-packed squads (Kiraak Crew, Tezo Mafia, Dune Palyam, Tezo Samrat, Goonies Gone Wild, and Thaggedhe Le) and their Captains have been locked in! Head over to the Teams tab to view your Captain, squad members, and profile photos.',
    category: 'Urgent',
    timestamp: 'Today · 09:00 AM',
    author: 'Organizing Committee',
    authorRole: 'Tezo Culture Team',
    isPinned: true,
    isRead: false,
    relatedModule: 'teams',
  },
  {
    id: 'ann-2',
    title: 'Coach Boarding Gates A–D Open at 07:30 AM Sharp',
    message:
      'Please arrive at HQ North Plaza at least 15 minutes prior to departure. Your luggage tag color matches your assigned squad (Kiraak Crew through Thaggedhe Le) and cabin zone for direct room delivery.',
    category: 'Logistics',
    timestamp: 'Today · 07:00 AM',
    author: 'Samira K.',
    authorRole: 'Outing Logistics Lead',
    isPinned: true,
    isRead: false,
    relatedModule: 'destination',
  },
  {
    id: 'ann-3',
    title: 'Day 2 Kayak Regatta Moved 15 Minutes Earlier for Optimal Wind',
    message:
      'To take advantage of calm lake conditions on North Cove, Captain check-in at the Boathouse Dock will begin at 01:15 PM instead of 01:30 PM. Life vests and dry bags are provided for all paddlers.',
    category: 'Schedule',
    timestamp: 'Today · 09:45 AM',
    author: 'Jordan T.',
    authorRole: 'Arena Director',
    isPinned: false,
    isRead: false,
    relatedModule: 'schedule',
  },
  {
    id: 'ann-4',
    title: 'Pre-Outing Points Race Heating Up Across All 6 Teams',
    message:
      'Following Pre-VYBE Trivia Night, Meme Battles, Desk Décor, and Floor Logo Hunt, Kiraak Crew (260 pts), Tezo Mafia (255 pts), and Dune Palyam (240 pts) hold the top 3 podium spots entering the resort!',
    category: 'General',
    timestamp: 'Yesterday · 05:35 PM',
    author: 'Marcus R.',
    authorRole: 'Head Referee',
    isPinned: false,
    isRead: true,
    relatedModule: 'leaderboard',
  },
];
