/**
 * Editorial content: solutions, FAQ, insights, values.
 * All of this is DRAFT MARKETING COPY pending company approval.
 * None of it describes completed RK projects or customers.
 */

export type Solution = {
  slug: string;
  title: string;
  short: string;
  eyebrow: string;
  challenge: string;
  approach: string;
  benefits: string[];
  scene: "commercial" | "industrial" | "utility" | "renewable" | "microgrid";
  products: string[];
};

export const solutions: Solution[] = [
  {
    slug: "commercial-energy-storage",
    title: "Commercial Energy Storage",
    short: "Commercial buildings",
    eyebrow: "Offices · Retail · Hospitality · Campuses",
    challenge:
      "Commercial sites pay for their highest demand peaks and are increasingly exposed to time-of-day tariffs, while rooftop solar often generates when buildings need it least.",
    approach:
      "A cabinet-scale battery charges during low-tariff or high-solar periods and discharges into the building during peaks, flattening the demand profile.",
    benefits: ["Potential reduction in peak demand charges", "Higher solar self-consumption", "Ride-through for designated critical loads, where configured", "Compact outdoor footprint"],
    scene: "commercial",
    products: ["261-kwh-energy-storage-system", "522-kwh-energy-storage-system"],
  },
  {
    slug: "industrial-energy-storage",
    title: "Industrial Energy Storage",
    short: "Manufacturing & industry",
    eyebrow: "Manufacturing · Process · Warehousing",
    challenge:
      "Industrial loads are large and spiky. Motor starts, shift changes and process cycles create short peaks that set demand charges and stress the connection.",
    approach:
      "Larger integrated cabinets absorb load spikes and shift energy across shifts, scaling in parallel as demand grows.",
    benefits: ["Load smoothing for spiky processes", "Demand charge management", "Improved utilisation of on-site generation", "Modular, scalable capacity"],
    scene: "industrial",
    products: ["522-kwh-energy-storage-system", "5-mwh-energy-storage-system"],
  },
  {
    slug: "utility-scale-energy-storage",
    title: "Utility-Scale Energy Storage",
    short: "Utility infrastructure",
    eyebrow: "Grid · Substations · Transmission",
    challenge:
      "Grids must balance supply and demand second by second while absorbing growing volumes of variable renewable generation.",
    approach:
      "Containerised multi-megawatt-hour systems connect through power conversion systems at substation level to shift energy and support grid stability.",
    benefits: ["Energy time-shifting at MWh scale", "Support for grid balancing services", "Deferral of network upgrades, where applicable", "Standard-container logistics"],
    scene: "utility",
    products: ["5-mwh-energy-storage-system"],
  },
  {
    slug: "renewable-energy-integration",
    title: "Renewable Energy Integration",
    short: "Renewable projects",
    eyebrow: "Solar · Wind · Hybrid parks",
    challenge:
      "Solar and wind produce energy when the weather allows, not when demand requires. Curtailment and ramp rates limit how much renewable energy reaches the grid.",
    approach:
      "Co-located storage captures surplus generation and releases it when it is most valuable, smoothing output and reducing curtailment.",
    benefits: ["Reduced curtailment", "Firmed, dispatchable output", "Ramp-rate smoothing", "Evening delivery of daytime solar"],
    scene: "renewable",
    products: ["5-mwh-energy-storage-system", "522-kwh-energy-storage-system", "261-kwh-energy-storage-system"],
  },
];

export const microgridPanel = {
  title: "Microgrids & Backup Systems",
  short: "Microgrids & backup",
  eyebrow: "Remote sites · Critical facilities",
  challenge: "Sites with weak or unreliable grid connections need continuity for the loads that matter most.",
  approach:
    "In an appropriately configured system with suitable power conversion and controls, storage can supply designated critical loads during a grid interruption.",
  benefits: ["Continuity for designated critical loads", "Reduced diesel run-hours, where applicable", "Integration with on-site renewables"],
  scene: "microgrid" as const,
};

