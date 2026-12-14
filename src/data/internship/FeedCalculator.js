import feedBgImage from '@/assets/feed_bg.png';

export const feedCalculatorData = {
  id: 'smart-feed',
  title: 'Smart Feed Formulation Calculator',
  subtitle:
    'The Smart Feed Formulation Calculator app generates nutritious, cost-effective feed formulas from local ingredients based on animal growth stage, while tracking costs to reduce expensive imports.',
  heroBgImage: feedBgImage,
  category: 'Agriculture Technology',
  badge: 'Year 4 Internship',
  status: 'Active Deployment',
  image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
  heroStats: [
    { label: 'Cost Savings', value: '25% - 35%' },
    { label: 'Import Reliance', value: '-40%' },
    { label: 'Calculation Time', value: '< 2 Seconds' },
    { label: 'Target Livestock', value: 'Poultry, Swine, Fish' },
  ],
  dualProductSection: {
    title: 'Smart Feed Formulation Calculator',
    description:
      'Combining an offline mobile optimization solver and a centralized web analytics dashboard for real-time cost and nutrition tracking.',
    mobileImage: '/images/feed-calculator/calculator-mobile.png',
    webImage: '/images/feed-calculator/dashboard.png',
  },

  overview:
    'The Smart Feed Formulation Calculator (SFFC) is a full-stack, cross-platform agricultural platform engineered to automate stage-specific livestock feed formulation and cost-savings analysis using locally sourced ingredients. Built on a decoupled architecture, the system pairs a Flutter (Dart) mobile client for iOS and Android with a Vue.js administrative web portal, both communicating via RESTful HTTP APIs with a modular NestJS (TypeScript) backend backed by PostgreSQL. The backend implements a Controller-Service-Model pattern with role-based access control (RBAC) and token-based authentication to isolate administrative CRUD operations—covering livestock profiles, growth stages, 40+ local ingredients, and a reactive Formula Builder—from farmer-facing mobile workflows. On the client side, the Flutter application leverages provider-based state management, English-Khmer localization (l10n), and automated calculation logic to synchronize global nutritional standards while supporting user-specific local market price overrides and real-time savings tracking against commercial feed benchmarks.',

  problemStatement: {
    title: 'The Feed Cost Challenge',
    description:
      'Feed takes up to 70% of farm costs, with high import prices and mixing guesswork.',
    points: [
      'Expensive imported feed',
      'Unbalanced manual mixing',
      'Unplanned market price swings',
    ],
  },

  solution: {
    title: 'Our Smart Solution',
    description:
      'An offline app for blending balanced, low-cost feeds from local ingredients.',
    points: [
      'Least-cost formulas by growth stage',
      'Local ingredient & nutrient database',
      'Instant batch recipes & cost tracking',
    ],
  },

  featuresSubtitle: 'Streamline feed formulation, minimize input costs, and optimize livestock nutrition.',

  features: [
    {
      id: 'precision-calculator',
      category: 'Nutritional Science',
      title: 'Precision Nutrient Calculator',
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80',
      description:
        'Calculates exact protein, energy, amino acid, and calcium levels tailored to each animal species and growth stage.',
    },
    {
      id: 'local-database',
      category: 'Raw Commodities',
      title: 'Local Ingredient Database',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=600&q=80',
      description:
        'Pre-loaded with nutrition values and local prices for Cambodian crops like corn, rice bran, cassava, and fish powder.',
    },
    {
      id: 'least-cost',
      category: 'Smart Algorithm',
      title: 'Least-Cost Optimization',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      description:
        'Solves linear optimization equations instantly to find the lowest-cost feed mix meeting 100% of daily nutrition.',
    },
    {
      id: 'offline-khmer',
      category: 'Mobile Technology',
      title: 'Offline-First & Khmer Support',
      image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=600&q=80',
      description:
        'Works offline in rural areas with zero internet and features an intuitive Khmer UI with icon-guided navigation.',
    },
    {
      id: 'batch-recipes',
      category: 'Farm Operations',
      title: 'Batch Mixing Recipes',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      description:
        'Generates step-by-step mixing instructions for custom batch sizes (50kg, 100kg, 500kg) for easy farm prep.',
    },
    {
      id: 'growth-analytics',
      category: 'Farm Profitability',
      title: 'Economic & Growth Analytics',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      description:
        'Tracks feed conversion ratio (FCR) and cost-per-kilogram of meat produced to maximize net farm profits.',
    },
  ],

  webAppSection: {
    kicker: 'Web Application',
    title: 'Intuitive. Accurate. Field-Ready.',
    subtitle:
      'A centralized admin web app for organizing livestock and ingredient data, running least-cost feed formulas, and syncing updates to farmers on mobile.',
    cards: [
      {
        id: 'dashboard',
        category: 'Analytics & Overview',
        title: 'Dashboard',
        description:
          'Shows live counts of animals, feed formulas, ingredients, and active users in one clean dashboard so admins can track system activity at a glance.',
        image: '/images/feed-calculator/dashboard.png',
      },
      {
        id: 'animals',
        category: 'Livestock Profiles',
        title: 'Animals',
        description:
          'Add, edit, and organize supported livestock species—like chickens, pigs, and cattle—keeping each animal profile structured in the database.',
        image: '/images/feed-calculator/animals.png',
      },
      {
        id: 'growth-stages',
        category: 'Nutritional Phasing',
        title: "Animals' Growth Stages",
        description:
          'Set up each growth stage for an animal with its daily nutrient targets and weight goals, so every formula matches what the animal needs.',
        image: '/images/feed-calculator/growth-stage.png',
      },
      {
        id: 'ingredients-list',
        category: 'Commodity Index',
        title: 'Ingredients List',
        description:
          'Store local raw ingredients such as corn, rice bran, and cassava with their nutrition values and current market prices for quick querying.',
        image: '/images/feed-calculator/ingredients.png',
      },
      {
        id: 'feed-formulas',
        category: 'Formulation Engine',
        title: 'Feed Formulas',
        description:
          'Use linear optimization calculations to find the lowest-cost feed mix that still meets all daily nutrition requirements.',
        image: '/images/feed-calculator/feed-formulas.png',
      },
      {
        id: 'image-storage',
        category: 'Media & Storage',
        title: 'Image Storage',
        description:
          'Upload and manage photos and icons for ingredients and animals, synced cleanly so farmers can recognize items easily on mobile.',
        image: '/images/feed-calculator/image-storage.png',
      },
      {
        id: 'commercial-feed',
        category: 'Price Benchmark',
        title: 'Commercial Feed',
        description:
          'Keep reference prices for store-bought feeds so farmers can see side-by-side how much money they save by mixing their own.',
        image: '/images/feed-calculator/commercial-feed.png',
      },
      {
        id: 'manage-users',
        category: 'User Administration',
        title: 'Manage Users',
        description:
          'Manage farmer accounts, user roles, and access permissions so the right people can view, update, and sync data securely.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      },
    ],
  },

  mobileAppSection: {
    kicker: 'Mobile Application',
    title: 'Farm in Your Pocket. Offline & On-the-Go.',
    subtitle:
      'Built for real farm conditions—works offline with local data storage, supports Khmer and English, and guides farmers step by step.',
    cards: [
      {
        id: 'field-solver',
        category: 'Precision Solver',
        icon: 'calc',
        label: 'Calculator',
        title: 'Instant Offline Feed Solver',
        description:
          'Calculates the lowest-cost feed mix directly on the phone using local data storage, so farmers get instant results in the barn without internet.',
        image: '/images/feed-calculator/calculator-mobile.png',
      },
      {
        id: 'khmer-ui',
        category: 'Local Commodities',
        icon: 'ingredients',
        label: 'Ingredients',
        title: 'Local Ingredients & Nutrition Database',
        description:
          'Browse local ingredients with clear photos, simple categories, and saved nutrient values designed for quick selection in the field.',
        image: '/images/feed-calculator/ingredients-mobile.png',
      },
      {
        id: 'batch-scale',
        category: 'Cost Optimization',
        icon: 'savings',
        label: 'Savings',
        title: 'Real-Time Cost Savings & Tracking',
        description:
          'Track monthly feed spending, compare custom batch costs against commercial feed prices, and view real savings over time.',
        image: '/images/feed-calculator/savings-mobile.png',
      },
      {
        id: 'cost-tracker',
        category: 'User Preferences',
        icon: 'settings',
        label: 'Settings',
        title: 'Profile, Library & Preferences',
        description:
          'Save custom feed formulas locally, switch between Khmer and English, choose preferred currency units, and manage account settings.',
        image: '/images/feed-calculator/settings-mobile.png',
      },
    ],
  },

  workflowDescription:
    'A streamlined 4-step optimization process converting local commodity pricing into nutritionally complete, cost-effective feed recipes.',

  architecture: [
    {
      step: '01',
      title: 'Web App for Admin',
      desc: 'Centralized portal for administrators to maintain ingredient databases, update commodity prices, and monitor system analytics.',
      icon: 'dashboard',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
    },
    {
      step: '02',
      title: 'Mobile App for Users',
      desc: 'An offline-first, Khmer-localized app empowering farmers to calculate least-cost feed formulations directly in the field.',
      icon: 'smartphone',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>`,
    },
    {
      step: '03',
      title: 'Accurate Feed Formulas',
      desc: 'Powered by a linear solver precisely meeting 100% of protein, energy, and amino acid targets for each growth stage.',
      icon: 'calculator',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`,
    },
    {
      step: '04',
      title: 'Explore Savings',
      desc: 'Instantly compare custom feed costs against commercial products, enabling smallholders to achieve 25% to 35% net savings.',
      icon: 'trending-up',
      svg: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    },
  ],

  targetBeneficiaries: {
    kicker: 'Target Beneficiaries',
    title: 'Engineered for Practical Field Impact',
    subtitle:
      'Tailored formulation and cost optimization tools serving key livestock producers and field teams across Cambodia.',
    cards: [
      {
        id: 'poultry',
        highlight: 'Poultry producers.',
        description: 'Formulate balanced broiler and layer rations using affordable local grains.',
        image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'swine',
        highlight: 'Swine & pig farms.',
        description: 'Substitute imported concentrates with local broken rice and cassava meal.',
        image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'cooperatives',
        highlight: 'Agricultural co-ops.',
        description: 'Standardize bulk feed compounding and pass 25%–35% savings to members.',
        image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 'extension',
        highlight: 'Extension officers & NGOs.',
        description: 'Deploy offline tools and Khmer guides to train rural communities.',
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  relatedProjects: [],
};

feedCalculatorData.webApplication = feedCalculatorData.webAppSection;
feedCalculatorData.mobileApplication = feedCalculatorData.mobileAppSection;
feedCalculatorData.beneficiaries = feedCalculatorData.targetBeneficiaries;
