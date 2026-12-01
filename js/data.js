/**
 * Portfolio CMS data for Nikhil John Thomas.
 * Every detail, project, tool, role, and asset is sourced directly from
 * Nikhil's resume, portfolio PDF, and Framer FoldHero component.
 */

export const PROFILE = {
  name: "Nikhil John Thomas",
  monogram: "NJT",
  handle: "@nikhiljohnthomas",
  role: "Product Designer & 3D Prototyper",
  tagline: "From flat CAD die-lines to folded form — structural packaging, industrial products, and interactive digital systems.",
  location: "Indore / Pune, IN",
  coordinates: "22.7196° N, 75.8577° E",
  timezoneLabel: "IST, UTC+5:30",
  availability: "Open for Product & UX Internships · 2027",
  phone: "+91 79993 39640",
  email: "nikhil20051234@gmail.com",
  website: "nikhiljohnthomas.framer.website",
  age: "21",
  bioShort:
    "Product design student at MIT-WPU School of Design taking ideas from field research and hand-cut greyboard prototypes to CAD die-lines, 3D renders, and working digital tools.",
  bioExtended: [
    "My name is Nikhil John Thomas. I am 21 years old, raised in Indore and studying Product Design at MIT-WPU School of Design in Pune (2023–2027).",
    "Whether I am scoring a 21-item hexagonal festive box out of greyboard, measuring ergonomic strain with railway porters, or shipping an interactive box configurator in Framer, I believe in learning ahead until I can build and present ideas effortlessly.",
    "Outside the workshop, I play competitive basketball for school and college, debate at Model UN conferences, and anchor large-scale stage events."
  ],
  portraits: {
    heroBack: "assets/img/pdf_img_01_oid29_410x547.png",
    aboutFront: "assets/img/pdf_img_02_oid34_979x652.png",
    sketchWide: "assets/img/pdf_img_03_oid47_433x577.png",
    portraitDark: "assets/img/pdf_img_04_oid54_367x652.png",
    portraitOutline: "assets/img/pdf_img_05_oid55_367x652.png"
  }
};

export const DISCIPLINES = [
  { id: "all", label: "All" },
  { id: "product", label: "Product Design" },
  { id: "packaging", label: "Packaging & CAD" },
  { id: "ux", label: "UX & Web" },
  { id: "3d", label: "3D Visuals" }
];

