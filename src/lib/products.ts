/**
 * PRODUCT DATA — single source of truth for every specification on the site.
 *
 * Values are transcribed from the TRUNHEN product datasheets as summarised in
 * the project brief. `null` means "not stated in the supplied datasheet" and is
 * rendered as "Not specified" — never estimate a missing value.
 *
 * Narrative sections (thermal / safety / fire) are written at a general level.
 * Items flagged `verify: true` must be checked line-by-line against the PDF
 * before launch; the UI marks them with a "Verify against datasheet" tag in
 * development builds only.
 */

export type SpecKey =
  | "model"
  | "ratedEnergy"
  | "ratedPower"
  | "dcVoltage"
  | "systemClass"
  | "chemistry"
  | "efficiency"
  | "cooling"
  | "enclosure"
  | "dimensions"
  | "weight"
  | "ambient";

export const specLabels: Record<SpecKey, string> = {
  model: "Model",
  ratedEnergy: "Rated energy",
  ratedPower: "Rated charge / discharge power",
  dcVoltage: "Rated DC voltage",
  systemClass: "System voltage class",
  chemistry: "Cell chemistry",
  efficiency: "Round-trip efficiency",
  cooling: "Thermal management",
  enclosure: "Enclosure",
  dimensions: "Dimensions (W × D × H)",
  weight: "System weight",
  ambient: "Operating ambient temperature",
};

export type Narrative = { title: string; body: string; verify?: boolean };

export type Product = {
  slug: string;
  shortName: string;
  name: string;
  category: "Cabinet" | "Container";
  capacityValue: number;
  capacityUnit: "kWh" | "MWh";
  capacityKWh: number;
  powerKW: number;
  headline: string;
  summary: string;
  image: string | null; // place extracted datasheet image at this path
  datasheet: string; // path inside /public/datasheets
  datasheetFile: string;
  specs: Record<SpecKey, string | null>;
  features: string[];
  thermal: Narrative[];
  safety: Narrative[];
  fire: Narrative[];
  applications: string[];
  solutions: string[]; // solution slugs
};

