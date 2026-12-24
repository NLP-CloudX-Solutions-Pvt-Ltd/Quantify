// Bespoke crisp studio SVG illustrations for QUIKLY products
window.CLOUDX_DATA = (() => {
  const svgs = {
    edgeBox: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="28" y="42" width="144" height="84" rx="14" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/>
        <rect x="40" y="54" width="120" height="44" rx="6" fill="#1E293B"/>
        <circle cx="58" cy="76" r="7" fill="#38BDF8"/>
        <circle cx="80" cy="76" r="7" fill="#10B981"/>
        <rect x="102" y="70" width="44" height="12" rx="4" fill="#334155"/>
        <rect x="44" y="108" width="22" height="6" rx="3" fill="#FF9900"/>
        <rect x="74" y="108" width="22" height="6" rx="3" fill="#475569"/>
        <rect x="104" y="108" width="52" height="6" rx="3" fill="#475569"/>
      </svg>`,
    nasRack: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="38" y="22" width="124" height="116" rx="12" fill="#1E293B" stroke="#64748B" stroke-width="3"/>
        <rect x="50" y="36" width="100" height="22" rx="4" fill="#0F172A"/>
        <circle cx="62" cy="47" r="4" fill="#38BDF8"/>
        <rect x="74" y="44" width="64" height="6" rx="3" fill="#334155"/>
        <rect x="50" y="68" width="100" height="22" rx="4" fill="#0F172A"/>
        <circle cx="62" cy="79" r="4" fill="#38BDF8"/>
        <rect x="74" y="76" width="64" height="6" rx="3" fill="#334155"/>
        <rect x="50" y="100" width="100" height="22" rx="4" fill="#0F172A"/>
        <circle cx="62" cy="111" r="4" fill="#FF9900"/>
        <rect x="74" y="108" width="64" height="6" rx="3" fill="#334155"/>
      </svg>`,
    monitor: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="24" width="160" height="90" rx="8" fill="#0F172A" stroke="#334155" stroke-width="4"/>
        <rect x="28" y="32" width="144" height="74" rx="4" fill="url(#monGrad)"/>
        <rect x="90" y="114" width="20" height="20" fill="#475569"/>
        <rect x="64" y="132" width="72" height="8" rx="4" fill="#1E293B"/>
        <path d="M44 84L74 58L98 74L134 46L156 62" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs>
          <linearGradient id="monGrad" x1="28" y1="32" x2="172" y2="106" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0F172A"/>
            <stop offset="1" stop-color="#0369A1"/>
          </linearGradient>
        </defs>
      </svg>`,
    keyboard: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="48" width="164" height="68" rx="10" fill="#1E293B" stroke="#475569" stroke-width="3"/>
        <rect x="28" y="58" width="16" height="12" rx="2" fill="#38BDF8"/>
        <rect x="48" y="58" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="68" y="58" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="88" y="58" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="108" y="58" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="128" y="58" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="148" y="58" width="24" height="12" rx="2" fill="#FF9900"/>
        <rect x="28" y="75" width="22" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="54" y="75" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="74" y="75" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="94" y="75" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="114" y="75" width="16" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="134" y="75" width="38" height="12" rx="2" fill="#CBD5E1"/>
        <rect x="28" y="92" width="26" height="12" rx="2" fill="#CBD5E1"/>
        <rect x="58" y="92" width="74" height="12" rx="2" fill="#F8FAFC"/>
        <rect x="136" y="92" width="36" height="12" rx="2" fill="#38BDF8"/>
      </svg>`,
    headphones: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 86C48 54 71 30 100 30C129 30 152 54 152 86" stroke="#0F172A" stroke-width="10" stroke-linecap="round"/>
        <rect x="34" y="76" width="26" height="48" rx="12" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
        <rect x="140" y="76" width="26" height="48" rx="12" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
        <circle cx="47" cy="100" r="5" fill="#FF9900"/>
        <circle cx="153" cy="100" r="5" fill="#FF9900"/>
      </svg>`,
    smartMic: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="76" y="24" width="48" height="76" rx="24" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
        <line x1="86" y1="46" x2="114" y2="46" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>
        <line x1="86" y1="58" x2="114" y2="58" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>
        <line x1="86" y1="70" x2="114" y2="70" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>
        <path d="M62 76C62 98 79 114 100 114C121 114 138 98 138 76" stroke="#0F172A" stroke-width="5" stroke-linecap="round"/>
        <line x1="100" y1="114" x2="100" y2="132" stroke="#0F172A" stroke-width="6"/>
        <rect x="72" y="130" width="56" height="10" rx="5" fill="#0F172A"/>
      </svg>`,
    dockHub: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="58" width="148" height="44" rx="10" fill="#0F172A" stroke="#94A3B8" stroke-width="3"/>
        <rect x="40" y="74" width="22" height="12" rx="3" fill="#38BDF8"/>
        <rect x="70" y="74" width="22" height="12" rx="3" fill="#38BDF8"/>
        <rect x="100" y="74" width="14" height="12" rx="3" fill="#FF9900"/>
        <rect x="122" y="74" width="14" height="12" rx="3" fill="#FF9900"/>
        <circle cx="154" cy="80" r="6" fill="#10B981"/>
      </svg>`,
    mouse: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="68" y="26" width="64" height="108" rx="32" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/>
        <line x1="100" y1="26" x2="100" y2="70" stroke="#334155" stroke-width="3"/>
        <rect x="95" y="42" width="10" height="22" rx="5" fill="#FF9900"/>
      </svg>`,
    cloudPlan: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M56 112H146C160 112 172 100 172 86C172 73 162 62 150 61C145 40 126 26 104 26C78 26 57 46 56 72C42 75 32 87 32 100C32 107 42 112 56 112Z" fill="#0F172A" stroke="#38BDF8" stroke-width="4"/>
        <path d="M84 82L96 94L120 68" stroke="#10B981" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="64" y="122" width="72" height="14" rx="7" fill="#FF9900"/>
      </svg>`,
    smartCam: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="38" y="44" width="124" height="58" rx="14" fill="#0F172A" stroke="#475569" stroke-width="3"/>
        <circle cx="100" cy="73" r="19" fill="#1E293B" stroke="#38BDF8" stroke-width="4"/>
        <circle cx="100" cy="73" r="8" fill="#38BDF8"/>
        <circle cx="140" cy="60" r="4" fill="#10B981"/>
        <path d="M72 102L58 128H142L128 102" fill="#334155"/>
      </svg>`,
    router: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="56" y1="30" x2="56" y2="82" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
        <line x1="100" y1="22" x2="100" y2="82" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
        <line x1="144" y1="30" x2="144" y2="82" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
        <rect x="30" y="82" width="140" height="40" rx="8" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/>
        <circle cx="52" cy="102" r="4" fill="#10B981"/>
        <circle cx="68" cy="102" r="4" fill="#38BDF8"/>
        <circle cx="84" cy="102" r="4" fill="#FF9900"/>
      </svg>`,
    laptopStand: `
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 116L138 42L152 54L64 122H164V132H36L40 116Z" fill="#1E293B" stroke="#38BDF8" stroke-width="3"/>
      </svg>`
  };

  const heroSlides = [
    {
      pill: "QUIKLY · NEW GENERATION",
      title: "Private Edge AI & Cloud Hardware, Engineered Cleanly",
      subtitle: "Local 64-TOPS NPU nodes, 10GbE VaultSync NAS, and crisp developer displays—built for speed and zero cloud lock-in.",
      ctaText: "Explore Cloud Hardware",
      spotlightCaption: "Featured: EdgeCore NPU Mini Server",
      actionType: "category",
      actionValue: "Cloud Hardware",
      gradient: "radial-gradient(circle at 80% 20%, rgba(79,70,229,0.45), transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #0f172a 100%)",
      svg: svgs.edgeBox
    },
    {
      pill: "FLASH DROPS · UP TO 35% OFF",
      title: "Precision Workstations for High-Focus Builders",
      subtitle: "Pair the 34\" VisionPro curved display with TactilePro mechanical decks. Apply CLOUDX10 at checkout.",
      ctaText: "Shop Flash Drops",
      spotlightCaption: "Featured: VisionPro 34\" WQHD",
      actionType: "deals",
      actionValue: "deals",
      gradient: "radial-gradient(circle at 85% 25%, rgba(6,182,212,0.4), transparent 55%), linear-gradient(135deg, #0f172a 0%, #0c4a6e 60%, #111827 100%)",
      svg: svgs.monitor
    },
    {
      pill: "CLOUDX NEURAL SUITE",
      title: "Deploy Managed NLP APIs & Vector Pipelines in Seconds",
      subtitle: "Instant digital provisioning, multi-region failover, and 24/7 engineering support included.",
      ctaText: "View Software & Plans",
      spotlightCaption: "Featured: NeuralSuite Pro Plan",
      actionType: "category",
      actionValue: "Software & Plans",
      gradient: "radial-gradient(circle at 75% 30%, rgba(16,185,129,0.38), transparent 55%), linear-gradient(135deg, #0f172a 0%, #064e3b 55%, #0f172a 100%)",
      svg: svgs.cloudPlan
    }
  ];

  const products = [
    {
      id: "cx-edge-01",
      title: "QUIKLY EdgeCore NPU Mini Server (64TOPS Local AI Hub)",
      category: "Cloud Hardware",
      price: 449.00,
      originalPrice: 549.00,
      rating: 4.8,
      reviewsCount: 312,
      badge: "CloudX Choice",
      badgeType: "choice",
      prime: true,
      isDeal: true,
      isBestSeller: true,
      stock: 18,
      svg: svgs.edgeBox,
      variants: [
        { name: "32GB RAM / 1TB NVMe", priceDelta: 0 },
        { name: "64GB RAM / 2TB NVMe", priceDelta: 150 }
      ],
      specs: [
        "Dedicated 64 TOPS Neural Processing Unit for offline LLM & NLP inference",
        "Dual 2.5GbE LAN, Thunderbolt 4, and whisper-quiet vapor chamber cooling",
        "Pre-loaded with CloudX OS container runtime & REST gateway",
        "Backed by 2-Year QUIKLY enterprise warranty"
      ],
      reviews: [
        { author: "Aarav M.", rating: 5, date: "2026-11-18", comment: "Runs 14B quantized models locally at 38 tok/s silently on my desk." },
        { author: "Elena R.", rating: 5, date: "2026-11-04", comment: "Setup took 5 minutes. Docker & CloudX dashboard worked out of the box." }
      ]
    },
    {
      id: "cx-mon-02",
      title: "CloudX VisionPro 34\" Curved WQHD Developer Monitor (165Hz USB-C)",
      category: "Workstations",
      price: 479.00,
      originalPrice: 599.00,
      rating: 4.7,
      reviewsCount: 540,
      badge: "Best Seller",
      badgeType: "best",
      prime: true,
      isDeal: true,
      isBestSeller: true,
      stock: 12,
      svg: svgs.monitor,
      variants: [
        { name: "Obsidian Matte", priceDelta: 0 },
        { name: "Space Silver + Ergo Arm", priceDelta: 65 }
      ],
      specs: [
        "3440x1440 ultrawide IPS panel with 99% DCI-P3 color accuracy",
        "Single-cable 96W USB-C power delivery + built-in KVM switch",
        "TÜV Low Blue Light certification for long coding sessions"
      ],
      reviews: [
        { author: "Karthik S.", rating: 5, date: "2026-11-22", comment: "Built-in KVM makes switching between MacBook and Linux box effortless." }
      ]
    },
    {
      id: "cx-nas-03",
      title: "QUIKLY VaultSync 4-Bay Smart NAS Enclosure (10GbE Ready)",
      category: "Cloud Hardware",
      price: 369.00,
      originalPrice: 429.00,
      rating: 4.6,
      reviewsCount: 194,
      badge: "Limited Deal",
      badgeType: "deal",
      prime: true,
      isDeal: true,
      isBestSeller: false,
      stock: 9,
      svg: svgs.nasRack,
      variants: [
        { name: "Diskless Enclosure", priceDelta: 0 },
        { name: "With 16TB Enterprise RAID", priceDelta: 290 }
      ],
      specs: [
        "4x hot-swappable SATA/NVMe hybrid bays with hardware AES-256 encryption",
        "Automatic CloudX encrypted offsite snapshot sync",
        "Tool-free magnetic front bezel & smart thermal fan curve"
      ],
      reviews: [
        { author: "Devon K.", rating: 4, date: "2026-10-29", comment: "Super clean UI and fast 10GbE transfers across our studio." }
      ]
    },
    {
      id: "cx-key-04",
      title: "CloudX TactilePro 75% Wireless Mechanical Keyboard (Hot-Swap)",
      category: "Workstations",
      price: 119.00,
      originalPrice: 149.00,
      rating: 4.9,
      reviewsCount: 820,
      badge: "Best Seller",
      badgeType: "best",
      prime: true,
      isDeal: false,
      isBestSeller: true,
      stock: 42,
      svg: svgs.keyboard,
      variants: [
        { name: "Tactile Brown Switches", priceDelta: 0 },
        { name: "Silent Linear Switches", priceDelta: 10 }
      ],
      specs: [
        "CNC aluminum frame with gasket mount & triple-mode Bluetooth/2.4G/USB-C",
        "QMK/VIA programmable macro layers & 4000mAh battery",
        "PBT double-shot CloudX keycaps"
      ],
      reviews: [
        { author: "Meera P.", rating: 5, date: "2026-11-28", comment: "Best typing feel under $150. Zero ping and lasts weeks on a charge." }
      ]
    },
    {
      id: "cx-aud-05",
      title: "QUIKLY QuietWave ANC Studio Headphones (45dB Hybrid ANC)",
      category: "Audio & Smart",
      price: 169.00,
      originalPrice: 229.00,
      rating: 4.7,
      reviewsCount: 412,
      badge: "26% Off",
      badgeType: "deal",
      prime: true,
      isDeal: true,
      isBestSeller: true,
      stock: 27,
      svg: svgs.headphones,
      variants: [
        { name: "Midnight Slate", priceDelta: 0 },
        { name: "Arctic Silver", priceDelta: 0 }
      ],
      specs: [
        "45dB adaptive noise cancellation tuned for open offices and flights",
        "60-hour battery life with 5-minute USB-C fast charge (5 hrs playback)",
        "AI beamforming mics for crystal-clear standups and voice notes"
      ],
      reviews: [
        { author: "Liam T.", rating: 5, date: "2026-11-15", comment: "Blocks out coffee shop chatter completely and stays comfortable for 6+ hours." }
      ]
    },
    {
      id: "cx-mic-06",
      title: "CloudX VoiceNode AI USB-C Condenser Mic with Real-Time Denoise",
      category: "Audio & Smart",
      price: 89.00,
      originalPrice: 119.00,
      rating: 4.5,
      reviewsCount: 238,
      badge: "CloudX Choice",
      badgeType: "choice",
      prime: true,
      isDeal: true,
      isBestSeller: false,
      stock: 31,
      svg: svgs.smartMic,
      variants: [
        { name: "Desk Stand Edition", priceDelta: 0 },
        { name: "Boom Arm Bundle", priceDelta: 30 }
      ],
      specs: [
        "On-device DSP strips keyboard clicks & fan noise automatically",
        "24-bit / 96kHz studio capsule with tap-to-mute LED ring",
        "Plug-and-play on macOS, Windows, and Linux"
      ],
      reviews: [
        { author: "Nikhil V.", rating: 5, date: "2026-11-10", comment: "Teammates immediately noticed how crisp my voice sounded on calls." }
      ]
    },
    {
      id: "cx-hub-07",
      title: "QUIKLY Thunderbolt 4 14-in-1 Pro Docking Station",
      category: "Accessories",
      price: 189.00,
      originalPrice: 239.00,
      rating: 4.6,
      reviewsCount: 305,
      badge: "Best Seller",
      badgeType: "best",
      prime: true,
      isDeal: false,
      isBestSeller: true,
      stock: 22,
      svg: svgs.dockHub,
      variants: [
        { name: "14-Port Thunderbolt 4", priceDelta: 0 },
        { name: "18-Port Dual 8K Pro", priceDelta: 50 }
      ],
      specs: [
        "Dual 4K 60Hz display output + 100W host charging",
        "2.5Gb Ethernet, SD 4.0 UHS-II reader, 6x USB 3.2 ports",
        "Anodized aluminum heat-dissipating chassis"
      ],
      reviews: []
    },
    {
      id: "cx-mse-08",
      title: "CloudX GlideMaster Precision Wireless Ergonomic Mouse (8K DPI)",
      category: "Accessories",
      price: 44.00,
      originalPrice: 59.00,
      rating: 4.4,
      reviewsCount: 615,
      badge: "Budget Pick",
      badgeType: "deal",
      prime: true,
      isDeal: true,
      isBestSeller: false,
      stock: 54,
      svg: svgs.mouse,
      variants: [
        { name: "Graphite Black", priceDelta: 0 },
        { name: "Cloud Blue", priceDelta: 5 }
      ],
      specs: [
        "Silent magnetic scroll wheel with horizontal thumb roller",
        "Multi-device pairing up to 3 laptops simultaneously",
        "90-day battery life via USB-C recharge"
      ],
      reviews: []
    },
    {
      id: "cx-sw-09",
      title: "QUIKLY NeuralSuite Pro — 1-Year API & Vector Cloud Plan",
      category: "Software & Plans",
      price: 129.00,
      originalPrice: 179.00,
      rating: 4.9,
      reviewsCount: 167,
      badge: "Instant Delivery",
      badgeType: "choice",
      prime: true,
      isDeal: true,
      isBestSeller: true,
      stock: 999,
      svg: svgs.cloudPlan,
      variants: [
        { name: "Solo Dev (5M Tokens/mo)", priceDelta: 0 },
        { name: "Team 5-Seat (25M Tokens/mo)", priceDelta: 190 }
      ],
      specs: [
        "Instant digital license key delivered to your CloudX account",
        "Includes semantic embeddings, RAG vector index & SOC-2 endpoints",
        "99.95% SLA uptime with multi-region failover"
      ],
      reviews: [
        { author: "Priya N.", rating: 5, date: "2026-11-30", comment: "Latency under 60ms and super predictable annual pricing." }
      ]
    },
    {
      id: "cx-cam-10",
      title: "CloudX BeamCam 4K AI Auto-Framing Conference Webcam",
      category: "Audio & Smart",
      price: 109.00,
      originalPrice: 139.00,
      rating: 4.3,
      reviewsCount: 148,
      badge: "",
      badgeType: "",
      prime: true,
      isDeal: false,
      isBestSeller: false,
      stock: 15,
      svg: svgs.smartCam,
      variants: [
        { name: "Standard Mount", priceDelta: 0 },
        { name: "With Ring Light Kit", priceDelta: 25 }
      ],
      specs: [
        "Sony 4K STARVIS sensor for crisp low-light video calls",
        "Built-in magnetic privacy shutter & dual stereo mics"
      ],
      reviews: []
    },
    {
      id: "cx-net-11",
      title: "QUIKLY MeshWave Wi-Fi 7 Tri-Band AI Router (10Gbps)",
      category: "Cloud Hardware",
      price: 279.00,
      originalPrice: 329.00,
      rating: 4.7,
      reviewsCount: 209,
      badge: "New Release",
      badgeType: "choice",
      prime: true,
      isDeal: false,
      isBestSeller: false,
      stock: 0,
      svg: svgs.router,
      variants: [
        { name: "Single Router Unit", priceDelta: 0 },
        { name: "2-Pack Mesh System", priceDelta: 199 }
      ],
      specs: [
        "Wi-Fi 7 MLO (Multi-Link Operation) up to 10.8 Gbps aggregate",
        "Built-in WireGuard VPN server & packet-level threat shield"
      ],
      reviews: []
    },
    {
      id: "cx-std-12",
      title: "CloudX AeroLift CNC Aluminum Laptop Riser & Cooling Stand",
      category: "Accessories",
      price: 36.00,
      originalPrice: 49.00,
      rating: 4.6,
      reviewsCount: 490,
      badge: "Best Seller",
      badgeType: "best",
      prime: false,
      isDeal: true,
      isBestSeller: true,
      stock: 64,
      svg: svgs.laptopStand,
      variants: [
        { name: "Space Gray", priceDelta: 0 },
        { name: "Matte Black", priceDelta: 0 }
      ],
      specs: [
        "6-angle ergonomic elevation for 11\"–17\" laptops",
        "Folds flat to 4mm for travel with silicone non-slip pads"
      ],
      reviews: []
    }
  ];

  const promoCodes = {
    CLOUDX10: { type: "percent", value: 10, minSubtotal: 0, label: "10% off (CLOUDX10)" },
    WELCOME20: { type: "flat", value: 20, minSubtotal: 100, label: "$20 off $100+ (WELCOME20)" }
  };

  return { heroSlides, products, promoCodes };
})();