export const PROJECTS = [
  {
    id: "dryspill",
    index: "01",
    title: "DrySpill",
    subtitle: "Leak-Proof, Absorptive Bin Liner",
    discipline: "product",
    disciplineLabel: "Product Design",
    year: "2025",
    client: "Material & Sustainability Studio",
    role: "Product Design, Material Selection, Prototyping",
    tools: ["Autodesk Fusion 360", "Greyboard & Bagasse", "Material Testing"],
    cover: "assets/img/pdf_img_08_oid66_820x468.png",
    summary:
      "A reinforced, biodegradable bagasse bin liner engineered with a natural shellac water-resistant barrier and an integrated cocopeat core that absorbs leachate ('bin juice') at the source.",
    problem:
      "Urban residents and students regularly deal with 'bin juice' leaking through thin plastic liners, attracting pests and maggots while making everyday waste cleanup unpleasant.",
    solution:
      "DrySpill replaces single-use plastic with a structured, foldable sugarcane bagasse vessel coated in natural shellac for moisture resistance and fitted with a compressed cocopeat pad that absorbs liquid and neutralizes odor.",
    metrics: [
      { label: "Primary Substrate", value: "Sugarcane Bagasse" },
      { label: "Moisture Barrier", value: "Natural Shellac" },
      { label: "Absorbent Core", value: "Compressed Cocopeat" }
    ],
    gallery: [
      {
        src: "assets/img/pdf_img_06_oid64_615x351.png",
        caption: "Unfolded scored bagasse die-line showing central cocopeat absorption pad and corner fold geometry."
      },
      {
        src: "assets/img/pdf_img_07_oid65_820x468.jpg",
        caption: "In-situ comparison inside kitchen waste bin — integrated base pad vs. raw molded liner."
      },
      {
        src: "assets/img/pdf_img_08_oid66_820x468.png",
        caption: "Folded stand-up bagasse pouch prototype prior to bin deployment."
      }
    ]
  },
  {
    id: "coolie-aid",
    index: "02",
    title: "Coolie Aid System",
    subtitle: "Luggage Weighing Device & Shoulder Pad Vest",
    discipline: "product",
    disciplineLabel: "Product Design",
    year: "2025",
    client: "Field Ergonomics & Social Impact",
    role: "User Research, Industrial Design, Hardware Ergonomics",
    tools: ["Field Interviews", "Fusion 360", "Blender", "Ergonomic Mockups"],
    cover: "assets/img/pdf_img_10_oid71_1152x733.png",
    summary:
      "A two-part wearable hardware kit for Indian railway porters: a load-bearing vest with a cushioned head-mounted pad and a handle-mounted digital scale displaying weight plus recommended carrying fare.",
    problem:
      "Coolies face chronic neck, back, and shoulder strain from repetitive heavy manual lifting, alongside daily income instability caused by subjective price bargaining and lack of formal recognition.",
    solution:
      "1) A portable digital luggage scale that clips to a suitcase handle and calculates recommended fare on lift. 2) A breathable mesh vest paired with a red cushioned head-mount ring that distributes load evenly across the torso and shoulders.",
    metrics: [
      { label: "Target Users", value: "Railway Porters (Coolies)" },
      { label: "Key Hardware", value: "Dual-Use Digital Scale" },
      { label: "Ergonomic Gear", value: "Vest + Head Ring Pad" }
    ],
    gallery: [
      {
        src: "assets/img/pdf_img_09_oid69_473x1024.png",
        caption: "Component breakdown: cushioned head-mounted pad, breathable load-bearing vest, and clip-on digital scale.",
        cropTall: true
      },
      {
        src: "assets/img/pdf_img_10_oid71_1152x733.png",
        caption: "Complete portable kit packed in illustrated canvas pouch atop traditional red gamcha textile."
      }
    ]
  },
  {
    id: "ngo-volunteer-app",
    index: "03",
    title: "Volunteer Retention App",
    subtitle: "LinkedIn-Integrated Digital Ecosystem for NGOs",
    discipline: "ux",
    disciplineLabel: "UX & Web",
    year: "2025",
    client: "Social Sector UX Research",
    role: "UX Research, Information Architecture, UI Design",
    tools: ["Figma", "User Interviews", "Design Systems"],
    cover: "assets/img/pdf_img_11_oid74_211x827.png",
    isPortraitMockup: true,
    summary:
      "A digital volunteering platform integrated with LinkedIn that bridges short-term certificate seekers into long-term community contributors through skill-matched tasks, gamified milestones, and CSR funding discovery.",
    problem:
      "Research revealed high volunteer turnover as the root operational bottleneck for NGOs — causing inconsistent educational delivery, constant onboarding overhead, and shallow extrinsic motivation.",
    solution:
      "Designed a unified mobile experience featuring LinkedIn-synced skill profiles, structured training modules, verified volunteer-hour tracking with leaderboards, community photo feeds, and transparent CSR investment cards.",
    metrics: [
      { label: "Core Integration", value: "LinkedIn Profile Sync" },
      { label: "Retention Loop", value: "Hours + Ranks + Mentors" },
      { label: "Modules", value: "Volunteering, NGO Ops, CSR" }
    ],
    gallery: [
      {
        src: "assets/img/pdf_img_14_oid78_296x645.png",
        caption: "LinkedIn-integrated volunteer onboarding with location, availability, skills, and interest matching.",
        isPhone: true
      },
      {
        src: "assets/img/pdf_img_13_oid77_277x621.png",
        caption: "NGO Funding & CSR discovery feed highlighting verified foundations across Pune and Ratnagiri.",
        isPhone: true
      },
      {
        src: "assets/img/pdf_img_12_oid76_284x619.png",
        caption: "NGO Management workspace with live field activity documentation and community gallery.",
        isPhone: true
      },
      {
        src: "assets/img/pdf_img_11_oid74_211x827.png",
        caption: "Gamified impact tracker: 124 verified volunteer hours, certificates, and community leaderboard.",
        isPhone: true
      }
    ]
  },
  {
    id: "hexagonal-festive-box",
    index: "04",
    title: "21-Item Hexagonal Box",
    subtitle: "Structural Festive Packaging & CAD Die-Lines",
    discipline: "packaging",
    disciplineLabel: "Packaging & CAD",
    year: "2026",
    client: "Festive Packaging Commission",
    role: "Structural Engineer, Die-Line Designer, Prototyper",
    tools: ["Autodesk Fusion 360", "AutoCAD", "Greyboard Prototyping", "Framer FoldHero"],
    cover: "assets/img/hexagonal-box-prototype.jpg",
    summary:
      "Engineered a custom 21-item hexagonal festive gift box from initial form and material exploration through hand-cut greyboard mockups to production-ready CAD die-lines.",
    problem:
      "Standard rectangular mithai and gift assortments waste interior corner volume and lack unboxing drama when presenting 21 distinct festive items.",
    solution:
      "Developed a radial hexagonal geometry whose six side walls fold upward around a central tray, locked by a precision-fitted lid — minimizing material waste while turning the unboxing sequence into a radial reveal.",
    metrics: [
      { label: "Capacity", value: "21 Modular Items" },
      { label: "Geometry", value: "6-Sided Hexagonal Tray" },
      { label: "Deliverables", value: "CAD Die-Lines + Greyboard" }
    ],
    interactiveDemo: "hex-fold",
    gallery: [
      {
        src: "assets/img/hexagonal-box-prototype.jpg",
        caption: "Physical prototype of the 21-item hexagonal festive box system: tall hexagonal outer sleeve, 21 modular triangular prism inserts, hexagonal tray & lid, and diya accent."
      }
    ]
  },
  {
    id: "wmnc-configurator",
    index: "05",
    title: "WMNC Box Configurator",
    subtitle: "Exhibition UX for Hyderabad Mithai & Namkeen Expo",
    discipline: "ux",
    disciplineLabel: "UX & Web",
    year: "2026",
    client: "World Mithai & Namkeen Convention & Expo (WMNC)",
    role: "Exhibition UX Designer, Interactive Prototyper",
    tools: ["v0", "Framer", "Figma", "React"],
    cover: "interactive:configurator",
    summary:
      "Designed and shipped an interactive digital box configurator deployed at the Hyderabad World Mithai & Namkeen Convention & Expo (WMNC) to capture client preferences live on the booth floor.",
    problem:
      "Trade-show visitors struggled to visualize custom packaging variations across box geometries, item counts, and festive themes using static printed catalogs.",
    solution:
      "Built a fast, booth-ready interactive configurator in v0 and Framer allowing prospective clients to switch geometry, sizing, finish, and festive palette in seconds while capturing structured spec briefs.",
    metrics: [
      { label: "Venue", value: "WMNC Hyderabad" },
      { label: "Stack", value: "v0 + Framer" },
      { label: "Purpose", value: "Live Client Spec Capture" }
    ],
    interactiveDemo: "box-configurator",
    gallery: []
  },
  {
    id: "architectural-3d-viz",
    index: "06",
    title: "Spatial 3D Visualization",
    subtitle: "Architectural & Interior Renders",
    discipline: "3d",
    disciplineLabel: "3D Visuals",
    year: "2025",
    client: "Mentorship under Hendrich Joseph Lowden",
    role: "3D Visualizer, Lighting & Material Artist",
    tools: ["SketchUp", "Blender", "Photoshop"],
    cover: "interactive:spatial-3d",
    summary:
      "Produced photorealistic architectural and interior 3D renders under the mentorship of Hendrich Joseph Lowden, translating technical spatial layouts into atmospheric, client-ready presentations.",
    problem:
      "2D floor plans and CAD elevations rarely communicate material warmth, natural daylighting, and spatial proportion to non-technical stakeholders.",
    solution:
      "Built detailed 3D interior volumes in SketchUp with calibrated camera framing, material shaders, and daylight studies to bridge technical drawings and client sign-off.",
    metrics: [
      { label: "Mentor", value: "Hendrich Joseph Lowden" },
      { label: "Primary Tool", value: "SketchUp + Lighting" },
      { label: "Output", value: "Client-Ready Presentations" }
    ],
    interactiveDemo: "spatial-wireframe",
    gallery: []
  }
];