export const products: Product[] = [
  {
    slug: "261-kwh-energy-storage-system",
    shortName: "261 kWh",
    name: "261 kWh Liquid-Cooled Energy Storage System",
    category: "Cabinet",
    capacityValue: 261.248,
    capacityUnit: "kWh",
    capacityKWh: 261.248,
    powerKW: 125,
    headline: "Compact all-in-one storage for commercial sites.",
    summary:
      "An outdoor all-in-one LFP cabinet with intelligent liquid cooling, delivering 261.248 kWh of storage and 125 kW of rated charge and discharge power.",
    image: "/images/products/261kwh.webp",
    datasheet: "/datasheets/TRUNHEN-261kWh-Datasheet.pdf",
    datasheetFile: "TRUNHEN 261kWh Datasheet .pdf",
    specs: {
      model: "CHESSB-125/261L-I",
      ratedEnergy: "261.248 kWh",
      ratedPower: "125 kW",
      dcVoltage: "832 V",
      systemClass: null,
      chemistry: "Lithium iron phosphate (LFP)",
      efficiency: "90%",
      cooling: "Intelligent liquid cooling",
      enclosure: "Outdoor all-in-one cabinet",
      dimensions: "1,050 × 1,420 × 2,450 mm",
      weight: "< 2,550 kg",
      ambient: "−30 °C to +55 °C",
    },
    features: [
      "Outdoor all-in-one cabinet integrating battery, thermal and control subsystems",
      "Lithium iron phosphate (LFP) cell chemistry",
      "Intelligent liquid cooling for uniform cell temperatures",
      "90% rated round-trip energy efficiency",
      "Compact 1,050 mm footprint width for constrained commercial sites",
    ],
    thermal: [
      { title: "Liquid-cooled cell modules", body: "Coolant circulates through cold plates beneath the battery modules, carrying heat away from cells more evenly than forced air." },
      { title: "Intelligent control", body: "Cooling output is regulated according to measured cell temperatures and operating load.", verify: true },
      { title: "Wide ambient window", body: "Specified for operation in ambient temperatures from −30 °C to +55 °C." },
    ],
    safety: [
      { title: "LFP chemistry", body: "Lithium iron phosphate is widely selected for stationary storage for its thermal stability and long cycle life." },
      { title: "Battery management", body: "A battery management system monitors cell voltage, current and temperature and acts to keep the system within limits.", verify: true },
      { title: "Electrical protection", body: "Protection devices isolate the DC circuit in fault conditions. Refer to the datasheet for the exact protection configuration.", verify: true },
    ],
    fire: [
      { title: "Detection", body: "Fire detection provisions are integrated into the cabinet. Confirm detector types against the official datasheet.", verify: true },
      { title: "Suppression", body: "Suppression method and agent are specified in the manufacturer datasheet.", verify: true },
    ],
    applications: ["Commercial peak shaving", "Solar self-consumption", "Backup for critical loads (appropriately configured)", "EV-charging support"],
    solutions: ["commercial-energy-storage", "renewable-energy-integration"],
  },
  {
    slug: "522-kwh-energy-storage-system",
    shortName: "522 kWh",
    name: "522 kWh Liquid-Cooled Energy Storage System",
    category: "Cabinet",
    capacityValue: 522.496,
    capacityUnit: "kWh",
    capacityKWh: 522.496,
    powerKW: 250,
    headline: "Double the capacity, one integrated cabinet.",
    summary:
      "A larger outdoor all-in-one LFP cabinet delivering 522.496 kWh and 250 kW of rated charge and discharge power, with intelligent liquid cooling.",
    image: "/images/products/522kwh.webp",
    datasheet: "/datasheets/TRUNHEN-522kWh-Datasheet-EN.pdf",
    datasheetFile: "TRUNHEN 522kWh Datasheet EN.pdf",
    specs: {
      model: "CHESSB-250/522L-I",
      ratedEnergy: "522.496 kWh",
      ratedPower: "250 kW",
      dcVoltage: "832 V",
      systemClass: null,
      chemistry: "Lithium iron phosphate (LFP)",
      efficiency: null,
      cooling: "Intelligent liquid cooling",
      enclosure: "Outdoor all-in-one cabinet",
      dimensions: "2,000 × 1,350 × 2,450 mm",
      weight: "< 4,720 kg",
      ambient: "−30 °C to +55 °C",
    },
    features: [
      "522.496 kWh in a single outdoor all-in-one cabinet",
      "250 kW rated charge and discharge power",
      "Lithium iron phosphate (LFP) cell chemistry",
      "Intelligent liquid cooling",
      "Suited to industrial and larger commercial loads",
    ],
    thermal: [
      { title: "Liquid-cooled cell modules", body: "Cold-plate liquid cooling keeps cell temperatures uniform across a larger module count." },
      { title: "Intelligent control", body: "Cooling capacity is matched to measured temperature and load.", verify: true },
      { title: "Wide ambient window", body: "Specified for operation in ambient temperatures from −30 °C to +55 °C." },
    ],
    safety: [
      { title: "LFP chemistry", body: "Lithium iron phosphate offers strong thermal stability for stationary applications." },
      { title: "Battery management", body: "Multi-level monitoring of cell voltage, current and temperature.", verify: true },
      { title: "Electrical protection", body: "DC isolation and protection devices per the manufacturer configuration.", verify: true },
    ],
    fire: [
      { title: "Detection", body: "Integrated fire detection. Confirm sensor configuration against the datasheet.", verify: true },
      { title: "Suppression", body: "Suppression method and agent are specified in the manufacturer datasheet.", verify: true },
    ],
    applications: ["Industrial peak shaving", "Demand charge management", "Renewable integration", "Backup for critical loads (appropriately configured)"],
    solutions: ["industrial-energy-storage", "commercial-energy-storage", "renewable-energy-integration"],
  },
  {
    slug: "5-mwh-energy-storage-system",
    shortName: "5 MWh",
    name: "5 MWh Liquid-Cooled Energy Storage System",
    category: "Container",
    capacityValue: 5.015,
    capacityUnit: "MWh",
    capacityKWh: 5015,
    powerKW: 2500,
    headline: "Utility-scale storage in a standard 20HC container.",
    summary:
      "A 1500 V class, liquid-cooled LFP system delivering 5.015 MWh in a standard 20-foot high-cube container, connecting through PCS at up to 1,250 kW × 2.",
    image: "/images/products/5mwh.webp",
    datasheet: "/datasheets/TRUNHEN-5MWh-Datasheet-EN.pdf",
    datasheetFile: "TRUNHEN 5MWh Datasheet EN.pdf",
    specs: {
      model: "CHESSB-2500/5000L-I",
      ratedEnergy: "5.015 MWh",
      ratedPower: "Up to 1,250 kW × 2 (via PCS connection)",
      dcVoltage: "1,331.2 V",
      systemClass: "1500 V",
      chemistry: "Lithium iron phosphate (LFP)",
      efficiency: "93.5% at ≤ 0.5 P",
      cooling: "Liquid cooling",
      enclosure: "Standard 20HC container",
      dimensions: "6,058 × 2,438 × 2,896 mm",
      weight: "≈ 44 t",
      ambient: "−30 °C to +55 °C",
    },
    features: [
      "5.015 MWh in a standard 20-foot high-cube container",
      "1500 V system class, 1,331.2 V rated DC voltage",
      "93.5% round-trip efficiency at ≤ 0.5 P",
      "PCS connection up to 1,250 kW × 2",
      "Containerised format for transport and site deployment",
    ],
    thermal: [
      { title: "Container-level liquid cooling", body: "A liquid thermal loop serves the battery racks throughout the container." },
      { title: "Temperature uniformity", body: "Even cell temperatures support efficiency and long-term capacity retention.", verify: true },
      { title: "Wide ambient window", body: "Specified for operation in ambient temperatures from −30 °C to +55 °C." },
    ],
    safety: [
      { title: "LFP chemistry", body: "Lithium iron phosphate chemistry for stationary utility applications." },
      { title: "Hierarchical BMS", body: "Cell, rack and system-level battery management.", verify: true },
      { title: "1500 V DC protection", body: "DC protection and isolation per the manufacturer configuration.", verify: true },
    ],
    fire: [
      { title: "Detection", body: "Container-level detection provisions. Confirm sensor types against the datasheet.", verify: true },
      { title: "Suppression & ventilation", body: "Suppression and explosion-venting provisions are specified in the manufacturer datasheet.", verify: true },
    ],
    applications: ["Utility-scale energy shifting", "Solar and wind firming", "Grid support services", "Large industrial parks"],
    solutions: ["utility-scale-energy-storage", "renewable-energy-integration"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const fmtSpec = (v: string | null) => v ?? "Not specified";
