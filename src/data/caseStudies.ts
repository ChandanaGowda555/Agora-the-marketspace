export interface Metric {
  label: string;
  value: string;
  trend?: "up" | "down" | "neutral";
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  clientName: string;
  industry: string;
  servicesUsed: string[];
  location: string;
  summary: string;
  metrics: Metric[];
  challenge: string;
  solution: string;
  testimonial: Testimonial;
  
  // Detailed Deloitte-style sections
  sourcingProcess: string[];
  riskManagement: string[];
  vendorVerification: string[];
  costOptimization: string[];
  supplyChainResilience: string[];
  fullReportUrl?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "supply-chain-transformation",
    title: "Global B2B Supply Chain Transformation",
    tagline: "How a European Medical Devices Leader Sourced and Audited a Resilient Asian Production Network via Agora.",
    clientName: "Aethelgard Medical Systems",
    industry: "Healthcare & Life Sciences",
    location: "Munich, Germany / Sourced: Shenzhen & Vietnam",
    servicesUsed: [
      "CNC Machining",
      "PCB Manufacturing",
      "Injection Molding",
      "Quality Audits",
      "Warehousing",
      "Logistics",
      "Export Documentation",
    ],
    summary:
      "A leading European healthcare company optimized global unit costs and diversified geopolitical exposure by shifting critical manufacturing of custom medical diagnostic hubs to verified vendors in Shenzhen and Hanoi, managed entirely through the Agora platform.",
    metrics: [
      { label: "Cost Reduction", value: "32%" },
      { label: "Time-to-Market", value: "14 Weeks Saved" },
      { label: "Audit Pass Rate", value: "100%" },
    ],
    challenge:
      "Aethelgard faced acute component shortages and escalating tooling costs in Central Europe. Their new diagnostic line required a combination of high-precision CNC aerospace-grade aluminum casings, multi-layer high-frequency PCBs, and food-grade plastic injection-molded components. Navigating cross-border vendor searches, local compliance frameworks, and setting up secure logistics manually would have taken at least 9 months, exposing the company to significant market delay risk.",
    solution:
      "Using the Agora Marketspace B2B platform, Aethelgard deployed an AI-assisted RFP to match with pre-vetted Asian contract manufacturers. Agora consolidated communications, managed secure escrow and milestones, and facilitated the deployment of third-party quality inspectors directly on the manufacturing floors before shipments were dispatched.",
    sourcingProcess: [
      "Vendor Discovery: Agora's matching engine parsed Aethelgard's CAD models and Gerber files, shortlisting 12 specialized CNC and PCB manufacturers in Shenzhen and Hanoi holding active ISO 13485 (Medical Devices) certifications.",
      "Bid Harmonization: The platform automatically converted multi-currency vendor quotes into a unified cost-per-unit analysis, adjusting for tariffs, freight insurance, and packaging fees.",
      "Milestone Contracting: Smart contracts were executed with one CNC partner in Shenzhen and a PCB assembler in Hanoi, tying disbursements to prototype validation phases.",
    ],
    riskManagement: [
      "Dual Sourcing Protocol: Agora structured the supply chain to distribute risks by sourcing high-volume injection molding in Vietnam while retaining high-precision machining in Shenzhen.",
      "Buffer Stock Optimization: Established local hub-and-spoke warehousing in Singapore to absorb shipping delays and avoid assembly line standstills in Munich.",
      "Freight Insurance Integration: Bound cargo liability clauses automatically into export custom documents using Agora's integrated logistics dashboard.",
    ],
    vendorVerification: [
      "On-Site Quality Audits: Registered auditors from Agora's local network performed blind audits on factory floors, inspecting calibration sheets and cleanroom classifications.",
      "Financial Health Checks: Escrow verification of liquidity status and operational solvency checks were compiled into a risk report.",
      "KYB & IP Protection: Escrow contracts enforced strict NDAs with statutory liquidated damages clauses under German jurisdiction.",
    ],
    costOptimization: [
      "Tooling Consolidation: By combining tool creation with final injection molding runs with the same Vietnamese vendor, tooling setup costs were reduced by 40%.",
      "Tariff Arbitration: Sourcing part of the sub-assemblies through Vietnam capitalized on favorable regional trade agreements, avoiding heavy punitive duties.",
      "Logistics Consolidation: Agora's freight matching tool grouped several LCL (Less-than-Container Load) shipments into a single FCL (Full Container Load) route.",
    ],
    supplyChainResilience: [
      "Dynamic Routing: Configured multi-modal freight routes (ocean-rail and air-charter alternates) to bypass Suez Canal transit bottlenecks.",
      "Buffer Stock: Placed 60 days of critical sub-assemblies in a bonded warehouse near Munich, allowing smooth manufacturing continuity.",
      "Digital Twin Tracking: Implemented real-time IoT sensors on freight pallets to track temperature, shock, and precise geolocation.",
    ],
    testimonial: {
      quote:
        "Agora Marketspace revolutionized our sourcing model. We achieved in weeks what normally takes our global procurement team three quarters. The transparency in audits, combined with automated logistics, gave us the exact security we required.",
      author: "Dr. Elena Rostova",
      role: "VP of Global Procurement & Supply Chain",
      company: "Aethelgard Medical Systems",
    },
  },
  {
    id: "digital-transformation",
    title: "Industrial Digital Transformation",
    tagline: "Modernizing a Century-Old Steel Producer with Enterprise ERP Integration & Custom MES Software.",
    clientName: "RuhrVal Steel AG",
    industry: "Heavy Industry & Materials",
    location: "Essen, Germany",
    servicesUsed: [
      "Software Development",
      "ERP Implementation",
      "Consulting",
      "Industrial Automation",
    ],
    summary:
      "RuhrVal consolidated 14 disjointed legacy software applications into a single, real-time SAP S/4HANA backbone and added a custom Manufacturing Execution System (MES) utilizing Agora-sourced system integrators.",
    metrics: [
      { label: "OEE Increase", value: "+18%" },
      { label: "Data Integration", value: "100% Real-Time" },
      { label: "Scrap Reduction", value: "14%" },
    ],
    challenge:
      "RuhrVal suffered from fragmented operational data, manual sheet planning, and high steel-casting scrap rates due to slow response times in machine adjustments. Traditional consulting firms quoted multi-million Euro budgets and 2-year timelines.",
    solution:
      "Agora matched RuhrVal with an agile boutique consultancy in Poland specializing in metallurgical ERP integrations, and a specialized German software agency to build the custom MES dashboard in 6 months.",
    sourcingProcess: [
      "Requirements Drafting: Used Agora's AI template to specify strict SCADA-to-ERP bridge requirements.",
      "Interactive Review: Conducted technical interviews with top-ranked system integrators via the Agora interface.",
      "Implementation Phasing: Tied software development deliverables to monthly factory-floor tests.",
    ],
    riskManagement: [
      "Fallback Protocol: Configured shadow databases running parallel to the old system to prevent any plant shutdowns during cutover.",
      "Strict Code Reviews: Standardized on-branch security scans via automated pipelines before merging into RuhrVal's local network.",
    ],
    vendorVerification: [
      "Prior Metal Industry Experience: Screened only vendors who demonstrated successful plant integrations.",
      "Security Clearances: Conducted background verification for on-site personnel working on critical infrastructure.",
    ],
    costOptimization: [
      "Bespoke vs. Off-the-shelf: Saved €1.2M in licensing fees by developing a tailored open-source React-based dashboard instead of purchasing additional proprietary ERP modules.",
      "Offshore Engineering Rates: Utilized regional software engineers, reducing overall developer hourly costs by 45%.",
    ],
    supplyChainResilience: [
      "Predictive Maintenance: Integrated machine temperature sensors into the MES system to schedule maintenance windows, averting unplanned downtimes.",
      "Multi-vendor Support: Sourced support SLA contracts from two separate regional agencies to guarantee 24/7 incident coverage.",
    ],
    testimonial: {
      quote:
        "The agility we discovered through Agora was unexpected for an industrial giant like us. We found niche experts who truly understood steel-making systems and saved millions in software fees.",
      author: "Heinrich Venter",
      role: "Chief Technology Officer",
      company: "RuhrVal Steel AG",
    },
  },
  {
    id: "iot-hardware-launch",
    title: "Industrial IoT Hardware Product Launch",
    tagline: "From Prototype to Global Distribution: Accelerating a Connected Smart-Grid Sensor Startup.",
    clientName: "GridPulse Technologies",
    industry: "Clean Energy & Smart Grid",
    location: "Zurich, Switzerland",
    servicesUsed: [
      "PCB Manufacturing",
      "Embedded Systems",
      "Injection Molding",
      "Export Documentation",
      "Logistics",
    ],
    summary:
      "GridPulse launched its next-generation smart-grid monitoring node by hiring hardware engineering, molding, and global logistics experts in one cohesive ecosystem on Agora.",
    metrics: [
      { label: "Unit Cost", value: "-22%" },
      { label: "Prototype Cycles", value: "Reduced from 4 to 2" },
      { label: "Compliance Pass", value: "CE & FCC Certified" },
    ],
    challenge:
      "GridPulse needed to move from a hand-soldered lab prototype to 10,000 retail-ready, IP67 waterproof smart-grid sensors within 5 months. They lacked in-house expertise in plastics engineering and international logistics compliance.",
    solution:
      "Agora consolidated their hardware roadmap by matching GridPulse with an embedded firmware agency in Zagreb, an injection-molder in Taiwan, and a European distribution specialist.",
    sourcingProcess: [
      "CAD Evaluation: Matched CAD files against tooling requirements to ensure waterproof mold draft angles.",
      "Component Sourcing: Set up BOM (Bill of Materials) monitoring to replace long-lead active chips with readily available alternatives.",
      "Regulatory Mapping: Conducted CE/FCC compliance testing steps in parallel with tooling runs.",
    ],
    riskManagement: [
      "Waterproofing Redundancy: Added secondary silicone gasket requirements directly in the CAD design phase via a design audit.",
      "Escrow Buffer: Held 30% of tooling payments until the first structural test samples arrived in Zurich.",
    ],
    vendorVerification: [
      "IP protection: Ensured the firmware source code was compiled locally in Switzerland, sharing only hex files with manufacturing plants.",
      "Factory ISO Audits: Verified cleanroom dust counts at the Taiwanese PCB plant.",
    ],
    costOptimization: [
      "BOM Alternates: Saved $8 per board by switching to a pin-compatible alternative micro-controller recommended by the Taiwanese supplier.",
      "Single-setup Tooling: Built a family mold to stamp the top and bottom enclosures simultaneously.",
    ],
    supplyChainResilience: [
      "Component Buffer: Purchased 12 months of micro-controllers upfront, storing excess stock in Agora's escrow storage.",
      "Tariff Minimization: Routed final packaging through Czech Republic to leverage intra-EU distribution advantages.",
    ],
    testimonial: {
      quote:
        "Developing hardware is notoriously complex, but Agora gave us a single pane of glass to manage our software developers, tooling shops, and logistics partners. It kept us on schedule and under budget.",
      author: "Marc Lehmann",
      role: "Co-Founder & CEO",
      company: "GridPulse Technologies",
    },
  },
  {
    id: "ai-vision-marketplace",
    title: "AI Vision Network Marketplace Orchestration",
    tagline: "Building a Multi-Tenant Edge AI Retail Analytics Platform with Deep Neural Networks.",
    clientName: "OmniSight Retail Insights",
    industry: "Retail & Commerce",
    location: "London, UK",
    servicesUsed: [
      "Software Development",
      "Artificial Intelligence",
      "Embedded Systems",
      "Cloud Infrastructure",
      "Cybersecurity",
    ],
    summary:
      "OmniSight partnered with Agora to assemble a team of world-class computer vision PhDs, cloud architects, and security auditors to build a real-time foot-traffic analysis system.",
    metrics: [
      { label: "Model Accuracy", value: "98.4%" },
      { label: "Edge Latency", value: "<12ms" },
      { label: "GDPR Compliance", value: "Certified by Design" },
    ],
    challenge:
      "Hiring machine learning talent is highly competitive, and building a cloud-edge platform that processes real-time video feeds securely while maintaining absolute shopper anonymity is a technical and regulatory minefield.",
    solution:
      "Agora leveraged its global network of boutique software agencies and AI labs to build an on-edge YOLOv8 model that redacts faces locally before transmitting metadata to a secure AWS dashboard.",
    sourcingProcess: [
      "Skill Mapping: Screened for teams with specialized experience in tensor optimization and NVIDIA Jetson deployment.",
      "Proof of Concept: Run a 3-week sandbox programming test to verify facial keypoint redaction latency.",
      "GDPR Architecture Auditing: Sourced a cybersecurity legal team to review data flow diagrams before production.",
    ],
    riskManagement: [
      "Zero-Retention Policy: Enforced firmware logic where raw video frames are only stored in volatile RAM and overwritten every 5 seconds.",
      "Encrypted Over-The-Air (OTA) Updates: Utilized AWS IoT Core with private-key hardware modules for firmware updates.",
    ],
    vendorVerification: [
      "Code Auditing: Hired a secondary verification team on Agora to audit the primary vendor's model weights for backdoors.",
      "Corporate Background Checks: Verified the ownership structure of the offshore dev shop to ensure zero state-aligned affiliations.",
    ],
    costOptimization: [
      "Edge Processing: Saved 90% in cloud storage and compute costs by converting raw video feeds into light metadata JSON payloads locally on the camera.",
      "Serverless Architecture: Utilized AWS Lambda, paying only for dashboard report generation times.",
    ],
    supplyChainResilience: [
      "Hardware Portability: Designed the software to run on standard ARM chips, allowing the client to switch from NVIDIA to Raspberry Pi or Intel modules if chip shortages occur.",
      "Multi-region Cloud Failovers: Established automated hot-standby servers across Ireland and Frankfurt regions.",
    ],
    testimonial: {
      quote:
        "Building GDPR-compliant edge AI requires unique skill combinations. Agora helped us find the top 1% of AI and embedded software talent, allowing us to roll out our analytics across 200 storefronts seamlessly.",
      author: "Sarah Jenkins",
      role: "Product Director",
      company: "OmniSight Retail Insights",
    },
  },
];
