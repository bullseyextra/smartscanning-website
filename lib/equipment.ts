export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type SpecGroup = {
  title: string;
  items: string[];
};

export const equipmentGroups = [
  {
    id: "concrete-gpr-scanners",
    title: "Handheld GPR Scanners",
    description:
      "Handheld and compact systems for concrete: rebar, post-tension ducts, voids, live wires, and concrete thickness.",
  },
  {
    id: "subsurface-utility-mapping-gpr",
    title: "Subsurface / Utility Mapping GPR",
    description:
      "Cart-based systems for underground utilities, pavements, bridges, and large-area mapping.",
  },
  {
    id: "ultrasonic-acoustic-testing",
    title: "Ultrasonic & Acoustic Testing (Pundit)",
    description:
      "Pulse-echo and impact-based systems for defects, concrete thickness, and pile integrity.",
  },
  {
    id: "rebar-cover-meters",
    title: "Rebar & Cover Meters",
    description:
      "Electromagnetic cover meters for rebar location, cover depth, and diameter.",
  },
] as const;

export type EquipmentGroupTitle = (typeof equipmentGroups)[number]["title"];

export type Equipment = {
  slug: string;
  name: string;
  category: EquipmentGroupTitle;
  group: EquipmentGroupTitle;
  summary: string;
  metaDescription: string;
  paragraphs: string[];
  highlights: string[];
  specs: SpecGroup[];
  applications?: string[];
  images: GalleryImage[];
  rental: boolean;
  sale: boolean;
};

