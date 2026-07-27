// GAMING HUB MA Data Repository

const PRODUCTS_DATA = [
  // MICE
  {
    id: 'ghm-m01',
    name: 'Logitech G PRO X SUPERLIGHT 2 DEX - Black',
    brand: 'Logitech G',
    category: 'Mice',
    price: 1899,
    originalPrice: 2199,
    rating: 4.9,
    reviewsCount: 42,
    image: 'PIC PRODUITS/pro-x-superlight-2-dex-mouse-profile-left-angle-black-gallery-4-2-award.png',
    images: [
      'PIC PRODUITS/pro-x-superlight-2-dex-mouse-profile-left-angle-black-gallery-4-2-award.png',
      'PIC PRODUITS/g502-hero-mouse-profile-left-angle-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'The iconic asymmetrical ergonomic mouse shape used by top esports pros. LIGHTFORCE hybrid switches, HERO 2 sensor with 32,000 DPI, and 95 hours of battery life.',
    features: [
      'Ergonomic Asymmetrical Design for right-handed players',
      'HERO 2 Sensor up to 32,000 DPI',
      'LIGHTFORCE Optical-Mechanical Hybrid Switches',
      'Ultralight 60g design for ultra-fast gliding',
      '95 Hours Battery Life with USB-C Charging'
    ],
    specs: {
      'Sensor': 'HERO 2',
      'Resolution': '100 – 32,000 DPI',
      'Max Speed': '> 500 IPS',
      'Weight': '60 g',
      'Polling Rate': 'up to 4000 Hz (0.25 ms)',
      'Connectivity': 'LIGHTSPEED Wireless / USB-C'
    }
  },
  {
    id: 'ghm-m02',
    name: 'Logitech G PRO X SUPERLIGHT 2 SE - Red Special Edition',
    brand: 'Logitech G',
    category: 'Mice',
    price: 1799,
    originalPrice: 1999,
    rating: 4.8,
    reviewsCount: 28,
    image: 'PIC PRODUITS/pro-x-superlight-2-se-red-profile-left-angle-gallery-4.png',
    images: [
      'PIC PRODUITS/pro-x-superlight-2-se-red-profile-left-angle-gallery-4.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Unapologetically bold. Redesigned for world-class esports performance with zero-additive PTFE feet and precision HERO 2 sensor in striking crimson red.',
    features: [
      'Striking Crimson Red Finish',
      '60g Ultra-Lightweight construction',
      'Zero-Additive PTFE Feet',
      'HERO 2 Sensor with sub-micron tracking'
    ],
    specs: {
      'Sensor': 'HERO 2',
      'Resolution': '32,000 DPI',
      'Weight': '60 g',
      'Color': 'Crimson Red',
      'Connectivity': 'LIGHTSPEED Wireless'
    }
  },
  {
    id: 'ghm-m03',
    name: 'Logitech G PRO X SUPERLIGHT 2 - Off-White Edition',
    brand: 'Logitech G',
    category: 'Mice',
    price: 1799,
    originalPrice: 1999,
    rating: 4.9,
    reviewsCount: 35,
    image: 'PIC PRODUITS/pro-x-superlight-2c-mouse-profile-left-angle-offwhite-gallery-4-2-award.png',
    images: [
      'PIC PRODUITS/pro-x-superlight-2c-mouse-profile-left-angle-offwhite-gallery-4-2-award.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: 'Clean, minimalist off-white aesthetic paired with championship-winning wireless tech. Designed in collaboration with world-class pro gamers.',
    features: [
      'Sleek Off-White Matte Finish',
      'LIGHTSPEED Wireless ultra-low latency',
      'LIGHTFORCE optical hybrid switches',
      'HERO 2 Sensor technology'
    ],
    specs: {
      'Sensor': 'HERO 2',
      'Weight': '60 g',
      'Color': 'Off-White',
      'Battery': '95 Hours'
    }
  },
  {
    id: 'ghm-m04',
    name: 'Logitech G502 HERO Gaming Mouse - 25,600 DPI',
    brand: 'Logitech G',
    category: 'Mice',
    price: 599,
    originalPrice: 799,
    rating: 4.8,
    reviewsCount: 156,
    image: 'PIC PRODUITS/g502-hero-mouse-profile-left-angle-gallery-2.png',
    images: [
      'PIC PRODUITS/g502-hero-mouse-profile-left-angle-gallery-2.png',
      'PIC PRODUITS/g502x-lightspeed-gallery-4-white.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: false,
    description: 'The world\'s most popular gaming mouse. Equipped with HERO 25K sensor, 11 programmable buttons, adjustable weights, and LIGHTSYNC RGB.',
    features: [
      'HERO 25K Sensor with zero smoothing',
      '11 Programmable Buttons with custom macros',
      '5 Removable 3.6g Weights for balance setup',
      'Hyper-fast dual-mode scroll wheel',
      'LIGHTSYNC RGB lighting'
    ],
    specs: {
      'Sensor': 'HERO 25K',
      'DPI': '100 - 25,600 DPI',
      'Buttons': '11',
      'Weight': '121 g (optional extra 18g)',
      'Cable': 'Braid Cable 2.1m'
    }
  },
  {
    id: 'ghm-m05',
    name: 'Logitech G502 X LIGHTSPEED Wireless - White',
    brand: 'Logitech G',
    category: 'Mice',
    price: 1499,
    originalPrice: 1699,
    rating: 4.7,
    reviewsCount: 19,
    image: 'PIC PRODUITS/g502x-lightspeed-gallery-4-white.png',
    images: [
      'PIC PRODUITS/g502x-lightspeed-gallery-4-white.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: true,
    description: 'Reinvented legend. LIGHTFORCE hybrid optical-mechanical switches, LIGHTSPEED wireless with 68% faster response rate, and sleek white finish.',
    features: [
      'LIGHTFORCE optical-mechanical hybrid switches',
      'LIGHTSPEED Wireless updated protocol',
      'Redesigned reversible DPI-shift button',
      'Dual-mode scroll wheel (Hyper-fast or Ratchet)',
      'POWERPLAY compatible wireless charging'
    ],
    specs: {
      'Sensor': 'HERO 25K',
      'Weight': '102 g',
      'Color': 'White',
      'Battery Life': 'up to 140 hours continuous motion'
    }
  },
  {
    id: 'ghm-m06',
    name: 'Logitech G403 HERO Wired Gaming Mouse',
    brand: 'Logitech G',
    category: 'Mice',
    price: 449,
    originalPrice: 549,
    rating: 4.6,
    reviewsCount: 31,
    image: 'PIC PRODUITS/g403-wired-gallery-2-nb.png',
    images: [
      'PIC PRODUITS/g403-wired-gallery-2-nb.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: 'Comfortably designed for gaming with rubber grips, lightweight body, and HERO 25K sensor accuracy for precise twitch reflexes.',
    features: [
      'Ergonomic shape with rubber side grips',
      '10g removable weight',
      '6 programmable buttons',
      'Advanced button tensioning system'
    ],
    specs: {
      'Sensor': 'HERO 25K',
      'Weight': '87.3 g (+10g optional)',
      'DPI': '100 - 25,600 DPI'
    }
  },

  // KEYBOARDS
  {
    id: 'ghm-k01',
    name: 'GAMING HUB Ultra RGB Mechanical Gaming Keyboard',
    brand: 'GAMING HUB',
    category: 'Keyboards',
    price: 999,
    originalPrice: 1299,
    rating: 4.9,
    reviewsCount: 64,
    image: 'PIC PRODUITS/08_124c2ed9-35a7-4eef-8a06-53b081fb3625.jpg',
    images: [
      'PIC PRODUITS/08_124c2ed9-35a7-4eef-8a06-53b081fb3625.jpg',
      'PIC PRODUITS/1_fb85594d-8443-476d-bcef-c6fc2e3ddd20.jpg',
      'PIC PRODUITS/R82HE_C01ULTRA_4a1ee1b8-4ba7-40e8-9e65-832eefa15f8b.jpg'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Custom high-performance mechanical keyboard featuring magnetic rapid-trigger hall effect switches, per-key RGB backlight, solid CNC aluminum casing, and hot-swappable PCB.',
    features: [
      'Rapid Trigger Hall Effect Magnetic Switches (0.1mm actuation)',
      'Full RGB per-key customizable backlighting',
      'Solid anodized aluminum top plate',
      'Multi-device Tri-mode connection (2.4G / BT 5.0 / Type-C)',
      'PBT Double-shot shine-through keycaps'
    ],
    specs: {
      'Switch Type': 'Magnetic Hall Effect Switches',
      'Layout': '75% Compact TKL',
      'Battery': '4000 mAh rechargeable',
      'Keycaps': 'Double-shot PBT OEM profile',
      'Connection': 'Wireless 2.4GHz / Bluetooth / Type-C'
    }
  },
  {
    id: 'ghm-k02',
    name: 'Custom Hall Effect Rapid Trigger Gaming Keyboard',
    brand: 'GAMING HUB',
    category: 'Keyboards',
    price: 1199,
    originalPrice: 1499,
    rating: 4.9,
    reviewsCount: 22,
    image: 'PIC PRODUITS/R82HE_C01ULTRA_4a1ee1b8-4ba7-40e8-9e65-832eefa15f8b.jpg',
    images: [
      'PIC PRODUITS/R82HE_C01ULTRA_4a1ee1b8-4ba7-40e8-9e65-832eefa15f8b.jpg'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: true,
    description: 'Designed specifically for FPS games (Valorant, CS2, Fortnite). Adjustable actuation point from 0.1mm to 4.0mm with 8000Hz polling rate for instant response.',
    features: [
      '8000Hz Polling Rate for zero-delay inputs',
      '0.1mm Dynamic Rapid Trigger',
      'Custom gasket-mount feel for smooth acoustics',
      'N-Key Rollover Anti-Ghosting'
    ],
    specs: {
      'Polling Rate': '8000 Hz',
      'Actuation Point': '0.1mm - 4.0mm adjustable',
      'Lighting': 'Per-key ARGB',
      'Cable': 'Detachable Braided Type-C'
    }
  },

  // HEADSETS
  {
    id: 'ghm-h01',
    name: 'Logitech G733 LIGHTSPEED Wireless RGB Headset - Lilac',
    brand: 'Logitech G',
    category: 'Headsets',
    price: 1699,
    originalPrice: 1999,
    rating: 4.8,
    reviewsCount: 53,
    image: 'PIC PRODUITS/g733-lilac-gallery-2.png',
    images: [
      'PIC PRODUITS/g733-lilac-gallery-2.png',
      'PIC PRODUITS/g535-wireless-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Ultra-lightweight 278g wireless gaming headset with reversible suspension headband, dual-zone LIGHTSYNC RGB, and BLUE VO!CE mic filters.',
    features: [
      'Lightweight design: 278 grams',
      'Up to 29 hours of battery life with 20 meters range',
      'DTS Headphone:X 2.0 Surround Sound',
      'BLUE VO!CE advanced microphone filters',
      'Dual-layer memory foam earpads'
    ],
    specs: {
      'Driver': 'PRO-G 40 mm',
      'Frequency Response': '20 Hz-20 kHz',
      'Impedance': '39 Ohms (passive), 5k Ohms (active)',
      'Weight': '278 g',
      'Range': 'Up to 20 meters'
    }
  },
  {
    id: 'ghm-h02',
    name: 'Logitech PRO X Wireless Lightspeed Headset',
    brand: 'Logitech G',
    category: 'Headsets',
    price: 2199,
    originalPrice: 2499,
    rating: 4.9,
    reviewsCount: 88,
    image: 'PIC PRODUITS/pro-headset-gallery-2.png',
    images: [
      'PIC PRODUITS/pro-headset-gallery-2.png',
      'PIC PRODUITS/pro-x-se-front-angle-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: false,
    description: 'Tournament-proven wireless performance built with steel and aluminum headband, 50mm PRO-G drivers, and Blue VO!CE broadcast-quality microphone tuning.',
    features: [
      'PRO-G 50mm Precision Drivers',
      'Blue VO!CE Real-time Voice Filters',
      'DTS Headphone:X 2.0 7.1 Surround Sound',
      'Durable Steel & Aluminum Frame',
      'Memory Foam Leatherette & Velour Earpads'
    ],
    specs: {
      'Driver': 'Hybrid mesh PRO-G 50 mm',
      'Battery': '20+ Hours',
      'Wireless Range': '15 meters',
      'Weight': '370 g'
    }
  },
  {
    id: 'ghm-h03',
    name: 'Logitech G535 LIGHTSPEED Wireless Gaming Headset',
    brand: 'Logitech G',
    category: 'Headsets',
    price: 1199,
    originalPrice: 1399,
    rating: 4.7,
    reviewsCount: 37,
    image: 'PIC PRODUITS/g535-wireless-gallery-2.png',
    images: [
      'PIC PRODUITS/g535-wireless-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: true,
    description: 'Featherlight 236g wireless headset with flip-to-mute microphone, 33-hour battery life, and plug-and-play USB connectivity for PC & PlayStation.',
    features: [
      '236 grams featherlight comfort',
      '33 hours of continuous gaming battery',
      'Flip-to-mute boom mic',
      'On-ear volume roller'
    ],
    specs: {
      'Weight': '236 g',
      'Battery Life': '33 Hours',
      'Driver': '40 mm',
      'Compatibility': 'PC, Mac, PS4, PS5'
    }
  },
  {
    id: 'ghm-h04',
    name: 'Logitech G935 Wireless 7.1 RGB Gaming Headset',
    brand: 'Logitech G',
    category: 'Headsets',
    price: 1899,
    originalPrice: 2199,
    rating: 4.8,
    reviewsCount: 29,
    image: 'PIC PRODUITS/g935-3qtr-back-left-angle-gallery-3.png',
    images: [
      'PIC PRODUITS/g935-3qtr-back-left-angle-gallery-3.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: 'Immersive audio powerhouse featuring PRO-G 50mm drivers, 7.1 DTS Headphone:X 2.0 surround, custom LIGHTSYNC RGB, and programmable G-keys.',
    features: [
      'PRO-G 50mm woven mesh drivers',
      'DTS Headphone:X 2.0 object-based audio',
      'Full RGB LIGHTSYNC lighting',
      '6mm flip-to-mute mic with LED indicator'
    ],
    specs: {
      'Driver': '50 mm',
      'Frequency Response': '20 Hz-20 kHz',
      'G-Keys': '3 Programmable Buttons'
    }
  },

  // MICROPHONES
  {
    id: 'ghm-mic01',
    name: 'Blue Yeti USB Microphone - Blackout Edition',
    brand: 'Blue Yeti',
    category: 'Microphones',
    price: 1499,
    originalPrice: 1799,
    rating: 4.9,
    reviewsCount: 112,
    image: 'PIC PRODUITS/yeti-3qtr-left-angle-blackout-gallery-4.png',
    images: [
      'PIC PRODUITS/yeti-3qtr-left-angle-blackout-gallery-4.png',
      'PIC PRODUITS/yeti-studio-microphone-white-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: false,
    description: 'The world\'s #1 USB microphone for gaming, streaming, YouTube, and podcasting. Tri-capsule technology provides 4 pickup patterns for studio sound.',
    features: [
      'Tri-Capsule Array - 3 condenser capsules inside',
      '4 Pickup Patterns: Cardioid, Omnidirectional, Bidirectional, Stereo',
      'Onboard Audio Controls: Gain, Mute, Headphone Volume',
      'Plug and Play setup on PC & Mac',
      'Zero-Latency Headphone Monitoring'
    ],
    specs: {
      'Sample Rate': '48 kHz / 16-bit',
      'Capsules': '3 Blue-proprietary 14mm condenser capsules',
      'Polar Patterns': 'Cardioid, Bidirectional, Omnidirectional, Stereo',
      'Frequency Response': '20Hz - 20kHz'
    }
  },
  {
    id: 'ghm-mic02',
    name: 'Blue Yeti GX RGB Dynamic Gaming Microphone - White',
    brand: 'Blue Yeti',
    category: 'Microphones',
    price: 1799,
    originalPrice: 2099,
    rating: 4.8,
    reviewsCount: 45,
    image: 'PIC PRODUITS/yeti-gx-3qtr-front-angle-white-gallery-4.png',
    images: [
      'PIC PRODUITS/yeti-gx-3qtr-front-angle-white-gallery-4.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Premium broadcast-style dynamic microphone designed for game streamers. Features Smart Audio Gain control, customizable LIGHTSYNC RGB, and clean cardioid rejection.',
    features: [
      'Dynamic Capsule designed specifically for speech & gaming',
      'Smart Audio Lock for clipping prevention',
      'Customizable dual-zone LIGHTSYNC RGB lighting',
      'Includes desktop stand & boom arm adapter'
    ],
    specs: {
      'Type': 'Dynamic',
      'Sample Rate': '24-bit / 96kHz',
      'Polar Pattern': 'Supercardioid',
      'Connection': 'USB-C to USB-A'
    }
  },
  {
    id: 'ghm-mic03',
    name: 'Blue Yeti Nano USB Microphone - Shadow Grey',
    brand: 'Blue Yeti',
    category: 'Microphones',
    price: 999,
    originalPrice: 1199,
    rating: 4.7,
    reviewsCount: 68,
    image: 'PIC PRODUITS/yeti-nano-3qtr-front-left-angle-black-gallery-3.png',
    images: [
      'PIC PRODUITS/yeti-nano-3qtr-front-left-angle-black-gallery-3.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: 'Compact broadcast-quality USB microphone designed for podcasts, game streaming, and Skype calls with two pickup patterns and compact footprint.',
    features: [
      '24-bit / 48kHz studio audio rating',
      'Cardioid and Omnidirectional pickup modes',
      'Latency-free headphone output',
      'Compact desktop footprint'
    ],
    specs: {
      'Sample Rate': '24-bit / 48kHz',
      'Capsules': '2 Blue-proprietary 14mm condenser capsules',
      'Weight': '0.63 kg'
    }
  },
  {
    id: 'ghm-mic04',
    name: 'Blue Compass Broadcast Boom Arm',
    brand: 'Blue Yeti',
    category: 'Microphones',
    price: 1199,
    originalPrice: 1399,
    rating: 4.9,
    reviewsCount: 39,
    image: 'PIC PRODUITS/compass-g-3qtr-angle-gallery-4.png',
    images: [
      'PIC PRODUITS/compass-g-3qtr-angle-gallery-4.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: 'Premium tube-style desktop boom arm with internal springs and hidden cable management for stream studio setups.',
    features: [
      'Internal spring design for quiet smooth movement',
      'Hidden cable management channel',
      '360-degree rotation',
      'Supports microphones weighing up to 2.4 lbs (1.1 kg)'
    ],
    specs: {
      'Max Reach': '32 inches',
      'Rotation': '360 degrees',
      'Max Weight Hold': '1.1 kg'
    }
  },

  // CONTROLLERS & RACING WHEELS
  {
    id: 'ghm-c01',
    name: 'Razer Wolverine V3 Pro Wireless Esports Controller',
    brand: 'Razer',
    category: 'Controllers',
    price: 2499,
    originalPrice: 2799,
    rating: 4.9,
    reviewsCount: 31,
    image: 'PIC PRODUITS/wolverine-v3-pro-500x500.png',
    images: [
      'PIC PRODUITS/wolverine-v3-pro-500x500.png',
      'PIC PRODUITS/wolverine-v3-pro-8k-pc-black-500x500.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Officially licensed Xbox & PC wireless esports controller. Features Hall Effect precision thumbsticks, 4 back paddles, 2 claw bumpers, and Razer HyperSpeed Wireless.',
    features: [
      'Razer HyperSpeed Wireless with 1ms latency',
      '4 Mouse-Click Back Paddles + 2 Claw Bumpers',
      'Hall Effect Anti-Drift Analog Thumbsticks',
      'Razer Pro HyperTrigger short travel locks',
      'Mecha-Tactile Action Buttons & 8-Way Floating D-Pad'
    ],
    specs: {
      'Connectivity': 'Razer HyperSpeed 2.4GHz / USB Wired',
      'Back Buttons': '4 Paddles + 2 Top Bumpers',
      'Thumbsticks': 'Hall Effect Magnetic',
      'Compatibility': 'Xbox Series X|S, Xbox One, PC Windows'
    }
  },
  {
    id: 'ghm-c02',
    name: 'Logitech G29 Driving Force Racing Wheel & Pedals',
    brand: 'Logitech G',
    category: 'Controllers',
    price: 3299,
    originalPrice: 3899,
    rating: 4.9,
    reviewsCount: 147,
    image: 'PIC PRODUITS/g29-playstation-3qtr-angle-gallery-4.png',
    images: [
      'PIC PRODUITS/g29-playstation-3qtr-angle-gallery-4.png',
      'PIC PRODUITS/shifter-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: false,
    description: 'Definitive sim racing wheel for PS5, PS4, and PC. Dual-motor force feedback mechanism, hand-stitched leather wheel cover, and stainless steel 3-pedal unit.',
    features: [
      'Dual-Motor Force Feedback with helical anti-backlash gearing',
      'Hand-stitched genuine leather wheel grip',
      '900-degree lock-to-lock rotation (2.5 turns)',
      'Non-linear brake pedal unit mimicking pressure-sensitive brakes',
      'On-wheel D-pad, console buttons, and LED RPM indicators'
    ],
    specs: {
      'Rotation': '900 degrees',
      'Feedback': 'Dual-Motor Force Feedback',
      'Materials': 'Hand-stitched Leather / Stainless Steel',
      'Compatibility': 'PS5, PS4, PC'
    }
  },
  {
    id: 'ghm-c03',
    name: 'Logitech G923 TRUEFORCE Racing Wheel for Playstation & PC',
    brand: 'Logitech G',
    category: 'Controllers',
    price: 4199,
    originalPrice: 4699,
    rating: 5.0,
    reviewsCount: 65,
    image: 'PIC PRODUITS/g923-ps4-badge-gallery-new-1.png',
    images: [
      'PIC PRODUITS/g923-ps4-badge-gallery-new-1.png',
      'PIC PRODUITS/rs-shifter-handbrake-gallery2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Next-gen force feedback system TRUEFORCE connects directly to in-game physics engines for unprecedented realism at 4000 times per second.',
    features: [
      'TRUEFORCE High-Definition Force Feedback',
      'Programmable Dual-Clutch launch control',
      'Built-in 24-point selection dial & rev indicator',
      'Progressive brake pedal spring mechanism'
    ],
    specs: {
      'Technology': 'TRUEFORCE HD Force Feedback',
      'Rotation': '900 degrees',
      'Pedals': 'Progressive Brake, Clutch, Throttle'
    }
  },
  {
    id: 'ghm-c04',
    name: 'Logitech Driving Force 6-Speed Shifter',
    brand: 'Logitech G',
    category: 'Controllers',
    price: 699,
    originalPrice: 849,
    rating: 4.8,
    reviewsCount: 94,
    image: 'PIC PRODUITS/shifter-gallery-2.png',
    images: [
      'PIC PRODUITS/shifter-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: 'Six-speed "H" pattern manual shifter with push-down reverse gear, hand-stitched leather boot and knob, and solid steel gear shaft.',
    features: [
      'Six speeds with push-down reverse gear',
      'Hand-stitched leather knob and boot',
      'Secure mounting clamps for desk or racing rig'
    ],
    specs: {
      'Speeds': '6-Speed H-pattern + Push-down Reverse',
      'Compatibility': 'G29, G923, G920 Racing Wheels'
    }
  },

  // GAMING CHAIRS
  {
    id: 'ghm-ch01',
    name: 'Razer Iskur V2 Ergonomic Gaming Chair - Black/Green',
    brand: 'Razer',
    category: 'Gaming Chairs',
    price: 5499,
    originalPrice: 6299,
    rating: 4.9,
    reviewsCount: 24,
    image: 'PIC PRODUITS/iskur-v2-newgen-blackgreen-500x500.png',
    images: [
      'PIC PRODUITS/iskur-v2-newgen-blackgreen-500x500.png',
      'PIC PRODUITS/enki-black-500x500.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'World-first adaptive lumbar support system that rotates and responds to body weight and posture. EPU grade synthetic leather and high-density foam cushions.',
    features: [
      'Globally adaptive & customizable lumbar support',
      '152-degree recline with reactive seat tilt',
      'Full 4D adjustable armrests',
      'Grade EPU Synthetic Leather - softer and more durable than PU leather',
      'Steel-reinforced body frame supporting up to 136 kg'
    ],
    specs: {
      'Weight Capacity': '< 136 kg',
      'Recommended Height': '160 cm - 200 cm',
      'Lumbar Support': 'Adaptive & Height Adjustable',
      'Armrests': '4D Adjustable',
      'Warranty': '3 Years Local Warranty in Morocco'
    }
  },
  {
    id: 'ghm-ch02',
    name: 'Razer Enki Premium Comfort Gaming Chair - All Black',
    brand: 'Razer',
    category: 'Gaming Chairs',
    price: 4699,
    originalPrice: 5199,
    rating: 4.8,
    reviewsCount: 38,
    image: 'PIC PRODUITS/enki-black-500x500.png',
    images: [
      'PIC PRODUITS/enki-black-500x500.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: false,
    description: 'Designed for all-day gaming comfort with 110-degree extended shoulder arches, built-in lumbar arch, and dual-textured synthetic leather finish.',
    features: [
      'Built-in Lumbar Arch for natural spine support',
      'Optimized cushion density for soft seating feel',
      'Dual-textured eco-friendly synthetic leather',
      '152-degree reactive recline'
    ],
    specs: {
      'Max Weight': '136 kg',
      'Seat Width': '54 cm',
      'Color': 'Stealth All-Black'
    }
  },
  {
    id: 'ghm-ch03',
    name: 'Razer Fujin Breathable Mesh Gaming Chair',
    brand: 'Razer',
    category: 'Gaming Chairs',
    price: 4999,
    originalPrice: 5699,
    rating: 4.9,
    reviewsCount: 16,
    image: 'PIC PRODUITS/fujin-500x500.png',
    images: [
      'PIC PRODUITS/fujin-500x500.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: true,
    description: 'Ultra-breathable mesh chair engineered for hot climates and long gaming sessions. Synchronous tilt mechanism with synchro-tilt tension control.',
    features: [
      'High-breathability elastomeric mesh seating',
      'Dynamic lumbar support',
      'Synchro-tilt with 130-degree recline',
      'Heavy-duty aluminum alloy frame'
    ],
    specs: {
      'Material': 'Breathable Elastomeric Mesh',
      'Frame': 'Aluminum Alloy',
      'Max Weight': '136 kg'
    }
  },

  // WEBCAMS & STREAMING ACCESSORIES
  {
    id: 'ghm-web01',
    name: 'Logitech MX Brio 4K Ultra HD Streaming Webcam',
    brand: 'Logitech G',
    category: 'Webcams',
    price: 2299,
    originalPrice: 2599,
    rating: 4.9,
    reviewsCount: 29,
    image: 'PIC PRODUITS/mx-brio-3qtr-front-right-pale-gray.png',
    images: [
      'PIC PRODUITS/mx-brio-3qtr-front-right-pale-gray.png',
      'PIC PRODUITS/c920s-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: true,
    description: 'Flagship 4K Ultra HD webcam with custom STARVIS sensor, 2x better face visibility in low light, dual beamforming mics, and tilt Show Mode.',
    features: [
      'Ultra HD 4K resolution at 30fps or 1080p at 60fps',
      'Advanced Sony STARVIS sensor technology',
      'AI-enhanced face visibility & auto framing',
      'Integrated privacy shutter dial',
      'Dual noise-reducing beamforming microphones'
    ],
    specs: {
      'Max Resolution': '4K / 30fps, 1080p / 60fps',
      'Sensor': '8.5MP Sony STARVIS',
      'Field of View': '90° / 78° / 65° adjustable',
      'Connection': 'USB-C 3.0'
    }
  },
  {
    id: 'ghm-web02',
    name: 'Logitech C922 Pro Stream 1080p Webcam',
    brand: 'Logitech G',
    category: 'Webcams',
    price: 999,
    originalPrice: 1199,
    rating: 4.8,
    reviewsCount: 84,
    image: 'PIC PRODUITS/c922-gallery-2.png',
    images: [
      'PIC PRODUITS/c922-gallery-2.png',
      'PIC PRODUITS/c920s-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: true,
    isNew: false,
    description: 'Designed for serious streamers with hyper-fast 60fps 720p or 30fps 1080p streaming, glass lens, auto low-light correction, and desktop tripod.',
    features: [
      'Full HD 1080p at 30fps or 720p at 60fps',
      'Autofocus with glass lens',
      'Stereo audio with dual microphones',
      'Includes tabletop tripod mount'
    ],
    specs: {
      'Resolution': '1080p/30fps, 720p/60fps',
      'Focus': 'Autofocus',
      'Lens': 'Full HD Glass'
    }
  },
  {
    id: 'ghm-acc01',
    name: 'Logitech Litra Beam Premium RGB LED Key Light',
    brand: 'Logitech G',
    category: 'Accessories',
    price: 1299,
    originalPrice: 1499,
    rating: 4.8,
    reviewsCount: 18,
    image: 'PIC PRODUITS/litra-beam-gallery-1.png',
    images: [
      'PIC PRODUITS/litra-beam-gallery-1.png',
      'PIC PRODUITS/litra-beam-gallery-6.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: true,
    description: 'Broadcaster key light with TrueSoft technology for cinematic lighting, adjustable color temperature, and 3-way desktop mount system.',
    features: [
      'TrueSoft technology for glare-free natural lighting',
      'Adjustable brightness and color temp (2700K - 6500K)',
      'Desktop mount with height, tilt and rotate adjustment',
      'G HUB desktop app control integration'
    ],
    specs: {
      'Color Temp': '2700K - 6500K',
      'Max Output': '300 Lumens',
      'Mount': '3-Way Adjustable Stand'
    }
  },
  {
    id: 'ghm-acc02',
    name: 'Logitech G740 Cloth Gaming Mousepad - XL Extra Large',
    brand: 'Logitech G',
    category: 'Mousepads',
    price: 349,
    originalPrice: 429,
    rating: 4.7,
    reviewsCount: 45,
    image: 'PIC PRODUITS/g740-gallery-2.png',
    images: [
      'PIC PRODUITS/g740-gallery-2.png'
    ],
    inStock: true,
    isBestSeller: false,
    isNew: false,
    description: '5mm thick heavy cloth mouse pad tuned for low-DPI gaming precision, anti-slip rubber base, and ultra-smooth glide surface.',
    features: [
      '5mm thick heavy density cushioning',
      'Low DPI friction performance surface',
      'Anti-slip rubber base',
      'Durable anti-fray stitched edges'
    ],
    specs: {
      'Dimensions': '460 mm x 400 mm x 5 mm',
      'Material': 'Cloth / Rubber Base'
    }
  }
];

const CATEGORIES_DATA = [
  { id: 'Mice', name: 'Gaming Mice', icon: 'fa-mouse', count: 6, image: 'PIC PRODUITS/pro-x-superlight-2-dex-mouse-profile-left-angle-black-gallery-4-2-award.png' },
  { id: 'Keyboards', name: 'Mechanical Keyboards', icon: 'fa-keyboard', count: 4, image: 'PIC PRODUITS/08_124c2ed9-35a7-4eef-8a06-53b081fb3625.jpg' },
  { id: 'Headsets', name: 'Gaming Headsets', icon: 'fa-headset', count: 5, image: 'PIC PRODUITS/g733-lilac-gallery-2.png' },
  { id: 'Microphones', name: 'Streaming Microphones', icon: 'fa-microphone', count: 4, image: 'PIC PRODUITS/yeti-3qtr-left-angle-blackout-gallery-4.png' },
  { id: 'Controllers', name: 'Controllers & Racing', icon: 'fa-gamepad', count: 5, image: 'PIC PRODUITS/wolverine-v3-pro-500x500.png' },
  { id: 'Gaming Chairs', name: 'Ergonomic Gaming Chairs', icon: 'fa-chair', count: 3, image: 'PIC PRODUITS/iskur-v2-newgen-blackgreen-500x500.png' },
  { id: 'Webcams', name: '4K & HD Webcams', icon: 'fa-video', count: 3, image: 'PIC PRODUITS/mx-brio-3qtr-front-right-pale-gray.png' },
  { id: 'Mousepads', name: 'RGB & Cloth Mousepads', icon: 'fa-layer-group', count: 2, image: 'PIC PRODUITS/g740-gallery-2.png' }
];

const MOROCCAN_CITIES = [
  'Casablanca', 'Rabat', 'Marrakech', 'Tangier (Tanger)', 'Agadir', 'Fes', 'Meknes',
  'Oujda', 'Tetouan', 'Nador', 'El Jadida', 'Kenitra', 'Safi', 'Mohammedia', 'Taza',
  'Beni Mellal', 'Khouribga', 'Dakhla', 'Laâyoune', 'Ksar El Kebir'
];

const INITIAL_ORDERS = [
  {
    orderId: 'GHM-2026-8921',
    customerName: 'Youssef El Amrani',
    phone: '0661234567',
    city: 'Casablanca',
    address: 'Maârif, Rue Aïn Harrouda',
    total: 3598,
    paymentMethod: 'Cash on Delivery',
    status: 'Out for Delivery',
    date: '2026-07-26',
    items: [
      { id: 'ghm-m01', name: 'Logitech G PRO X SUPERLIGHT 2 DEX - Black', price: 1899, quantity: 1 },
      { id: 'ghm-h01', name: 'Logitech G733 LIGHTSPEED Wireless RGB Headset', price: 1699, quantity: 1 }
    ]
  },
  {
    orderId: 'GHM-2026-8922',
    customerName: 'Fatima-Zohra Benali',
    phone: '0678901234',
    city: 'Rabat',
    address: 'Agdal, Avenue de France',
    total: 5499,
    paymentMethod: 'Cash on Delivery',
    status: 'Preparing',
    date: '2026-07-27',
    items: [
      { id: 'ghm-ch01', name: 'Razer Iskur V2 Ergonomic Gaming Chair - Black/Green', price: 5499, quantity: 1 }
    ]
  }
];

const TRANSLATIONS = {
  EN: {
    nav_home: 'Home',
    nav_shop: 'Shop',
    nav_categories: 'Categories',
    nav_bestsellers: 'Best Sellers',
    nav_newarrivals: 'New Arrivals',
    nav_offers: 'Special Offers',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    nav_admin: 'Admin Panel',
    nav_track: 'Track Order',

    hero_tag: 'MOROCCO\'S #1 GAMING STORE',
    hero_title: 'LEVEL UP YOUR GAME',
    hero_subtitle: 'Premium Gaming & PC Accessories. Authentic Products. Fast 24-48h Delivery Across All 12 Regions of Morocco.',
    hero_btn_shop: 'SHOP NOW',
    hero_btn_explore: 'EXPLORE PRODUCTS',

    badge_cod: 'Cash on Delivery',
    badge_delivery: '24-48h Fast Shipping',
    badge_warranty: 'Official Local Warranty',

    sec_categories: 'SHOP BY CATEGORY',
    sec_bestsellers: 'BEST SELLERS',
    sec_newarrivals: 'NEW ARRIVALS',
    sec_offers: 'LIMITED TIME OFFERS',
    sec_why: 'WHY CHOOSE GAMING HUB MA',

    offer_title: 'UP TO 30% OFF PREMIUM GAMING GEAR',
    offer_subtitle: 'Exclusive discounts on Logitech G, Razer, Blue Yeti & custom mechanics.',
    offer_countdown: 'Offer ends in:',
    btn_shop_offers: 'SHOP OFFERS NOW',

    filter_title: 'Filters',
    filter_category: 'Category',
    filter_price: 'Max Price (DH)',
    filter_brand: 'Brand',
    filter_rating: 'Minimum Rating',
    filter_availability: 'In Stock Only',
    filter_reset: 'Reset Filters',
    sort_by: 'Sort By',
    sort_featured: 'Featured',
    sort_low_high: 'Price: Low to High',
    sort_high_low: 'Price: High to Low',
    sort_rating: 'Highest Rated',
    sort_newest: 'Newest',

    card_add_cart: 'Add to Cart',
    card_buy_now: 'Buy Now',
    card_quick_view: 'Quick View',
    card_stock: 'In Stock',
    card_out_stock: 'Out of Stock',

    cart_title: 'Your Shopping Cart',
    cart_empty: 'Your cart is currently empty.',
    cart_subtotal: 'Subtotal',
    cart_shipping: 'Shipping (Morocco)',
    cart_free_shipping: 'FREE',
    cart_total: 'Total',
    cart_coupon_placeholder: 'Promo Code (e.g. GAMER10)',
    cart_coupon_btn: 'Apply',
    cart_checkout_btn: 'PROCEED TO CHECKOUT',
    cart_whatsapp_btn: 'ORDER VIA WHATSAPP',

    checkout_title: 'Checkout & Delivery',
    checkout_fullname: 'Full Name',
    checkout_phone: 'Phone Number (Morocco 06/07)',
    checkout_email: 'Email Address',
    checkout_city: 'City',
    checkout_address: 'Delivery Address',
    checkout_payment: 'Payment Method',
    checkout_cod: 'Cash on Delivery (Paiement à la livraison)',
    checkout_card: 'Credit Card (Carte Bancaire)',
    checkout_place_order: 'PLACE ORDER NOW',

    track_title: 'Order Tracking',
    track_subtitle: 'Enter your Order ID and phone number to trace your shipment.',
    track_id_placeholder: 'Order ID (e.g. GHM-2026-8921)',
    track_phone_placeholder: 'Phone Number',
    track_btn: 'TRACK SHIPMENT',

    admin_title: 'Store Management Dashboard',
    admin_total_sales: 'Total Sales',
    admin_total_orders: 'Total Orders',
    admin_total_products: 'Active Products',
    admin_add_product: 'Add New Product',
    admin_orders_tab: 'Orders Management',
    admin_products_tab: 'Products Catalog'
  },
  FR: {
    nav_home: 'Accueil',
    nav_shop: 'Boutique',
    nav_categories: 'Catégories',
    nav_bestsellers: 'Meilleures Ventes',
    nav_newarrivals: 'Nouveautés',
    nav_offers: 'Offres Spéciales',
    nav_about: 'À Propos',
    nav_contact: 'Contact',
    nav_admin: 'Panneau Admin',
    nav_track: 'Suivi de Commande',

    hero_tag: 'MAGASIN GAMING N°1 AU MAROC',
    hero_title: 'AMÉLIOREZ VOTRE JEU',
    hero_subtitle: 'Accessoires PC & Gaming Premium. Produits 100% Authentiques. Livraison Rapide 24-48h sur Tout le Maroc.',
    hero_btn_shop: 'ACHETER MAINTENANT',
    hero_btn_explore: 'DÉCOUVRIR LES PRODUITS',

    badge_cod: 'Paiement à la Livraison',
    badge_delivery: 'Livraison 24h-48h',
    badge_warranty: 'Garantie Officielle Maroc',

    sec_categories: 'PARCOURIR PAR CATÉGORIE',
    sec_bestsellers: 'MEILLEURES VENTES',
    sec_newarrivals: 'NOUVEAUTÉS GAMING',
    sec_offers: 'OFFRES PROMOTIONNELLES',
    sec_why: 'POURQUOI CHOISIR GAMING HUB MA',

    offer_title: 'JUSQU\'À -30% SUR LE MATÉRIEL GAMING',
    offer_subtitle: 'Réductions exclusives sur Logitech G, Razer, Blue Yeti & Claviers Mécaniques.',
    offer_countdown: 'L\'offre se termine dans :',
    btn_shop_offers: 'PROFITER DES OFFRES',

    filter_title: 'Filtres',
    filter_category: 'Catégorie',
    filter_price: 'Prix Max (DH)',
    filter_brand: 'Marque',
    filter_rating: 'Note Minimale',
    filter_availability: 'En Stock Seul',
    filter_reset: 'Réinitialiser',
    sort_by: 'Trier Par',
    sort_featured: 'En Vedette',
    sort_low_high: 'Prix: Croissant',
    sort_high_low: 'Prix: Décroissant',
    sort_rating: 'Les Mieux Notés',
    sort_newest: 'Nouveautés',

    card_add_cart: 'Ajouter au Panier',
    card_buy_now: 'Acheter Immédiatement',
    card_quick_view: 'Aperçu Rapide',
    card_stock: 'En Stock',
    card_out_stock: 'Rupture de stock',

    cart_title: 'Votre Panier',
    cart_empty: 'Votre panier est actuellement vide.',
    cart_subtotal: 'Sous-total',
    cart_shipping: 'Frais de livraison',
    cart_free_shipping: 'GRATUIT',
    cart_total: 'Total Général',
    cart_coupon_placeholder: 'Code Promo (ex: GAMER10)',
    cart_coupon_btn: 'Appliquer',
    cart_checkout_btn: 'PASSER À LA CAISSE',
    cart_whatsapp_btn: 'COMMANDER VIA WHATSAPP',

    checkout_title: 'Commande & Livraison',
    checkout_fullname: 'Nom & Prénom',
    checkout_phone: 'Téléphone (Maroc 06/07)',
    checkout_email: 'Adresse Email',
    checkout_city: 'Ville',
    checkout_address: 'Adresse de livraison',
    checkout_payment: 'Mode de paiement',
    checkout_cod: 'Paiement à la Livraison (Espèces)',
    checkout_card: 'Carte Bancaire',
    checkout_place_order: 'VALIDER LA COMMANDE',

    track_title: 'Suivi de Commande',
    track_subtitle: 'Entrez votre N° de commande et téléphone pour suivre la livraison.',
    track_id_placeholder: 'N° Commande (ex: GHM-2026-8921)',
    track_phone_placeholder: 'N° de Téléphone',
    track_btn: 'SUIVRE MON COLIS',

    admin_title: 'Tableau de Bord Administrateur',
    admin_total_sales: 'Chiffre d\'affaires',
    admin_total_orders: 'Commandes Totales',
    admin_total_products: 'Produits Actifs',
    admin_add_product: 'Nouveau Produit',
    admin_orders_tab: 'Gestion des Commandes',
    admin_products_tab: 'Catalogue Produits'
  },
  AR: {
    nav_home: 'الرئيسية',
    nav_shop: 'المتجر',
    nav_categories: 'الفئات',
    nav_bestsellers: 'الأكثر مبيعاً',
    nav_newarrivals: 'وصل حديثاً',
    nav_offers: 'العروض الخاصة',
    nav_about: 'من نحن',
    nav_contact: 'اتصل بنا',
    nav_admin: 'لوحة التحكم',
    nav_track: 'تتبع الطلب',

    hero_tag: 'المتجر الأول للألعاب في المغرب',
    hero_title: 'ارتقِ بمستوى لعبك',
    hero_subtitle: 'معدات وإكسسوارات الألعاب الاحترافية. منتجات أصلية 100%. توصيل سريع في 24-48 ساعة لجميع مدن المغرب.',
    hero_btn_shop: 'تسوق الآن',
    hero_btn_explore: 'استكشف المنتجات',

    badge_cod: 'الدفع عند الاستلام',
    badge_delivery: 'توصيل سريع 24-48 ساعة',
    badge_warranty: 'ضمان رسمي بالمغرب',

    sec_categories: 'تسوق حسب الفئة',
    sec_bestsellers: 'الأكثر مبيعاً',
    sec_newarrivals: 'أحدث معدات القيمنق',
    sec_offers: 'عروض لفترة محدودة',
    sec_why: 'لماذا تختار GAMING HUB MA',

    offer_title: 'خصومات تصل إلى 30% على معدات القيمنق',
    offer_subtitle: 'تخفيضات حصرية على Logitech G, Razer, Blue Yeti ولوحات المفاتيح الميكانيكية.',
    offer_countdown: 'ينتهي العرض خلال:',
    btn_shop_offers: 'استفد من العروض الآن',

    filter_title: 'تصفية المنتجات',
    filter_category: 'الفئة',
    filter_price: 'السقف الأقصى (درهم)',
    filter_brand: 'الماركة',
    filter_rating: 'التقييم الأدنى',
    filter_availability: 'المتوفر في المخزون فقط',
    filter_reset: 'إعادة ضبط',
    sort_by: 'ترتيب حسب',
    sort_featured: 'المميزة',
    sort_low_high: 'السعر: من الأقل للأعلى',
    sort_high_low: 'السعر: من الأعلى للأقل',
    sort_rating: 'الأعلى تقييماً',
    sort_newest: 'الأحدث',

    card_add_cart: 'أضف للسلة',
    card_buy_now: 'شراء الآن',
    card_quick_view: 'نظرة سريعة',
    card_stock: 'متوفر بالمخزون',
    card_out_stock: 'نفذت الكمية',

    cart_title: 'سلة التسوق الخاصة بك',
    cart_empty: 'سلة التسوق فارغة حالياً.',
    cart_subtotal: 'المجموع الفرعي',
    cart_shipping: 'مصاريف الشحن (المغرب)',
    cart_free_shipping: 'مجاناً',
    cart_total: 'المجموع الكلي',
    cart_coupon_placeholder: 'رمز التخفيض (مثال GAMER10)',
    cart_coupon_btn: 'تطبيق',
    cart_checkout_btn: 'متابعة الشراء',
    cart_whatsapp_btn: 'الطلب عبر الواتساب',

    checkout_title: 'معلومات الطلب والتوصيل',
    checkout_fullname: 'الاسم الكامل',
    checkout_phone: 'رقم الهاتف (المغرب 06/07)',
    checkout_email: 'البريد الإلكتروني',
    checkout_city: 'المدينة',
    checkout_address: 'عنوان التوصيل',
    checkout_payment: 'طريقة الدفع',
    checkout_cod: 'الدفع نقداً عند الاستلام',
    checkout_card: 'البطاقة البنكية',
    checkout_place_order: 'تأكيد الطلب الآن',

    track_title: 'تتبع حالة الشحنة',
    track_subtitle: 'أدخل رقم الطلب ورقم الهاتف لمتابعة حالة الشحن والمكان الحالي لشحنتك.',
    track_id_placeholder: 'رقم الطلب (مثال: GHM-2026-8921)',
    track_phone_placeholder: 'رقم الهاتف',
    track_btn: 'تتبع الطلب',

    admin_title: 'لوحة إدارة المتجر',
    admin_total_sales: 'إجمالي المبيعات',
    admin_total_orders: 'مجموع الطلبات',
    admin_total_products: 'المنتجات النشطة',
    admin_add_product: 'إضافة منتج جديد',
    admin_orders_tab: 'إدارة الطلبات',
    admin_products_tab: 'كتالوج المنتجات'
  }
};