export const faqs: { q: string; a: string }[] = [
  {
    q: "What is a Battery Energy Storage System (BESS)?",
    a: "A BESS stores electrical energy in batteries and releases it when needed. It combines battery modules, a battery management system, thermal management, protection devices and — directly or through a separate unit — a power conversion system that converts between DC and AC.",
  },
  {
    q: "Why lithium iron phosphate (LFP)?",
    a: "LFP is widely used in stationary storage because of its thermal stability, long cycle life and the absence of cobalt and nickel. All three systems listed on this site use LFP cells.",
  },
  {
    q: "What does liquid cooling add over air cooling?",
    a: "Liquid has a much higher heat capacity than air, so coolant moving through cold plates can hold cells within a narrower temperature band. Uniform temperatures support efficiency, safety margins and capacity retention over the system's life.",
  },
  {
    q: "Which system is right for my site?",
    a: "It depends on your load profile, tariff structure, available space, grid connection and objectives such as peak shaving, solar integration or backup. As a starting point, the 261 kWh and 522 kWh cabinets suit commercial and industrial sites, and the 5 MWh container suits utility-scale and large renewable projects. Contact us for a site-specific assessment.",
  },
  {
    q: "Can a BESS provide backup power during an outage?",
    a: "Yes, when the system is appropriately configured with suitable power conversion equipment, transfer switching and controls. Backup capability and duration depend on the design and the loads designated as critical.",
  },
  {
    q: "What does round-trip efficiency mean?",
    a: "It is the ratio of energy discharged to energy used for charging over a cycle. The 261 kWh cabinet is rated at 90%, and the 5 MWh container at 93.5% at ≤ 0.5 P. The 522 kWh datasheet does not specify this value.",
  },
  {
    q: "Where do the specifications on this website come from?",
    a: "From the manufacturer datasheets for each model, which you can download from the Datasheets page. Where a datasheet does not state a value, we show it as 'Not specified' rather than estimating it.",
  },
  {
    q: "Are the metrics in the interactive energy ecosystem real?",
    a: "No. All values in the ecosystem simulation and load-curve demonstrations are illustrative. They show how energy can flow in different operating modes, not live data from any installation.",
  },
];

export const insights = [
  {
    slug: "peak-shaving-explained",
    title: "Peak shaving, explained",
    tag: "Fundamentals",
    excerpt:
      "Why a few minutes of peak demand can shape a month's electricity bill, and how storage flattens the curve.",
    body: [
      "Many commercial and industrial tariffs include a demand component based on the highest power drawn during a billing period. A short spike can therefore carry a cost far out of proportion to the energy it consumes.",
      "A battery system can be programmed to discharge whenever site demand approaches a threshold, supplying the difference so that the grid sees a flatter profile. The battery then recharges when demand is low.",
      "The economics depend on tariff structure, the shape and frequency of peaks, and the system's power and energy rating. A site assessment using interval meter data is the right first step.",
    ],
  },
  {
    slug: "why-lfp-for-stationary-storage",
    title: "Why LFP leads stationary storage",
    tag: "Technology",
    excerpt: "Thermal stability, cycle life and supply-chain considerations behind the shift to lithium iron phosphate.",
    body: [
      "Lithium iron phosphate (LFP) cathodes have a strong phosphate–oxygen bond, which makes the chemistry more thermally stable than many nickel-based alternatives.",
      "For stationary systems, where weight matters less than in vehicles, LFP's lower energy density is outweighed by its long cycle life, safety characteristics and freedom from cobalt and nickel.",
      "Cell chemistry is only one layer of safety. Battery management, thermal management, electrical protection and fire detection together determine how a system behaves in real operation.",
    ],
  },
  {
    slug: "liquid-vs-air-cooling",
    title: "Liquid vs air cooling in BESS",
    tag: "Engineering",
    excerpt: "How thermal design influences efficiency, safety margins and battery life.",
    body: [
      "Battery cells age faster at high temperatures and perform poorly when cold. Just as important is uniformity: cells at different temperatures age at different rates, and the weakest cell limits the string.",
      "Liquid cooling circulates a coolant through cold plates in contact with the battery modules. Because liquids carry far more heat per unit volume than air, the system can hold cells within a tighter temperature band.",
      "The result is typically better temperature uniformity, more compact enclosures and lower auxiliary energy at high loads compared with forced-air designs of similar capacity.",
    ],
  },
];

export const values = [
  { title: "Engineering Excellence", body: "Rigour in specification, integration and commissioning." },
  { title: "Reliability", body: "Systems designed to perform consistently across their service life." },
  { title: "Innovation", body: "Applying advances in storage, controls and thermal design." },
  { title: "Safety", body: "Safety considered at every layer — chemistry, controls and site design." },
  { title: "Sustainability", body: "Enabling more renewable energy to reach the point of use." },
];
