import { MenuItem, BlogPost, GalleryItem, JobListing, FAQItem, EventPackage, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Aurelius Golden Truffle Croquette',
    description: 'Crisp croquettes filled with rich Yukon Gold potato cream, 24-month aged Parmigiano Reggiano, and shavings of black winter truffle, served with edible gold leaf.',
    category: 'starters',
    price: 28,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800',
    isChefSpecial: true,
    isGlutenFree: false,
    rating: 4.9
  },
  {
    id: 's2',
    name: 'Saffron Poached Scallops',
    description: 'Jumbo diver scallops pan-seared and bathed in an infused saffron-champagne reduction, paired with heirloom sea beans and finger lime caviar.',
    category: 'starters',
    price: 34,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=800',
    isVegan: false,
    isGlutenFree: true,
    rating: 4.8
  },
  {
    id: 's3',
    name: 'Compressed Heirloom Melon',
    description: 'Vine-ripened heirloom melons compressed in basil elixir, served with creamy vegan burrata, raw pine nuts, and a light citrus flower drizzle.',
    category: 'starters',
    price: 22,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    isVegan: true,
    isGlutenFree: true
  },
  {
    id: 's4',
    name: 'Cured Amberjack Tartare',
    description: 'Line-caught Japanese amberjack delicately minced with shallots, dynamic chives, white soy glaze, and fresh yuzu juice, resting on a bed of chilled avocado.',
    category: 'starters',
    price: 31,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    isGlutenFree: true
  },
  {
    id: 'pak-s1',
    name: 'Lahore Spice-Dusted Potato Batons (Masala Fries)',
    description: 'Double-cooked crispy golden potato batons tossed in a fiery, hand-ground Lahore spice rub, accompanied by a velvety, garlic-infused whipped cream dipping sauce.',
    category: 'starters',
    price: 16,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800',
    isVegan: true,
    isGlutenFree: true,
    rating: 4.8
  },
  {
    id: 'pak-s2',
    name: 'Samosa Chaat Deconstruction',
    description: 'Crisp hand-folded potato-and-pea pastry pillow gently crushed over warm spiced chickpea ragout, laced with wild tamarind glaze, chilled mint-infused organic yogurt, and red radish greens.',
    category: 'starters',
    price: 19,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=800',
    isVegan: false,
    isGlutenFree: false,
    rating: 4.9
  },
  {
    id: 'pak-s3',
    name: 'Karachi Flame-Grilled Seekh Kabab Roll',
    description: 'Clay-oven smoke-infused minced beef seekh kabab, flame-grilled and wrapped in a flaky, hand-stretched ghee paratha, with slivered crimson onions and organic mint-cilantro coulis.',
    category: 'starters',
    price: 24,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=800',
    isVegan: false,
    isGlutenFree: false,
    rating: 5.0
  },

  // MAINS
  {
    id: 'm1',
    name: 'A4 Miyazaki Wagyu in Barolo Reduction',
    description: 'Exquisite Japanese strip loin, perfectly seared on volcanic rock, glazed with a reduction of Barolo wine, served over parsnip velvet and charred maitake.',
    category: 'mains',
    price: 110,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200',
    isChefSpecial: true,
    isGlutenFree: true,
    rating: 5.0
  },
  {
    id: 'm2',
    name: 'Saffron Pearl Poached Halibut',
    description: 'Wild Alaskan halibut gently poached in lemongrass-fennel butter, served alongside saffron-infused Israeli couscous, crisp asparagus, and citrus foam.',
    category: 'mains',
    price: 52,
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800',
    isGlutenFree: false,
    rating: 4.7
  },
  {
    id: 'm3',
    name: 'Truffle-Infused Wild Mushroom Tagliolini',
    description: 'Handcrafted egg tagliolini pasta coated in emulsified forest mushroom butter, topped with chanterelles, porcini, and fresh shaved summer truffles.',
    category: 'mains',
    price: 46,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=800',
    isVegan: false,
    isGlutenFree: false,
    rating: 4.9
  },
  {
    id: 'm4',
    name: 'Charcoal Smoked Artichoke Hearth',
    description: 'Stuffed hearth-roasted artichoke bottoms filled with rich pistachio purée, slow-roasted heritage tomatoes, and a savory herb-infused vegan jus.',
    category: 'mains',
    price: 38,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    isVegan: true,
    isGlutenFree: true
  },
  {
    id: 'pak-m1',
    name: 'The Lahore Street Bun Kabab (Anday Wala Burger)',
    description: 'Shallow-fried spiced organic chickpea and lentil shami patty, layered with a fluffy pan-whipped egg blanket, tangy plum-and-mint chutney, and crisp slivered cucumbers, served on a butter-toasted brioche bun.',
    category: 'mains',
    price: 29,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isChefSpecial: true,
    rating: 4.9
  },
  {
    id: 'pak-m2',
    name: 'Peshawar Chapli Kabab Brioche',
    description: 'Hand-formed Angus beef patty infused with dry pomegranate seeds, coarsely crushed coriander, green chilies, and soft tomato rings, pan-crusted in heritage marrow-fat and served in a toasted artisan bun.',
    category: 'mains',
    price: 34,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
    isChefSpecial: true,
    rating: 5.0
  },
  {
    id: 'pak-m3',
    name: 'Charcoal Tandoori Tikka Burger',
    description: 'Boneless chicken thigh marinated for 24 hours in yogurt and high-heat tandoori spices, char-grilled over white oak coal, layered with fresh cilantro chutney and sliced cucumbers.',
    category: 'mains',
    price: 31,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=800',
    rating: 4.8
  },
  {
    id: 'pak-m4',
    name: 'The Indus Valley Club Tower (Pakistani Club Sandwich)',
    description: 'Three-tiered premium sandwich featuring tender roasted tandoori chicken breast layers, a fluffy green-chili fried egg omelette, sharp herb-mayo spread, and garden fresh vegetables pressed in toasted house milk bread.',
    category: 'mains',
    price: 28,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
    rating: 4.7
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Valrhona Chocolate Aurelius Orb',
    description: 'A delicate sphere of dark chocolate. Tableside, a hot sea-salt caramel sauce is poured over, melting the orb to reveal Madagascan vanilla gelato and gold crumbs.',
    category: 'desserts',
    price: 24,
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=800',
    isChefSpecial: true,
    rating: 4.9
  },
  {
    id: 'd2',
    name: 'Deconstructed Champagne Pear Tart',
    description: 'Poached Bosc pears in champagne syrup, arranged beautifully on crisp puff pastry flakes, served with lavender-scented whipped cream and toasted almonds.',
    category: 'desserts',
    price: 19,
    image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&q=80&w=800',
    isGlutenFree: false
  },
  {
    id: 'd3',
    name: 'Pistachio Cremeux with Raspberry Dew',
    description: 'Silky smooth Sicilian pistachio mousse molded elegantly, accompanied by sour raspberry sorbet gel, fresh berries, and a dusting of green matcha soil.',
    category: 'desserts',
    price: 21,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
    isVegan: true,
    isGlutenFree: true
  },

  // DRINKS
  {
    id: 'dr1',
    name: 'The Golden Aurelius Nectar',
    description: 'A luxurious cocktail featuring 18-year Single Malt Scotch, infused saffron nectar, rare aromatic bitters, and a rim touched with smoked gold sea salt.',
    category: 'drinks',
    price: 32,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    isChefSpecial: true,
    rating: 5.0
  },
  {
    id: 'dr2',
    name: 'Aged Cabernet Sauvignon - Private Reserve 2012',
    description: 'Full-bodied private vintage from the rolling hills of Tuscany, boasting notes of dark plums, tobacco leaf, toasted oak, and velvet tannins.',
    category: 'drinks',
    price: 28,
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dr3',
    name: 'Jasmine Pearl Cold Elixir',
    description: 'Premium dragonwell green tea steeped for 12 hours with blooming jasmine flowers, light agave, botanical cucumber distillate, and sparkling artesian water.',
    category: 'drinks',
    price: 16,
    image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=800',
    isVegan: true,
    isGlutenFree: true
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'art-of-plating-fine-dining',
    title: 'The Art of Plating: Where Cuisine Transcends into Fine Art',
    excerpt: 'Plating is not merely assembling ingredients on a dish; it is a canvas of visual and culinary storytelling that forms the initial impression.',
    content: `For any master chef, a white plate represents the ultimate canvas. Visual appeal isn't just a courtesy; it actively shapes the psychology of flavor. At Aurelius, our philosophy relies on asymmetric balance, micro-interaction, and the intentional use of negative space.

In high-end gastronomy, every drop of sauce, every micro-herb, and every slice of Wagyu beef is placed with mathematical precision. We explore how color, height, and texture interplay to create a breathtaking narrative. For example, our signature "Aurelius Orb" uses a perfect sphere that melts in dynamic symmetry when hot sea-salt caramel is introduced tableside.

### Visual Architecture
We follow a 3-dimensional architecture on the plate. Height is established through crisp components like puffed starch chips or compressed columns. Fluidity is introduced via custom herb-infused oil droplets and elegant swipes of purées. 

### Flavor and Form
Beauty is never sacrificed for taste. If an element does not elevate the flavor of the dish, it is immediately discarded. Luxury fine-dining is the absolute harmony of sensory delight.`,
    date: 'June 18, 2026',
    readTime: '5 min read',
    author: 'Chef Aurelius Mercer',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800',
    category: 'Culinary Philosophy'
  },
  {
    slug: 'sourcing-rare-ingredients',
    title: 'Sourcing the Impossible: The Hunt for Rare Ingredients',
    excerpt: 'Step behind the velvet curtain and follow our sommeliers and culinary foragers to the volcanic soils of Sicily and the dense forests of Alba.',
    content: `Great culinary creations begin long before the flame touches the pan. It begins in the wet, rich soils of Alba, Italy, where truffle hunters guide trained hounds under the shade of ancient oak trees. It begins in the terraced slopes of Mt. Etna, where unique microclimates cultivate grapes that yield incredible private vintage wines.

At Aurelius, our sourcing team is dedicated to ethical, sustainable, yet uncompromisingly rare produce. We travel globally to forge relationships with multi-generational farmers who prioritize land stewardship over industrial scale.

### The Truffle Journey
A truffle begins losing its delicate volatile aromas the moment it is unearthed. Our Alba white truffles are packed in moisture-regulated temperature chambers and flown directly to our kitchen within 24 hours of discovery, preserving their earthy, magnificent scent for our signature Golden Truffle Tagliolini.

### Volcanic Saffron
The saffron we harvest comes from the high altitudes of Herat and the volcanic slopes of Sicily. Each red thread is hand-picked at dawn before the sun dries out the essential oils. This provides our Poached Scallops with an ethereal golden hue and a complex earthy flavor profile that cannot be replicated.`,
    date: 'May 28, 2026',
    readTime: '7 min read',
    author: 'Sommelier Marcus Vance',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    category: 'Behind the Scenes'
  },
  {
    slug: 'evolution-of-beverage-pairings',
    title: 'The Evolution of Beverage Pairings: Beyond Conventional Wine',
    excerpt: 'The classical rules of wine pairing are expanding. Learn how botanical elixirs, fermented teas, and aged spirits elevate the gourmet dining journey.',
    content: `While a historic Bordeaux or vintage Champagne remains a gold standard, modern luxury diners seek multi-sensory innovation. Our pairing program has evolved into a bespoke sensory playground, offering meticulously researched non-alcoholic botanical elixirs alongside traditional cellar selections.

### Designing a Botanical Elixir
To pair with a rich dish like our A4 Miyazaki Wagyu, we require acidity and deep wood-tannin profiles. Instead of relying purely on red wines, our mixology laboratory produces cold-pressed organic damson plum elixirs infused with charred oak chips, gentian root, and wild blackberries.

### The Temperature Contrast
In upscale dining, the temperature of the beverage plays a huge role in fat emulsification on the palate. Serving a warm, floral-infused jasmine pearl tea alongside a delicate fish like the Poached Halibut helps unfold the fat layers of the white meat, creating a creamier finish than any chilled white wine ever could.`,
    date: 'May 12, 2026',
    readTime: '6 min read',
    author: 'Mixologist Clara Fontaine',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800',
    category: 'Sip & Savor'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    category: 'cuisine',
    title: 'Precision-Cut Miyazaki Wagyu Steaks',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g2',
    category: 'interior',
    title: 'The Main Chandelier Dining Salon',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g3',
    category: 'wine',
    title: 'Our Temperature-Controlled Private Wine Cellar',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g4',
    category: 'interior',
    title: 'The Intimate Chef Table Experience Counter',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g5',
    category: 'cuisine',
    title: 'Gourmet Chocolate Melt Sensation',
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g6',
    category: 'behind-the-scenes',
    title: 'Chef Mercer Refining tableside garnish',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800'
  }
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'job1',
    title: 'Chef de Partie (Hot Kitchen)',
    department: 'Kitchen',
    type: 'Full-time',
    salary: '$65,000 - $78,000 / year',
    location: 'Beverly Hills Suite, CA',
    description: 'We are seeking an incredibly passionate Chef de Partie to oversee our hot appetizers and volcanic-stone searing stations. You will collaborate directly with Executive Chef Mercer to run a precise, military-clean service lines.',
    requirements: [
      'Minimum 3 years of experience in a Michelin-starred or high-volume luxury kitchen.',
      'Impeccable mastery of protein temperatures and classical French reductions.',
      'Strong organizational skills with a calm demeanor under fast-paced service pressures.'
    ]
  },
  {
    id: 'job2',
    title: 'Head Sommelier / Cellar Master',
    department: 'Sommelier',
    type: 'Full-time',
    salary: '$80,000 - $95,000 / year + commissions',
    location: 'Beverly Hills Suite, CA',
    description: 'Manage our prized cellar of 12,000 bottles. You will lead the curation of wine pairings for our seasonal degustation menus and host elite private client tastings.',
    requirements: [
      'Certified Sommelier with Court of Master Sommeliers (CMS) or WSET Level 4.',
      'Exceptional customer relations skills with a deep database of regional wine producers.',
      'Proficiency in managing high-value inventory systems and global logistics.'
    ]
  },
  {
    id: 'job3',
    title: 'Fine Dining Captain / Server',
    department: 'Front of House',
    type: 'Full-time',
    salary: '$28 - $35 / hour + premium gratuities',
    location: 'Beverly Hills Suite, CA',
    description: 'Act as the central curator of our guest experience. Captains manage a station of 4 tables, guiding guests through historical menus, tableside presentations, and tailored recommendations.',
    requirements: [
      'Prior experience in upscale, high-ticket, or fine-dining institutions.',
      'Fluent knowledge of world gastronomy, culinary terms, and luxury etiquette.',
      'Stellar verbal expression, clean personal presentation, and multi-tasking mastery.'
    ]
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'f1',
    question: 'What is your cancellation and booking modification policy?',
    answer: 'We secure reservations with a credit card authorization. Cancellations or changes to party size must be made at least 48 hours prior to your scheduled booking. Late cancellations or no-shows are subject to a fee of $150 per guest.',
    category: 'Reservations'
  },
  {
    id: 'f2',
    question: 'How do you accommodate severe allergies or dietary preferences?',
    answer: 'Our culinary team regularly curates dedicated Vegan (V) and Gluten-Free (GF) menus. Please declare all severe medical allergies during the booking process or contact our Guest Relations desk 24 hours prior to dining, allowing Executive Chef Mercer to customize your dishes flawlessly.',
    category: 'Cuisine & Dietary'
  },
  {
    id: 'f3',
    question: 'Can I reserve Aurelius for corporate galas or wedding receptions?',
    answer: 'Absolutely. We offer complete buyout packages of the Main Dining Salon, Private Garden Terrace, or the Sommelier’s Vault for events up to 150 guests. Please submit an inquiry via our Private Dining page, and our bespoke events planner will coordinate with you.',
    category: 'Private Dining'
  },
  {
    id: 'f4',
    question: 'Is there an enforced dress code at Aurelius Food?',
    answer: 'To complement our elegant and upscale ambiance, we require a "Smart Elegant" dress code. Collared shirts, sports jackets, and elegant dresses are highly encouraged. We kindly request that athletic wear, casual sandals, t-shirts, and caps are avoided.',
    category: 'General'
  }
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'p1',
    name: 'The Sommelier’s Chamber',
    price: '$250',
    guests: '8 - 14 guests',
    description: 'An intimate journey inside our hand-carved stone cellar, surrounded by our vintage archives. Perfect for high-profile business deals or elite family milestones.',
    highlights: [
      '6-Course seasonal bespoke tasting menu',
      'Exclusive vintage pairings selected by our Head Sommelier',
      'Personal dedicated Captain and tableside preparation',
      'Custom embossed leather souvenir menus'
    ],
    isPopular: false
  },
  {
    id: 'p2',
    name: 'The Golden Dining Buyout',
    price: '$450',
    guests: '30 - 80 guests',
    description: 'Claim full lordship of the main dining room with its majestic crystal installations, ambient golden illumination, and central live-piano grand stage.',
    highlights: [
      'Full custom menu curation with Chef Mercer',
      'Champagne tower greeting upon guest arrival',
      'Custom flower arrangement & interior design themes',
      'Dedicated stage sound systems and valet parking'
    ],
    isPopular: true
  },
  {
    id: 'p3',
    name: 'Artisanal Terrace Gala',
    price: '$180',
    guests: '20 - 50 guests',
    description: 'Experience an open-air starlit dinner under our glass dome conservatory, surrounded by blooming jasmine walls and cozy charcoal-infused fireplaces.',
    highlights: [
      'Interactive live charcoal kitchen carving station',
      'Signature cocktail bar with private mixologist',
      'Assorted premium canapé towers to start',
      'Underground ambient sound curation'
    ],
    isPopular: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Elizabeth Montgomery',
    role: 'Gastronomy Critic, Elite Traveler',
    review: 'Aurelius is not a meal; it is a profound performance of flavor. The Miyazaki Wagyu literally dissolved on my tongue, and the tableside presentation of the chocolate orb was breathtakingly beautiful. A triumph of visual gastronomy.',
    rating: 5,
    date: 'June 3, 2026'
  },
  {
    id: 't2',
    name: 'Lord Harrison Vance',
    role: 'Private Wine Collector',
    review: 'The Sommelier Chamber experience surpassed any dining event I’ve hosted in London or Paris. The cellar’s 2012 private reserves were decanted to absolute perfection, matching the saffron scallops flawlessly. The smart elegant ambience is truly unmatched.',
    rating: 5,
    date: 'May 18, 2026'
  },
  {
    id: 't3',
    name: 'Sophia Chen',
    role: 'Senior Food & Design Editor',
    review: 'The meticulous balance of charcoal black slate and golden lighting sets an outstanding, eye-pleasing mood. The vegan burrata compressed melon was incredibly refreshing, illustrating how fine dining can elevate clean-eating with extreme prestige.',
    rating: 5,
    date: 'April 29, 2026'
  }
];

export const CHEFS = [
  {
    name: 'Aurelius Mercer',
    role: 'Executive Chef & Founder',
    bio: 'With over two decades spent in three-Michelin-starred kitchens in Paris and Tokyo, Chef Mercer combines classical culinary discipline with futuristic cooking techniques.',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Clara Fontaine',
    role: 'Master Pastry Chef',
    bio: 'Clara views sugar and chocolate as raw structural sculpture. Her award-winning desserts have been featured on global culinary magazine covers for their flawless visual layouts.',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Marcus Vance',
    role: 'Head Sommelier',
    bio: 'Marcus has spent fifteen years cataloging rare vineyards in Tuscany and the Napa Valley. His private reserve cellar at Aurelius features rare gems dating back decades.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  }
];