export const SKILLS = {
  "3D & Technical": ["Autodesk Fusion 360", "AutoCAD", "SketchUp", "Blender"],
  "UI/UX & Web": ["Figma", "Framer", "v0", "Interactive Prototyping"],
  "Visual Design": ["Photoshop", "Canva", "Art Direction", "Print Layout"],
  "Craft & Stage": [
    "Greyboard Prototyping",
    "Die-Line Development",
    "Scriptwriting",
    "Public Speaking",
    "Crowd Management"
  ]
};

export const EDUCATION = [
  {
    period: "2023 – 2027",
    institution: "MIT-WPU School of Design",
    location: "Pune, India",
    focus: "B.Des in Product Design (Pursuing)",
    description:
      "Spent in workshops and design studios turning sketches into usable physical products, structural packaging, CAD assemblies, and human-centered digital systems."
  },
  {
    period: "2009 – 2023",
    institution: "The Shishukunj International School",
    location: "Indore, India",
    focus: "Science & Mathematics",
    description:
      "Built a foundation in 'learning by doing' — pairing analytical problem-solving with curiosity across science, design, MUN debating, and varsity basketball."
  }
];

export const LEADERSHIP = [
  {
    role: "Head of UX Pavilion — Design Expo 2026",
    detail:
      "Led curation and execution of the UX Pavilion, managing student showcases and designing the physical spatial flow of the visitor experience."
  },
  {
    role: "Lead Emcee & Event Anchor",
    detail:
      "Hosted multiple large-scale college events; authored stage scripts, held crowd energy under live pressure, and managed stage transitions."
  },
  {
    role: "Model United Nations (MUN)",
    detail:
      "Represented committees across multiple MUN conferences, sharpening structured argumentation and rapid policy synthesis."
  },
  {
    role: "Competitive Basketball",
    detail:
      "Played in inter-school and college tournaments, bringing team coordination and resilience into studio sprints."
  }
];