export const equipment: Equipment[] = [
  {
    slug: "gp8000",
    name: "GP8000",
    category: "Handheld GPR Scanners",
    group: "Handheld GPR Scanners",
    summary:
      "Portable concrete GPR for inspections and structural imaging with stepped-frequency continuous-wave radar.",
    metaDescription:
      "Rent or buy the Proceq GP8000 concrete GPR from Smart Scanning Canada. Stepped frequency continuous wave radar, up to 150 cm penetration, for rebar, cables, and slab imaging.",
    paragraphs: [
      "The GP8000 is a portable concrete GPR. Smart Scanning offers it for faster concrete inspections and structural imaging with stepped frequency continuous wave ground penetrating radar.",
      "It is a single probe with deep penetration and fine resolution in one scan, a straightforward on-screen workflow, and handling suited to slabs, walls, and elevated work. A compatible Apple iPad is the display, using the Proceq GPR app.",
      "Smart Scanning rents and sells the GP8000 across Canada and can walk a crew through setup before the unit goes to site.",
    ],
    highlights: [
      "Deep penetration and resolution in a single GPR probe",
      "User interface aimed at faster concrete assessment",
      "Handling suited to everyday scanning positions",
    ],
    specs: [
      {
        title: "Measurement modes",
        items: [
          "Line scan",
          "Area scan with flexible grid up to 16 m² / 172 ft²",
        ],
      },
      {
        title: "Review and visualization",
        items: [
          "Line scan (B-scan)",
          "A-scan, including envelope",
          "Migrated and non-migrated views",
          "Time-slice view",
          "3D view",
          "Augmented reality",
          "Advanced visualization: time-slice view Pro, 3D, and augmented reality",
        ],
      },
      {
        title: "Technical specifications",
        items: [
          "Radar technology: stepped frequency continuous wave GPR",
          "Modulated frequency range: 200–4000 MHz",
          "Penetration depth: up to 150 cm / 60 in",
          "Battery: flight-safe, removable pack, 8× AA (NiMH)",
          "Dimensions: 22.1 × 18 × 14 cm / 8.7 × 7.1 × 5.5 in",
          "Weight: 1.5 kg / 3.3 lb, excluding the battery pack",
          "Ground clearance: 0.8 cm / 0.32 in",
          "Display: compatible Apple iPad",
        ],
      },
    ],
    applications: [
      "Rebar mapping before drilling, coring, or cutting",
      "Post-tension cable location",
      "Embedded conduit and live-wire checks",
      "Slab and structural concrete imaging",
    ],
    images: [
      {
        src: "/images/gp8000.png",
        alt: "Proceq GP8000 handheld concrete GPR with its four-wheel encoder and a separate battery pack",
        width: 848,
        height: 828,
      },
      {
        src: "/images/gp8000-field.jpg",
        alt: "Technician scanning a concrete floor with a Proceq GP8000 while an iPad shows the live GPR app",
        width: 1400,
        height: 1050,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "gp8000-lite",
    name: "GP8000 Lite",
    category: "Handheld GPR Scanners",
    group: "Handheld GPR Scanners",
    summary:
      "A simpler concrete scanner for fast detection of rebar, live wires, and other objects.",
    metaDescription:
      "Rent or buy the Proceq GP8000 Lite concrete scanner in Canada. Line and small area scans for rebar, live wires, and other objects, with 80 cm penetration.",
    paragraphs: [
      "The GP8000 Lite is the easy-to-use concrete scanner in the GP8000 family, built for fast detection of rebar, live wires, and other objects rather than the full imaging workflow of the GP8000.",
      "It uses the same class of stepped-frequency continuous-wave radar and the same compact probe size, with a shorter published penetration depth and a smaller area-scan limit. Export from the live Smart Scanning sheet is an iPad screenshot.",
      "It is available to rent or buy from Smart Scanning when a crew needs a straightforward concrete check without the larger data set of the full GP8000.",
    ],
    highlights: [
      "Radar penetration and resolution in a compact probe",
      "Interface aimed at faster detection",
      "Comfortable handling across typical scan positions",
    ],
    specs: [
      {
        title: "Measurement modes",
        items: ["Line scan", "Area scan up to 60 cm × 60 cm / 24 in × 24 in"],
      },
      {
        title: "Review modes",
        items: [
          "A-scan, including envelope",
          "Migrated view",
          "Non-migrated view",
          "Time-slice view, basic",
        ],
      },
      {
        title: "Export",
        items: ["iPad screenshot"],
      },
      {
        title: "Technical specifications",
        items: [
          "Radar technology: stepped frequency continuous wave GPR",
          "Modulated frequency range: 200–4000 MHz",
          "Penetration depth: 80 cm / 31.5 in",
          "Battery: flight-safe, removable pack, 8× AA (NiMH)",
          "Dimensions: 22.1 × 18 × 14 cm / 8.7 × 7.1 × 5.5 in",
          "Weight: 1.5 kg / 3.3 lb, excluding the battery pack",
        ],
      },
    ],
    images: [
      {
        src: "/images/gp8000-lite.png",
        alt: "Proceq GP8000 Lite concrete GPR, a white handheld probe with a green wheel carriage",
        width: 844,
        height: 809,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "gp8100",
    name: "GP8100",
    category: "Handheld GPR Scanners",
    group: "Handheld GPR Scanners",
    summary:
      "Portable concrete GPR array for quick object detection and dense data collection in one pass.",
    metaDescription:
      "Rent or buy the Proceq GP8100 concrete GPR array from Smart Scanning Canada. Wide superline scans, 400–4000 MHz, and area scans up to 100 m².",
    paragraphs: [
      "The GP8100 is a portable concrete GPR array for crews who need to cover width quickly and still collect dense data. Smart Scanning describes it as a highly productive unit for object detection and superior data collection.",
      "A superline scan shows objects across the array in one view, so a single pass can replace several overlapping lines. Area scans use a flexible grid. The display is a compatible Apple iPad.",
      "Smart Scanning rents and sells the GP8100. Ask Winnipeg for availability before you book a deck, slab, or parking-garage program.",
    ],
    highlights: [
      "Large scan width, high scan rate, and strong penetration for an array of this size",
      "Superline scan view for objects of different sizes",
      "Dense GPR data from one superline pass",
    ],
    specs: [
      {
        title: "Measurement modes",
        items: [
          "Superline scan (1,000 m / 3,281 ft)",
          "Area scan with flexible grid up to 100 m² / 1,076 ft²",
        ],
      },
      {
        title: "Review modes",
        items: [
          "Superline scan",
          "A-scan, including envelope",
          "Migrated and non-migrated views",
          "Split view",
          "Time-slice view, basic",
          "3D view",
          "Augmented reality",
        ],
      },
      {
        title: "Advanced visualization",
        items: ["Time-slice view Pro", "3D view", "Augmented reality"],
      },
      {
        title: "Technical specifications",
        items: [
          "Radar technology: stepped frequency continuous wave GPR",
          "Modulated frequency range: 400–4000 MHz",
          "Penetration depth: 80 cm / 31.5 in",
          "Battery: flight-safe, removable pack, 8× AA (NiMH)",
          "Dimensions: 41.5 × 22.5 × 13.2 cm / 16.3 × 8.9 × 5.2 in",
          "Weight: 3.0 kg / 6.6 lb, excluding the battery pack",
        ],
      },
    ],
    images: [
      {
        src: "/images/gp8100.png",
        alt: "Proceq GP8100 concrete GPR array, a wide white sensor with six wheels",
        width: 867,
        height: 488,
      },
      {
        src: "/images/gp8100-data.jpg",
        alt: "iPad screenshot of a GP8100 superline scan showing six side-by-side radar channels",
        width: 1200,
        height: 883,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "gp8800",
    name: "GP8800",
    category: "Handheld GPR Scanners",
    group: "Handheld GPR Scanners",
    summary:
      "Handheld wireless concrete GPR for inspections in tight spots, using stepped frequency continuous wave radar that fits in the palm of your hand.",
    metaDescription:
      "Rent or buy the Proceq GP8800 handheld concrete GPR in Canada. Wireless stepped frequency continuous wave radar, 400–6000 MHz, 65 cm penetration, for tight and congested concrete.",
    paragraphs: [
      "The GP8800 is a handheld concrete GPR. Screening Eagle describes it as the wireless stepped-frequency continuous-wave instrument for concrete inspection and structural imaging that fits in the palm of your hand.",
      "It is the unit to reach for in tight and congested space: corners, congested slabs, and positions where a larger wheeled probe is awkward. A cross-polarized antenna and a wireless wheel can be reconfigured without tools, including trailing and side-car setups. The display is a compatible Apple iPad, with USB-C tethering available where Wi-Fi is restricted.",
      "Smart Scanning rents and sells the GP8800 across Canada. The published hardware specs below are from Screening Eagle’s GP8800 page, so this listing describes the handheld unit itself.",
    ],
    highlights: [
      "Wireless handheld stepped frequency continuous wave GPR",
      "Built for tight and congested measuring positions",
      "Cross-polarization with a reconfigurable wireless wheel",
    ],
    specs: [
      {
        title: "Measurement modes",
        items: [
          "Line scan",
          "Area scan with flexible grid up to 16 m² / 172 ft²",
        ],
      },
      {
        title: "Review and visualization",
        items: [
          "Line scan (B-scan)",
          "A-scan, including envelope",
          "Migrated and non-migrated views",
          "3D view",
          "Augmented reality",
          "Advanced visualization listed for the platform: time-slice view Pro, 3D view, and augmented reality",
        ],
      },
      {
        title: "Technical specifications",
        items: [
          "Radar technology: stepped frequency continuous wave GPR",
          "Modulated frequency range: 400–6000 MHz",
          "Penetration depth: 65 cm / 25.6 in",
          "Battery options published by Screening Eagle: removable Li-ion pack, and a flight-safe removable pack using 4× AA (NiMH)",
          "Autonomy published by Screening Eagle: Li-ion pack up to 8 h; 4× AA (NiMH) pack up to 2.5 h; power bank (not included) up to 8 h",
          "Dimensions: 8.9 × 8.9 × 7.6 cm / 3.5 × 3.5 × 3 in",
          "Weight: 487 g / 17.2 oz, excluding the battery pack",
          "Ground clearance: 0 cm",
          "Antenna distance to edge: 4.5 cm / 1.77 in",
          "Connections: Wi-Fi, and USB-C to the display unit",
          "Display: compatible Apple iPad (iOS 15 and higher recommended on the current Screening Eagle sheet)",
        ],
      },
    ],
    applications: [
      "Rebar detection and mapping in confined areas",
      "Post-tension cable location",
      "Embedded conduit and utility detection in concrete",
      "Concrete slab assessment",
      "Bridge deck and structural slab inspection",
      "Void detection",
      "Quality control during construction",
    ],
    images: [
      {
        src: "/images/gp8800.png",
        alt: "Proceq GP8800 handheld concrete GPR, a small white sensor with a cross-polarized antenna",
        width: 674,
        height: 624,
      },
      {
        src: "/images/gp8800-alt.png",
        alt: "Proceq GP8800 mounted on an extension pole with a line laser, beside its carry case and tablet",
        width: 893,
        height: 781,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "gs8000",
    name: "GS8000",
    category: "Subsurface / Utility Mapping GPR",
    group: "Subsurface / Utility Mapping GPR",
    summary:
      "Stepped-frequency utility GPR for locating buried utilities and mapping subsurface features in real time.",
    metaDescription:
      "Rent or buy the Proceq GS8000 utility GPR from Smart Scanning Canada. Real-time 2D and 3D subsurface scans for utilities, pavement, and site investigation.",
    paragraphs: [
      "The Proceq GS8000 is a ground penetrating radar for fast subsurface utility detection and mapping. Stepped-frequency radar gives high-resolution imaging for buried utilities, infrastructure condition, and other non-destructive investigations.",
      "Operators scan larger areas while watching the data in real time in the Proceq GPR Subsurface app. The software shows 2D and 3D views so a crew can pick out pipes, conduits, cables, voids, and structural elements without opening the ground.",
      "The cart is used for subsurface utility engineering (SUE), construction investigations, road and pavement work, and infrastructure inspections. The point of the survey is to cut the chance of a utility strike and to give engineers and contractors a clearer picture before they dig.",
      "It is compact enough to deploy for a single job. Smart Scanning rents and sells the GS8000 across Canada.",
    ],
    highlights: [
      "Real-time 2D and 3D imaging in the Proceq GPR Subsurface app",
      "Line, grid, and free-path collection",
      "Used for SUE, pavement, and subsurface mapping",
    ],
    specs: [
      {
        title: "Measurement modes",
        items: ["Line scan", "Grid scan", "Free path"],
      },
      {
        title: "Advanced visualization",
        items: ["Time-slice view Pro", "3D view", "Augmented reality"],
      },
      {
        title: "Applications",
        items: [
          "Subsurface utility locating",
          "Subsurface utility engineering",
          "Road and pavement inspections",
          "Mapping subsurface obstructions",
          "Concrete scanning: voids, conduits, and structural anomalies",
          "Geotechnical surveys: soil layers and underground storage tanks",
          "Archaeological surveys: burial sites, foundations, and buried features",
        ],
      },
    ],
    images: [
      {
        src: "/images/gs8000.png",
        alt: "Proceq GS8000 utility GPR cart with a tablet mount and large survey wheels",
        width: 688,
        height: 786,
      },
      {
        src: "/images/gs8000-in-use.jpg",
        alt: "Technician pushing a Proceq GS8000 along a paved roadside while watching the scan on a tablet",
        width: 1536,
        height: 1152,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "gs9000",
    name: "GS9000 GX1",
    category: "Subsurface / Utility Mapping GPR",
    group: "Subsurface / Utility Mapping GPR",
    summary:
      "50-channel dual-polarization GPR with GNSS for large-area utility, pavement, bridge deck, and concrete surveys.",
    metaDescription:
      "Rent or buy the Proceq GS9000 GX1 in Canada. A 50-channel GPR array with GNSS, 500–3000 MHz, for utilities, bridge decks, and pavement.",
    paragraphs: [
      "The Proceq GS9000 GX1 is a multichannel ground penetrating radar for infrastructure work that covers a lot of ground. A 50-channel, dual-polarization antenna array and stepped-frequency radar collect high-resolution data for utility locating, concrete scanning, bridge deck inspection, and pavement analysis.",
      "The published frequency range is 500–3000 MHz, aimed at shallow and mid-depth targets. The system collects up to 27,500 scans per second and integrates GNSS so surveys are georeferenced. With the Proceq GPR Subsurface app, crews can watch 3D subsurface data in the field instead of leaving all of the interpretation for the office.",
      "The platform is built for job sites: IP65 protection, carbon-fiber construction, and hot-swappable batteries. Smart Scanning rents and sells the GS9000 GX1 for large-area inspections and subsurface utility engineering.",
    ],
    highlights: [
      "50-channel dual-polarization array",
      "GNSS positioning for georeferenced surveys",
      "Up to 27,500 scans per second",
    ],
    specs: [
      {
        title: "Display",
        items: ["Any compatible Apple iPad (iOS 11.0 and higher)"],
      },
      {
        title: "Measurement modes",
        items: ["Superline scan", "Area scan", "Free path"],
      },
      {
        title: "Live image processing",
        items: [
          "Time-slice view (georeferenced)",
          "Hilbert migration",
          "Depth range adjustment",
          "Dynamic gain and manual gain",
          "Sensitivity filter",
          "Background removal filter",
          "Noise cancellation filter",
          "Frequency filter",
        ],
      },
      {
        title: "Live display options",
        items: [
          "Satellite imagery",
          "GNSS trajectory",
          "CAD object layers",
          "Spectral and seismic colour palettes",
        ],
      },
      {
        title: "Technical specifications",
        items: [
          "Technology: multi-channel GPR",
          "Antenna: 50-channel dual-polarization array",
          "Frequency range: 500–3000 MHz",
          "Acquisition: up to 27,500 scans per second",
          "Positioning: integrated GNSS",
          "Protection: IP65",
          "Construction: carbon fiber",
          "Power: hot-swappable batteries",
        ],
      },
    ],
    applications: [
      "Bridge deck analysis",
      "Large concrete slab investigations",
      "Underground utility locating and mapping",
      "Pavement analysis",
    ],
    images: [
      {
        src: "/images/gs9000.png",
        alt: "Proceq GS9000 multichannel GPR on its survey cart, with the antenna array, tablet, and GNSS mast",
        width: 1500,
        height: 1125,
      },
      {
        src: "/images/gs9000-array.png",
        alt: "Proceq GS9000 GPR antenna array module on a wheeled cart, official product photo",
        width: 1500,
        height: 1125,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "pd8050",
    name: "Pundit PD8050",
    category: "Ultrasonic & Acoustic Testing (Pundit)",
    group: "Ultrasonic & Acoustic Testing (Pundit)",
    summary:
      "Ultrasonic pulse-echo array for structural imaging, object detection, and defect detection in concrete.",
    metaDescription:
      "Rent or buy the Proceq Pundit PD8050 ultrasonic pulse-echo system in Canada. Concrete thickness, voids, delamination, and rebar imaging on an iPad.",
    paragraphs: [
      "The Pundit PD8050 puts structural imaging, object detection, and defect detection into one ultrasonic pulse-echo instrument. It is for non-destructive concrete testing: cracks, voids, delamination, and other subsurface defects, without opening the structure.",
      "In the field it shows real-time 2D and 3D imaging, with AI-assisted analysis and wireless operation, as described on the Smart Scanning product page. One unit covers concrete thickness, defect detection, and a quality check.",
      "Smart Scanning rents and sells the PD8050 across Canada.",
    ],
    highlights: [
      "Multi-channel ultrasonic pulse echo",
      "Real-time 2D and 3D imaging on an iPad",
      "Concrete thickness, voids, delamination, and closely spaced rebar",
    ],
    specs: [
      {
        title: "Display",
        items: ["Any compatible Apple iPad (iOS 11.0 and higher)"],
      },
      {
        title: "Measurement modes",
        items: ["Line scan", "Stripe scan", "Grid scan"],
      },
      {
        title: "Review modes",
        items: [
          "A-scan, including envelope",
          "B-scan (line view)",
          "C-scan (time-slice view)",
          "Heat map (depth)",
          "Heat map (pulse velocity)",
        ],
      },
      {
        title: "Technical specifications",
        items: [
          "Technology: multi-channel ultrasonic pulse echo",
          "Bandwidth: 20–80 kHz",
          "Measuring resolution: 0.1 µs",
          "Pulse voltage: ±50 to ±150 V (UPE)",
          "Receiver gain: 1 to 10,000 (0 to 80 dB)",
        ],
      },
    ],
    applications: [
      "Void and delamination detection",
      "Bonding assessment",
      "Concrete thickness measurement",
      "Honeycombing detection",
      "Fibre concrete",
      "Concrete hit prevention",
      "Imaging of closely spaced rebars",
    ],
    images: [
      {
        src: "/images/pd8050.png",
        alt: "Proceq Pundit PD8050 ultrasonic pulse-echo sensor, a black array with an orange handle and dry-point contacts",
        width: 1500,
        height: 1125,
      },
      {
        src: "/images/pd8050-angle.png",
        alt: "Proceq Pundit PD8050 ultrasonic pulse-echo array shown from the contact face",
        width: 1500,
        height: 1125,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "pi8000",
    name: "Pundit PI8000",
    category: "Ultrasonic & Acoustic Testing (Pundit)",
    group: "Ultrasonic & Acoustic Testing (Pundit)",
    summary:
      "A single wireless probe for pile integrity testing and impact-echo concrete thickness and defect checks on concrete.",
    metaDescription:
      "Rent or buy the Proceq PI8000 in Canada for pile integrity and impact-echo testing. One probe for pile length, concrete slab thickness, voids, and delamination.",
    paragraphs: [
      "The PI8000 is an impact-echo and pile-integrity instrument. It is not a phased-array ultrasonic system. Screening Eagle describes it as one probe and app for concrete pile testing, concrete slab testing, concrete thickness measurement, and defect detection.",
      "For piles, it uses low-strain pile integrity testing to check quality, estimate length, and flag major defects early. For walls and slabs, impact echo checks concrete thickness and looks for internal defects such as voids or delamination. Screening Eagle’s published range is a maximum impact-echo concrete thickness of about 60 to 80 cm, depending on concrete quality and the impactor, and a pile length-to-diameter ratio of about 30 to 60, depending on the soil.",
      "The probe is wireless. The app compares piles on one site, tags defects or objects, keeps a logbook, and can apply filter settings across piles of the same type. Smart Scanning rents and sells the PI8000 for bridge, building, and foundation work.",
    ],
    highlights: [
      "One probe for pile integrity and impact echo",
      "Wireless collection with an iPad app",
      "On-site pile comparison, heat maps, and a traceable logbook",
    ],
    specs: [
      {
        title: "Display",
        items: ["Any compatible Apple iPad (iOS 11.0 and higher)"],
      },
      {
        title: "Workflow",
        items: [
          "Single-site comparison of piles",
          "Single-shot or flexible heat map for impact echo",
          "Defect and object tagging",
          "Logbook for traceability and simpler reporting",
          "Filter settings applied to all piles at once",
          "Impact monitoring, with the option to exclude impacts",
          "Spot and grid measuring methods for impact echo",
        ],
      },
      {
        title: "Technical specifications",
        items: [
          "Technology: pile integrity (low strain) and impact echo",
          "Range: greater than 35 kHz, ±50 g",
          "Resonant frequency: greater than 50 kHz",
          "Sampling rate: 400 kSPS",
          "Weight: 144 g, including battery",
          "Battery: standard AA, alkaline or rechargeable",
          "Dimensions: 85 × 56 × 59 mm",
          "Connections: Bluetooth Low Energy, USB-C for charging and updates",
          "Impact-echo measuring range: maximum concrete thickness about 60 to 80 cm, depending on concrete quality and the impactor selected",
          "Pile-integrity measuring range: length-to-diameter ratio about 30 to 60, depending on soil conditions",
          "Standards cited by Screening Eagle: ASTM C1383 and ASTM D5882",
        ],
      },
    ],
    applications: [
      "Pile integrity and pile length assessment",
      "Concrete wall and slab thickness",
      "Voids and delamination in plate-like elements",
      "Asset inspection of buildings, bridges, and piles",
    ],
    images: [
      {
        src: "/images/pi8000.png",
        alt: "Proceq Pundit PI8000 impact-echo and pile-integrity probe held in one hand",
        width: 957,
        height: 790,
      },
    ],
    rental: true,
    sale: true,
  },
  {
    slug: "pm8000",
    name: "Profometer PM8000",
    category: "Rebar & Cover Meters",
    group: "Rebar & Cover Meters",
    summary:
      "Eddy-current cover meter for locating rebar and measuring concrete cover with the Profometer app.",
    metaDescription:
      "Rent or buy the Proceq Profometer PM8000 cover meter from Smart Scanning Canada. Eddy-current rebar location, cover measurement, and iPad mapping before you drill or cut.",
    paragraphs: [
      "The Profometer PM8000 is a concrete cover meter for locating reinforcing steel and measuring cover depth. A handheld sensor pairs with the Proceq Profometer app on an iPad so the crew can see and map rebar as they scan.",
      "It is the tool engineers, contractors, and inspectors use before drilling, coring, or cutting, and when a structural assessment needs cover readings and a layout they can document.",
      "Smart Scanning rents and sells the Profometer PM8000. It uses eddy current, not radar, so it complements a GP-series GPR when the question is cover depth and bar layout rather than a full subsurface image.",
    ],
    highlights: [
      "Rebar location and concrete cover in one handheld sensor",
      "Line, multiline, area, and spot readings on an iPad",
      "Heat map and augmented-reality views",
    ],
    specs: [
      {
        title: "Display",
        items: ["Any compatible Apple iPad (iOS 11.0 and higher)"],
      },
      {
        title: "Measurement modes",
        items: ["Line scan", "Multiline scan", "Area scan", "Spot data import"],
      },
      {
        title: "Image processing",
        items: [
          "Area scan view",
          "Multiline scan view",
          "Line scan view",
          "Signal strength view",
          "Statistics",
        ],
      },
      {
        title: "Advanced visualization",
        items: ["Heat map", "Augmented reality", "DBV advanced statistics"],
      },
      {
        title: "Technical specifications",
        items: ["Technology: eddy current"],
      },
    ],
    applications: [
      "Pre-drilling and coring inspections",
      "Rebar location and layout verification",
      "Concrete cover measurement",
      "Structural condition assessments",
      "Quality assurance and construction inspections",
    ],
    images: [
      {
        src: "/images/pm8000.png",
        alt: "Proceq PM8000 cover meter, a compact black and orange sensor",
        width: 1021,
        height: 711,
      },
      {
        src: "/images/pm8000-2.png",
        alt: "Hand using the PM8000 cover meter on concrete while an iPad shows a rebar scan",
        width: 1019,
        height: 743,
      },
      {
        src: "/images/pm8000-3.png",
        alt: "PM8000 cover meter beside an iPad open to the Profometer rebar map",
        width: 926,
        height: 609,
      },
    ],
    rental: true,
    sale: true,
  },
];

export function getEquipment(slug: string) {
  return equipment.find((item) => item.slug === slug);
}

export const rentalEquipment = equipment.filter((item) => item.rental);
export const saleEquipment = equipment.filter((item) => item.sale);
