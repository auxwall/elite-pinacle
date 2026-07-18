export interface Service {
  id: number;
  name: string;
  category: 'interior' | 'exterior' | 'mep' | 'maintenance';
  image: string;
  description: string;
  pdfPage: number;
}

export const servicesData: Service[] = [
  {
    id: 1,
    name: "Full Interior Fitout Works",
    category: "interior",
    image: "/extracted_images/page_6_img_1.jpeg",
    description: "Complete turnkey fit-out solutions for residential, commercial, and hospitality spaces, delivered with precision craftsmanship and premium finishes.",
    pdfPage: 6
  },
  {
    id: 2,
    name: "Interior Design",
    category: "interior",
    image: "/extracted_images/page_7_img_2.png",
    description: "Exceptional concept designs and space layouts tailored to reflect unique brand identities and luxurious residential lifestyles.",
    pdfPage: 7
  },
  {
    id: 3,
    name: "3D Visualizers",
    category: "interior",
    image: "/extracted_images/page_8_img_2.jpeg",
    description: "Photorealistic 3D rendering and walkthrough animations that allow clients to fully experience designs before construction begins.",
    pdfPage: 8
  },
  {
    id: 4,
    name: "Architectural Designs",
    category: "interior",
    image: "/extracted_images/page_9_img_1.jpeg",
    description: "Innovative, functional, and sustainable architectural plans complying with UAE municipal regulations and building codes.",
    pdfPage: 9
  },
  {
    id: 5,
    name: "Rope Access Jobs",
    category: "exterior",
    image: "/extracted_images/page_10_img_1.jpeg",
    description: "High-elevation painting, maintenance, and structural inspection solutions carried out by IRATA-certified rope access specialists.",
    pdfPage: 10
  },
  {
    id: 6,
    name: "Shipping, Marine & Offshore Jobs",
    category: "maintenance",
    image: "/extracted_images/page_11_img_1.jpeg",
    description: "Specialized maintenance, steel welding, coating, and repairs for marine vessels, shipping docks, and offshore platforms.",
    pdfPage: 11
  },
  {
    id: 7,
    name: "Facade Glass Cleaning",
    category: "exterior",
    image: "/extracted_images/page_12_img_1.jpeg",
    description: "Professional high-rise window and glass facade cleaning services utilizing advanced rope access and cradle systems.",
    pdfPage: 12
  },
  {
    id: 8,
    name: "Internal & External Building Painting",
    category: "exterior",
    image: "/extracted_images/page_13_img_1.jpeg",
    description: "Premium wall coatings and weather-resistant paint finishes for villa communities, commercial complexes, and high-rise buildings.",
    pdfPage: 13
  },
  {
    id: 9,
    name: "Curtain Walls Installation & Glass Works",
    category: "exterior",
    image: "/extracted_images/page_14_img_1.jpeg",
    description: "Engineering and installation of structural glass curtain walls, double-glazed panels, and modern frameless glass installations.",
    pdfPage: 14
  },
  {
    id: 10,
    name: "Aluminium Cladding (ACP)",
    category: "exterior",
    image: "/extracted_images/page_15_img_1.png",
    description: "Installation of weather-proof and fire-rated Aluminium Composite Panels (ACP) for building facades, offering modern aesthetics and insulation.",
    pdfPage: 15
  },
  {
    id: 11,
    name: "Water Proofing",
    category: "exterior",
    image: "/extracted_images/page_16_img_1.jpeg",
    description: "Advanced roof, wet area, basement, and foundation waterproofing membranes and chemical injection treatments preventing leaks.",
    pdfPage: 16
  },
  {
    id: 12,
    name: "Interlocks",
    category: "exterior",
    image: "/extracted_images/page_17_img_1.jpeg",
    description: "Creative design and layout of concrete paving interlocks for driveways, parks, pathways, and commercial plaza landscapes.",
    pdfPage: 17
  },
  {
    id: 13,
    name: "MEP Works (Mechanical, Electrical, Plumbing)",
    category: "mep",
    image: "/extracted_images/page_18_img_2.png",
    description: "Integrated mechanical, electrical, and plumbing engineering services, including cables routing, switchgear, and sanitary systems.",
    pdfPage: 18
  },
  {
    id: 14,
    name: "Air Conditioning Works (HVAC)",
    category: "mep",
    image: "/extracted_images/page_19_img_2.png",
    description: "Comprehensive heating, ventilation, and air conditioning installation, duct fabrication, chiller maintenance, and cooling system commissions.",
    pdfPage: 19
  },
  {
    id: 15,
    name: "Joinery",
    category: "interior",
    image: "/extracted_images/page_20_img_1.jpeg",
    description: "Bespoke woodwork, customized cabinets, premium wooden doors, wardrobes, and high-quality timber cladding crafted in local workshops.",
    pdfPage: 20
  },
  {
    id: 16,
    name: "Welding",
    category: "interior",
    image: "/extracted_images/page_21_img_1.jpeg",
    description: "Precision structural steel fabrication, metal joinery, decorative wrought iron works, and heavy duty industrial welding services.",
    pdfPage: 21
  },
  {
    id: 17,
    name: "Plastering",
    category: "interior",
    image: "/extracted_images/page_22_img_1.jpeg",
    description: "Professional internal plastering and external rendering, ensuring perfectly level walls and smooth surfaces ready for painting.",
    pdfPage: 22
  },
  {
    id: 18,
    name: "Deep Cleaning",
    category: "maintenance",
    image: "/extracted_images/page_23_img_1.jpeg",
    description: "Thorough post-construction cleaning, villa sanitization, and specialized deep cleaning for commercial offices and spaces.",
    pdfPage: 23
  },
  {
    id: 19,
    name: "Lighting",
    category: "interior",
    image: "/extracted_images/page_24_img_1.jpeg",
    description: "Architectural lighting design and smart home light controls integration, enhancing the visual appeal and ambiance of spaces.",
    pdfPage: 24
  },
  {
    id: 20,
    name: "Swimming Pool",
    category: "mep",
    image: "/extracted_images/page_25_img_1.jpeg",
    description: "Design, concrete construction, tiling, filtration system installation, and landscaping for luxury residential and commercial swimming pools.",
    pdfPage: 25
  },
  {
    id: 21,
    name: "Sauna",
    category: "mep",
    image: "/extracted_images/page_26_img_1.png",
    description: "Installation of custom premium pine/hemlock wooden saunas, heating stoves, and wellness accessories for homes and spas.",
    pdfPage: 26
  },
  {
    id: 22,
    name: "Steam Room",
    category: "mep",
    image: "/extracted_images/page_27_img_1.png",
    description: "Design and execution of tiled steam rooms with premium steam generators, glass doors, and ergonomic seating options.",
    pdfPage: 27
  },
  {
    id: 23,
    name: "Jacuzzi",
    category: "mep",
    image: "/extracted_images/page_28_img_1.png",
    description: "Installation of built-in and free-standing luxury hot tubs and whirlpool systems, complete with jets and thermostatic controls.",
    pdfPage: 28
  },
  {
    id: 24,
    name: "Fencing",
    category: "exterior",
    image: "/extracted_images/page_29_img_1.png",
    description: "Installation of security fences, ornamental boundary walls, steel gates, and modern aluminum/wood horizontal fences.",
    pdfPage: 29
  },
  {
    id: 25,
    name: "Garbage Chute Maintenance",
    category: "maintenance",
    image: "/extracted_images/page_30_img_1.png",
    description: "Comprehensive inspection, high-pressure washing, mechanical repair, and odor control sanitization for high-rise garbage chutes.",
    pdfPage: 30
  },
  {
    id: 26,
    name: "Hydraulic Compactors",
    category: "maintenance",
    image: "/extracted_images/page_31_img_1.png",
    description: "Supply, installation, and preventive maintenance of heavy-duty hydraulic waste compactors for commercial malls and residential buildings.",
    pdfPage: 31
  },
  {
    id: 27,
    name: "Garbage Trolley",
    category: "maintenance",
    image: "/extracted_images/page_32_img_1.png",
    description: "Supply of standard and heavy-duty steel and HDPE waste trolleys of different volumes and capacities for waste management.",
    pdfPage: 32
  },
  {
    id: 28,
    name: "Garbage Hopper Door",
    category: "maintenance",
    image: "/extracted_images/page_33_img_1.png",
    description: "Installation, adjustment, and replacement of fire-rated self-closing hopper doors for garbage and linen chute intake points.",
    pdfPage: 33
  },
  {
    id: 29,
    name: "Rotating Brush & High Pressure Cleaning",
    category: "maintenance",
    image: "/extracted_images/page_34_img_2.png",
    description: "Mechanical rotating brush cleaning and sanitizing systems designed to restore maximum cleanliness to garbage and laundry chutes.",
    pdfPage: 34
  },
  {
    id: 30,
    name: "Linen Chute Maintenance",
    category: "maintenance",
    image: "/extracted_images/page_35_img_2.png",
    description: "Preventative upkeep, automated washing systems checks, hopper adjustments, and sanitization for hotel/hospital laundry chute systems.",
    pdfPage: 35
  }
];

export const categories = {
  interior: {
    title: "Interior Fit-out & Design",
    desc: "Premium interior planning, custom joinery, photorealistic visualizers, and detailed architectural styling.",
    icon: "🛋️"
  },
  exterior: {
    title: "Building Exterior & Structural",
    desc: "Rope access painting, glass window cleaning, building facades, waterproofing, cladding, and paving.",
    icon: "🏢"
  },
  mep: {
    title: "MEP, HVAC & Leisure Projects",
    desc: "Mechanical, electrical, plumbing systems, custom saunas, steam rooms, pools, and jacuzzis.",
    icon: "⚡"
  },
  maintenance: {
    title: "Maintenance & Waste Utilities",
    desc: "Garbage and linen chute sanitizing, compactors, shipping/offshore services, and deep post-construction cleaning.",
    icon: "🔧"
  }
};
