const projects = [
  {
    slug: "mhaevaa-luxury-apartments",
    title: "Mhaevaa Luxury Apartments",
    type: "Residential development",
    category: "Architecture",
    location: "Chennai, India",
    image: "/assets/images/mhaevaa.jpg",
    description:
      "A high-rise residential concept shaped by the layered logic of a phoenix feather. Horizontal living plates, planted terraces and a porous envelope bring daylight, ventilation and a sense of continuity into a dense urban site.",
    approach:
      "The concept translates feather-like layers into horizontal plates and planted terraces. Daylight, cross-ventilation and outdoor space shape the building’s identity as much as its silhouette.",
    highlights: ["Biophilic design", "Layered living", "Climate responsive", "Green terraces"],
    facts: [
      ["Site area", "8.46 acres"],
      ["Building height", "50 m"],
      ["FSI", "4.87"],
      ["Homes", "3 & 4 bedroom duplex apartments"]
    ]
  },
  {
    slug: "bamboo-hotel",
    title: "Bamboo Hotel",
    type: "Hospitality · Bar & restaurant",
    category: "Interiors",
    location: "Mumbai, India",
    image: "/assets/images/bamboo-hotel.jpg",
    description:
      "A hospitality destination that pairs natural materials with contemporary detailing. The bar and restaurant are planned as warm, welcoming places for dining, conversation and a slower pace.",
    approach:
      "A bamboo-inspired structural language sets the tone for the bar, lounge and restaurant. Clear zoning supports service while warm finishes and soft light encourage guests to stay.",
    highlights: ["Bamboo-inspired structure", "Social spaces", "Natural materials", "Soft lighting"],
    facts: [
      ["Project type", "Hospitality"],
      ["Scope", "Planning, sections & elevation"],
      ["Spaces", "Bar, lounge and restaurant"],
      ["Software", "AutoCAD, SketchUp, Lumion"]
    ]
  },
  {
    slug: "bus-terminal",
    title: "Bus Terminal",
    type: "Public infrastructure",
    category: "Architecture",
    location: "Chennai, Tamil Nadu, India",
    image: "/assets/images/bus-terminal.jpg",
    description:
      "A civic transport hub organized around clear movement. Separate bus, pedestrian and service routes reduce conflict while a fluid roof form gives the terminal a recognizable public identity.",
    approach:
      "Passenger movement is the starting point: bus, pedestrian and service routes follow a clear hierarchy, with legible entry and exit paths across the terminal.",
    highlights: ["Clear passenger flow", "Separated service routes", "Climate aware planning", "Public realm"],
    facts: [
      ["Site area", "8 acres"],
      ["Plot coverage", "1.8 acres"],
      ["Building height", "15 m"],
      ["Scope", "Planning, design, sections & elevation"]
    ]
  },
  {
    slug: "sheva-bharathi-campus",
    title: "Sheva Bharathi Educational Campus",
    type: "Institutional · Exterior visualization",
    category: "Visualization",
    location: "Mangaluru, Karnataka, India",
    image: "/assets/images/sheva-campus.jpg",
    description:
      "A climate-responsive campus for learning, shaped around a central courtyard. Regional roof forms, shaded circulation and a warm material palette support a connected, human-scale environment.",
    approach:
      "Courtyard planning brings light and air into the campus. Sloped roofs, exposed brick and shaded circulation connect a regional architectural language to the daily experience of learning.",
    highlights: ["Courtyard planning", "Regional roof language", "Natural ventilation", "Exposed brick & tile"],
    facts: [
      ["Client", "Infosys Foundation"],
      ["Scope", "3D visualization & exterior development"],
      ["Design focus", "Institutional architecture"],
      ["Setting", "Tropical, courtyard-led campus"]
    ]
  },
  {
    slug: "welcome-group-hotel-school",
    title: "Welcome Group Graduate School of Hotel Administration",
    type: "Hospitality · Learning environment",
    category: "Interiors",
    location: "Manipal, Karnataka, India",
    image: "/assets/images/welcome-group-hotel-school.jpg",
    description:
      "A hospitality learning environment where teaching, service and social life meet. The bar and dining spaces use warm timber, layered lighting and clear circulation to support practical learning and memorable guest experiences.",
    approach:
      "Training and hospitality share a warm interior vocabulary. The bar and dining arrangement supports hands-on learning while making room for gathering, service and guest experience.",
    highlights: ["Learning by doing", "Bar & dining experience", "Warm material palette", "Flexible social spaces"],
    facts: [
      ["Client", "Manipal Groups"],
      ["Scope", "Bar & restaurant interior design"],
      ["Spaces", "Training bar, dining and lounge"],
      ["Design intent", "Hospitality, learning and interaction"]
    ]
  },
  {
    slug: "abu-dhabi-office",
    title: "Office Building — Abu Dhabi",
    type: "Workplace · 3D modelling & visualization",
    category: "Visualization",
    location: "Abu Dhabi, UAE",
    image: "/assets/images/abu-dhabi-office.jpg",
    description:
      "A high-density office study built from modular floor plates and integrated service cores. The visual development communicates vertical organization, circulation and the relationship between shared and focused work.",
    approach:
      "A central service core and stacked workplace plates make the building’s vertical organization easy to read. The visualization brings circulation, meeting areas and office floors into one coordinated view.",
    highlights: ["Modular floor plates", "Central service core", "Flexible workplace zones", "Revit visualization"],
    facts: [
      ["Client", "Private development"],
      ["Site area", "10,000 sq m"],
      ["Built-up area", "24,000 sq m"],
      ["Scope", "3D modelling & interior visualization"]
    ]
  },
  {
    slug: "manipal-office-canteen",
    title: "Manipal Group — Office Canteen",
    type: "Corporate interior · Bar & dining",
    category: "Interiors",
    location: "London, United Kingdom",
    image: "/assets/images/manipal-canteen.jpg",
    gallery: [
      {
        image: "/assets/images/manipal-canteen-view-02.jpg",
        alt: "Dining area and planted feature wall in the Manipal Group office canteen",
        caption: "Dining area and planted feature wall"
      },
      {
        image: "/assets/images/manipal-canteen-view-03.jpg",
        alt: "Second view of the Manipal Group office canteen with a dining counter and lounge seating",
        caption: "Dining counter and informal lounge"
      }
    ],
    description:
      "A lively workplace canteen designed to make everyday dining feel restorative. A linear dining spine, planted feature wall and tactile finishes bring energy and warmth to the shared space.",
    approach:
      "A linear dining spine organizes the shared room. Planting, timber, textured finishes and controlled lighting bring a softer, more restorative atmosphere to the workday.",
    highlights: ["Linear dining layout", "Green feature wall", "Layered lighting", "Flexible lounge seating"],
    facts: [
      ["Project type", "Corporate office canteen"],
      ["Scope", "Interior design development & 3D visualization"],
      ["Experience", "Bar, dining and informal lounge"],
      ["Design intent", "Comfort, interaction and wellbeing"]
    ]
  },
  {
    slug: "private-residence-oxford",
    title: "Private Residence — Master Bedroom",
    type: "Residential interior",
    category: "Interiors",
    location: "Oxford, United Kingdom",
    image: "/assets/images/oxford-bedroom.jpg",
    gallery: [
      {
        image: "/assets/images/oxford-bedroom-suite-01.jpg",
        alt: "Seating and dressing area within the Oxford private residence",
        caption: "Dressing and seating area"
      },
      {
        image: "/assets/images/oxford-bedroom-suite-02.jpg",
        alt: "Marble shower and vanity in the Oxford private residence",
        caption: "Marble shower and vanity"
      },
      {
        image: "/assets/images/oxford-bedroom-suite-03.jpg",
        alt: "Bathroom and fitted wardrobe detailing in the Oxford private residence",
        caption: "Bathroom and wardrobe detailing"
      }
    ],
    description:
      "A soft contemporary retreat with layered neutrals, a sculpted upholstered headboard and quiet, integrated lighting. The room balances tailored detail with a relaxed, personal atmosphere.",
    approach:
      "The upholstered headboard provides a calm focal point, while custom dressing, warm finishes and layered light give the room both everyday function and a quieter mood.",
    highlights: ["Soft contemporary", "Custom dressing", "Layered lighting", "Warm natural finishes"],
    facts: [
      ["Project type", "Private residential"],
      ["Focus", "Master bedroom"],
      ["Scope", "Interior design & visualization"],
      ["Mood", "Elegant, warm and inviting"]
    ]
  },
  {
    slug: "yakshagana-kalaranga",
    title: "Yakshagana Kalaranga",
    type: "Cultural building",
    category: "Architecture",
    location: "Manipal, Karnataka, India",
    image: "/assets/images/yakshagana-kalaranga.jpg",
    description:
      "A cultural venue planned around performance and gathering. Clear public-to-performance sequences, legible circulation and a strong civic presence support the building's role as a place for shared cultural life.",
    approach:
      "The planning organizes public and performance spaces around clear circulation. Sections and layouts were developed to understand how the venue could support both events and everyday gathering.",
    highlights: ["Performance-led planning", "Public gathering", "Clear circulation", "Cultural identity"],
    facts: [
      ["Client", "Manipal Groups"],
      ["Project type", "Cultural building"],
      ["Area", "18,000 sq ft"],
      ["Status", "Ongoing"]
    ]
  },
  {
    slug: "jayadeva-project",
    title: "Jayadeva Project",
    type: "Residential building",
    category: "Architecture",
    location: "Bangalore, Karnataka, India",
    image: "/assets/images/jayadeva-project.jpg",
    description:
      "A residential project developed through coordinated plans, sections and working drawings. The documentation focuses on buildable detail, clear dimensions and practical coordination across the design.",
    approach:
      "The drawing set moves from floor plans to sections and construction details, keeping dimensions and assembly information clear for coordination and delivery.",
    highlights: ["Working drawings", "Plan coordination", "Sections & details", "Construction clarity"],
    facts: [
      ["Client", "Deviprasad"],
      ["Project type", "Residential building"],
      ["Scope", "Detail plan, working drawings & sections"],
      ["Status", "Completed drawings"]
    ]
  },
  {
    slug: "mep-joinery-detailing",
    title: "MEP + Joinery Detailing",
    type: "Interior detailing",
    category: "Interiors",
    location: "Sharjah, UAE",
    image: "/assets/images/joinery-detailing.jpg",
    description:
      "A custom storage and work unit that brings open shelving, concealed services and a generous work surface into one carefully coordinated joinery element.",
    approach:
      "Storage, open shelves and the work counter are resolved as a single joinery composition. Coordination keeps services integrated and the working surface uncluttered.",
    highlights: ["Custom storage", "Integrated work counter", "Concealed services", "MEP coordination"],
    facts: [
      ["Project type", "Interior detailing"],
      ["Scope", "MEP coordination & joinery design"],
      ["Focus", "Storage and work unit"],
      ["Location", "Sharjah, UAE"]
    ]
  },
  {
    slug: "private-residence-jeddah",
    title: "Private Residence — Master Bedroom",
    type: "Residential interior",
    category: "Interiors",
    location: "Jeddah, Saudi Arabia",
    image: "/assets/images/jeddah-bedroom.jpg",
    gallery: [
      {
        image: "/assets/images/jeddah-bedroom-view-02.jpg",
        alt: "Front view of the Jeddah master bedroom with classical wall mouldings",
        caption: "Master bedroom and decorative wall detailing"
      },
      {
        image: "/assets/images/jeddah-bedroom-view-03.jpg",
        alt: "Alternate view of the Jeddah master bedroom with layered curtains",
        caption: "Alternate bedroom view"
      }
    ],
    description:
      "A refined bedroom with classical wall mouldings, a sculpted headboard and a restrained palette of soft stone, warm metal and layered textiles.",
    approach:
      "Decorative mouldings and a tufted headboard frame the bed, with soft lighting, curtains and tailored dressing adding comfort without losing the room’s sense of balance.",
    highlights: ["Decorative wall detailing", "Upholstered headboard", "Soft layered light", "Textured materials"],
    facts: [
      ["Project type", "Private residential"],
      ["Focus", "Master bedroom"],
      ["Scope", "Interior design & 3D visualization"],
      ["Mood", "Soft contemporary and elegant"]
    ]
  },
  {
    slug: "jeddah-residence-interiors",
    title: "Private Residence — Kitchen & Bathroom",
    type: "Residential interior · 3D visualization",
    category: "Interiors",
    location: "Jeddah, Saudi Arabia",
    image: "/assets/images/jeddah-residential-kitchen.jpg",
    gallery: [
      {
        image: "/assets/images/jeddah-residential-bathroom.jpg",
        alt: "Stone-finished bathroom with a walk-in shower and timber vanity in the Jeddah residence",
        caption: "Bathroom with walk-in shower and timber vanity"
      }
    ],
    description:
      "A bright residential kitchen with tailored white cabinetry, a marble island and warm metallic details, paired with a calm, stone-finished bathroom.",
    approach:
      "Custom cabinetry and a central island organize the kitchen, while a restrained palette and natural light carry through to the adjoining bathroom.",
    highlights: ["Custom kitchen cabinetry", "Marble island", "Natural daylight", "Stone-finished bathroom"],
    facts: [
      ["Project type", "Private residential"],
      ["Scope", "Interior design & 3D visualization"],
      ["Spaces", "Kitchen and bathroom"],
      ["Location", "Jeddah, Saudi Arabia"]
    ]
  },
  {
    slug: "rehabilitation-social-integration-center",
    title: "Rehabilitation & Social Integration Center",
    type: "Academic · Wellness",
    category: "Academic",
    location: "Coventry, United Kingdom",
    image: "/assets/images/rehabilitation-center.jpg",
    description:
      "A therapeutic environment designed to support healing and social reintegration. A clear spatial hierarchy, planted courtyards and daylight connect private recovery with shared community life.",
    approach:
      "Public, therapy and private zones are layered around garden spaces. Daylight, natural ventilation and a therapeutic landscape help connect recovery with community while preserving quieter areas.",
    highlights: ["Healing landscape", "Biophilic design", "Natural light & ventilation", "Rainwater harvesting"],
    facts: [
      ["Institution", "Coventry University"],
      ["Academic year", "2023–2024"],
      ["Site / built area", "8,400 / 5,200 sq m"],
      ["Use", "Rehabilitation & wellness"]
    ]
  },
  {
    slug: "the-echo",
    title: "The Echo — A Home for Unheard Voices",
    type: "Academic · Cultural & community",
    category: "Academic",
    location: "Coventry, United Kingdom",
    image: "/assets/images/the-echo.jpg",
    description:
      "A refuge for storytelling, learning and healing. A garden-led plan moves from public gathering toward quieter, protected spaces, using landscape and daylight to make room for safety, dignity and belonging.",
    approach:
      "A sequence from shared gardens to quieter rooms gives people choices in how they gather, reflect or retreat. Landscape and daylight help make the center feel welcoming without losing privacy.",
    highlights: ["Refuge and belonging", "Storytelling spaces", "Community garden", "Daylight-led planning"],
    facts: [
      ["Institution", "Coventry University"],
      ["Academic year", "2023–2024"],
      ["Project type", "Cultural & community centre"],
      ["Focus", "Refuge, storytelling and healing"]
    ]
  },
  {
    slug: "iisc-competition-project",
    title: "IISc Competition Project",
    type: "Competition · Learning environments",
    category: "Competition",
    location: "Indian Institute of Science, Bengaluru",
    image: "/assets/images/iisc-competition.jpg",
    description:
      "A campus proposal for sustainable, biophilic learning. A clear movement spine links collaborative spaces while landscape, climate-responsive planning and tactile materials keep the design rooted in its setting.",
    approach:
      "A central movement spine connects the learning spaces and shared commons. Courtyards, planting and climate analysis guide a campus that brings nature into everyday learning.",
    highlights: ["Biophilic campus", "Learning commons", "Climate analysis", "Landscape integration"],
    facts: [
      ["Client", "Tata Groups"],
      ["Location", "Indian Institute of Science, Bengaluru"],
      ["Scope", "Concept, zoning, climate analysis & planning"],
      ["Design focus", "Sustainable learning environments"]
    ]
  }
];

module.exports = projects;
