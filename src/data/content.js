export const companyInfo = {
  name: "Parasight Solutions",
  tagline: "Digital Engineering • Since 2011",
  founded: "2011",
  experienceYears: "13+",
  address: "310, Shreeji Solitaire, Near Khadakpada Circle, Khadakpada, Kalyan (West) - 421301, Maharashtra, India",
  phone: "+91 9920044336",
  phoneClean: "+919920044336",
  email: "info@parasightsolutions.com",
  facebookUrl: "https://www.facebook.com/parasightweb/",
  aboutSummary: "Founded in 2011, Parasight Solutions is a full-lifecycle digital agency for enterprise software, native mobile apps, and strategic web architecture based in Kalyan (Mumbai), India."
};

export const stats = [
  { value: "13+", label: "Years in Operation", detail: "Continuous Engineering Since 2011" },
  { value: "150+", label: "Projects Delivered", detail: "Across Metros & Global Clients" },
  { value: "4", label: "Proprietary SaaS Suites", detail: "Edutech, BillCloud, CloudClin, ClassesManager" },
  { value: "99.9%", label: "Server & System Uptime", detail: "Proactive Upkeep & Maintenance" }
];

export const clientLogos = [
  { name: "Azuga", image: "/images/logo/azuga.jpg" },
  { name: "Boldera", image: "/images/logo/boldera.jpg" },
  { name: "Greinvent", image: "/images/logo/greinvent.jpg" },
  { name: "Health Sparkle", image: "/images/logo/healthsparkle.jpg" },
  { name: "Robokitz", image: "/images/logo/robokitz.jpg" },
  { name: "Spearhead", image: "/images/logo/spear-head.jpg" },
  { name: "Unistar", image: "/images/logo/unistar.jpg" },
  { name: "Visarga", image: "/images/logo/visarga.jpg" },
  { name: "Zdravi", image: "/images/logo/zdravi.jpg" },
  { name: "AJ Group", image: "/images/logo/aj.jpg" }
];

export const services = [
  {
    id: "01",
    title: "Website Development",
    category: "web",
    icon: "Code2",
    badge: "Full-Stack Web",
    techStack: "React • Node.js • PostgreSQL",
    metric: "2-4 Weeks MVP",
    description: "Scalable websites with custom architectures, robust API integrations, and database scalability.",
    deliverables: ["Custom Architecture", "API Integrations", "Database Scalability"]
  },
  {
    id: "02",
    title: "Website Designing (UI/UX)",
    category: "web",
    icon: "Palette",
    badge: "Design Systems",
    techStack: "Figma • Tailwind • Design Tokens",
    metric: "100% Mobile First",
    description: "Translating brand identities into modern, user-friendly, responsive, and accessible interfaces.",
    deliverables: ["Brand Identity", "Mobile-First UI", "Accessibility Compliance"]
  },
  {
    id: "03",
    title: "Software Development",
    category: "software",
    icon: "Cpu",
    badge: "Enterprise Tooling",
    techStack: "Java / Python • Microservices • SQL",
    metric: "Multi-Tenant Ready",
    description: "Custom ERPs, CRMs, and operational workflow tools designed to accelerate enterprise productivity.",
    deliverables: ["Process Automation", "Custom ERP & CRM", "Cloud Data Sync"]
  },
  {
    id: "04",
    title: "Android Mobile Apps",
    category: "software",
    icon: "Smartphone",
    badge: "Native Mobile",
    techStack: "Native Kotlin • SQLite • Jetpack",
    metric: "Google Play Deploy",
    description: "High-performance native Android apps with offline caching, local SQLite storage, and push notifications.",
    deliverables: ["Google Play Ready", "Push Notification Hub", "Offline Sync"]
  },
  {
    id: "05",
    title: "E-Commerce Solutions",
    category: "cloud",
    icon: "TrendingUp",
    badge: "Online Commerce",
    techStack: "Razorpay • GST Invoicing • Redis",
    metric: "Instant GST Sync",
    description: "Full e-commerce architectures with payment gateways, automated invoicing, and inventory control.",
    deliverables: ["Payment Gateway Sync", "Inventory Control", "Checkout Analytics"]
  },
  {
    id: "06",
    title: "Web Hosting & Cloud Setup",
    category: "cloud",
    icon: "ShieldCheck",
    badge: "Cloud Infrastructure",
    techStack: "AWS / DigitalOcean • Nginx • SSL",
    metric: "99.9% Uptime SLA",
    description: "Cloud servers, SSL encryption, daily automated backups, domain DNS routing, and 99.9% SLAs.",
    deliverables: ["Cloud Scaling", "Daily Backups", "SSL Hardening"]
  },
  {
    id: "07",
    title: "VietTech IT & Chinese Training",
    category: "training",
    icon: "GraduationCap",
    badge: "Vocational Academy",
    techStack: "HSK 1-6 Exam • Full-Stack Labs",
    metric: "Certification Ready",
    description: "Software development courses alongside specialized Mandarin Chinese foreign language (HSK prep).",
    deliverables: ["Live Project Labs", "HSK Exam Prep", "Industry Certification"]
  },
  {
    id: "08",
    title: "Graphic & Brand Design",
    category: "design",
    icon: "PenTool",
    badge: "Brand Identity",
    techStack: "Adobe CC • SVG Vectors • Brand Guide",
    metric: "Print & Web Collateral",
    description: "Corporate stationery, marketing banners, and visual identities crafted for cross-platform impact.",
    deliverables: ["Vector Assets", "Print & Web Collateral", "Design Tokens"]
  },
  {
    id: "09",
    title: "SEO & Digital Marketing",
    category: "growth",
    icon: "Briefcase",
    badge: "Organic Growth",
    techStack: "Search Console • GA4 • Technical SEO",
    metric: "+140% Search Reach",
    description: "Technical SEO audits, organic search positioning, Google Ads, and conversion funnel optimization.",
    deliverables: ["Technical Audits", "Keyword Strategy", "Conversion Tracking"]
  },
  {
    id: "10",
    title: "Tailor-Made Solutions",
    category: "software",
    icon: "Layers",
    badge: "Bespoke Engineering",
    techStack: "Custom Architecture • RBAC • NDA",
    metric: "Zero Vendor Lock-in",
    description: "Bespoke digital architecture engineered to solve unique organizational requirements.",
    deliverables: ["Custom Business Flow", "Data Migration", "Role-Based Security"]
  }
];

export const products = [
  {
    id: "edutech",
    title: "Edutech 2.0",
    subtitle: "School & College Management System",
    category: "Institutional ERP",
    version: "v2.0",
    image: "/images/products/ksp-dash.png",
    description: "Access your School’s or College’s day-to-day transactions, fee collection ledgers, automated mark sheet generation, attendance tracking, and School Leaving Certificate (LC) printing with custom exports.",
    features: [
      "Automated Student Fees Management & Receipts",
      "School Leaving Certificate (LC) & Mark Sheets Printing",
      "Real-Time Student & Staff Attendance Tracking",
      "Granular Reporting with Custom Excel / PDF Exports",
      "Desktop & Cloud Synchronized Access"
    ],
    mockMetrics: [
      { label: "Active Students", value: "4,250+" },
      { label: "Fees Reconciled", value: "94.2%" },
      { label: "Faculty Roster", value: "128 Staff" }
    ]
  },
  {
    id: "billcloud",
    title: "Billcloud 1.6",
    subtitle: "Smart Invoicing & GST Tax Manager",
    category: "GST Accounting",
    version: "v1.6",
    image: "/images/products/billing-dash-main.png",
    description: "Billing Application that eases all invoicing worries as per the Indian GST tax structure. Features an active Tax Master allowing granular control over billing percentages, dispatch challans, and item inventories.",
    features: [
      "GST Tax Master with Configurable Slabs (CGST, SGST, IGST)",
      "Instant Delivery Challan & Dispatch Slip Creation",
      "Products Master & Real-Time Stock Inventory",
      "SME Friendly Invoicing with One-Click Exports",
      "Customer Purchase & Credit Ledgers"
    ],
    mockMetrics: [
      { label: "Invoices Generated", value: "12,400+" },
      { label: "Tax Reconciliation", value: "100% Clean" },
      { label: "Inventory SKUs", value: "3,500+" }
    ]
  },
  {
    id: "cloudclin",
    title: "CloudClin 1.9",
    subtitle: "Modern OPD & Clinic Practice Suite",
    category: "Healthcare Cloud",
    version: "v1.9",
    image: "/images/products/manekskinclinc/clinicmanagernew.png",
    description: "Manage your clinic with ease and access comprehensive diagnostic reports with a single click. A state-of-the-art OPD management and procedure tracking system that optimizes doctor schedules and appointments.",
    features: [
      "Smart OPD Queuing & Consultation Scheduler",
      "Clinical Procedure & Treatment Logging",
      "Graphical Diagnostic Analytics & Patient Trends",
      "Digital Prescription Generation & History",
      "Multi-Doctor Clinic & Reception Portal"
    ],
    mockMetrics: [
      { label: "Daily OPD Slots", value: "45+ Consults" },
      { label: "Procedures Logged", value: "1,800+" },
      { label: "Cloud Sync", value: "Real-time" }
    ]
  },
  {
    id: "classesmanager",
    title: "ClassesManager 2.4",
    subtitle: "Coaching Classes & Tuition Automation",
    category: "Tuition Academy ERP",
    version: "v2.4",
    image: "/images/products/pluspoint-online/pp-dashboard.png",
    description: "Automate your coaching classes and private tutoring operations. Features student admissions, batch course timetables, installment fee alerts, and faculty allocation logs.",
    features: [
      "Batch, Course & Timetable Management",
      "Student Enquiries & Admission Pipeline",
      "Installment Fee Schedules & Overdue Reminders",
      "Tutor Allocation & Hourly Performance Logs",
      "Parent Examination Progress Updates"
    ],
    mockMetrics: [
      { label: "Active Batches", value: "24 Batches" },
      { label: "Fee Reminders", value: "Automated" },
      { label: "Faculty Billing", value: "Real-time" }
    ]
  }
];

export const mobileApps = [
  {
    id: "app-1",
    title: "Gurukul International School App",
    category: "Education Sector",
    logo: "/images/products/android-application/gurukul-logo.png",
    image: "/images/products/android-application/g2.png",
    description: "Custom Android application for Gurukul International School allowing parents to monitor homework, fee installment schedules, attendance, and official school circulars.",
    features: ["Parent Attendance Portal", "Fee Payment Integration", "Daily Homework Circulars"]
  },
  {
    id: "app-2",
    title: "SMG Vidyamandir App",
    category: "High-Volume School Portal",
    logo: "/images/products/android-application/logosmg.png",
    image: "/images/products/android-application/g3.png",
    description: "Enterprise school application built for high concurrency, currently managing and broadcasting notices to over 4,000+ active enrolled students.",
    features: ["4,000+ Active Students", "Instant Broadcast Notifications", "Results & Exam Timetables"]
  },
  {
    id: "app-3",
    title: "Daily Judgements Online",
    category: "Legal Tech Service",
    logo: "/images/products/android-application/daily-judgements.png",
    image: "/images/portfolio/web/dailyjudgement.png",
    description: "Specialized Android application engineered for advocates and lawyers. Preloaded with over 10,000+ searchable Indian court judgments with bookmarking.",
    features: ["10,000+ Searchable Judgments", "Case Law Citation Index", "Fast Offline Bookmarks"]
  }
];

export const portfolio = [
  {
    title: "Holy Cross High School",
    category: "education",
    categoryLabel: "Education",
    url: "https://holycrosshighschool.in/",
    image: "/images/portfolio/web/holycrosshighschool.png",
    description: "Official educational institution portal featuring student admissions, circulars, and curriculum showcases."
  },
  {
    title: "Amber Engine",
    category: "corporate",
    categoryLabel: "Tech & E-Commerce",
    url: "https://www.amberengine.com/",
    image: "/images/portfolio/web/amberengine.png",
    description: "Digital commerce presence and software solution engineered for scalable enterprise technology."
  },
  {
    title: "Raj Marine Andaman",
    category: "maritime",
    categoryLabel: "Marine Logistics",
    url: "https://rajmarineandaman.com/",
    image: "/images/portfolio/web/rajmarineandaman.png",
    description: "Marine logistics portal supporting passenger transport and offshore freight handling in Andaman."
  },
  {
    title: "Pharma Lookup",
    category: "healthcare",
    categoryLabel: "Healthcare",
    url: "http://pharmalookup.com/",
    image: "/images/portfolio/web/pharmalookup-web.png",
    description: "Comprehensive pharmaceutical product and chemical formulation directory for healthcare stakeholders."
  },
  {
    title: "Carmel Maritime",
    category: "maritime",
    categoryLabel: "Global Shipping",
    url: "http://www.carmelmaritime.com/",
    image: "/images/portfolio/web/carmelmaritime.png",
    description: "Commercial ship management and chartering portal coordinating technical services for vessel owners."
  },
  {
    title: "Gordon Woodroffe",
    category: "maritime",
    categoryLabel: "Freight Forwarding",
    url: "https://gordonwoodroffe.com/",
    image: "/images/portfolio/web/gordonwoodroffe.png",
    description: "Air & ocean freight forwarding, custom clearance, and supply chain logistics web portal."
  },
  {
    title: "DeliShko",
    category: "corporate",
    categoryLabel: "Culinary Brand",
    url: "https://delishko.com/",
    image: "/images/portfolio/web/delishko.png",
    description: "Artisanal culinary brand website highlighting gourmet delicacies and direct consumer engagement."
  },
  {
    title: "Amazing Vacations",
    category: "corporate",
    categoryLabel: "Travel & Tourism",
    url: "http://amazingvacations.in/",
    image: "/images/portfolio/web/amazingvacations.png",
    description: "Tour itinerary portal featuring international holiday packages and automated quotation requests."
  },
  {
    title: "OnTarget Media",
    category: "corporate",
    categoryLabel: "Media & PR",
    url: "https://www.ontarget-media.com/",
    image: "/images/portfolio/web/ontarget.png",
    description: "Digital advertising agency web showcase demonstrating brand marketing, commercials, and creative strategy."
  },
  {
    title: "Swarnima Era",
    category: "realestate",
    categoryLabel: "Real Estate",
    url: "https://www.swarnimaera.com/",
    image: "/images/portfolio/web/swarnimaera.png",
    description: "Luxury real estate showcase highlighting architectural floor layouts, residential towers, and brochures."
  },
  {
    title: "Ushakiran Enclave",
    category: "realestate",
    categoryLabel: "Township",
    url: "http://www.ushakiranenclave.com/",
    image: "/images/portfolio/web/ushakiranenclave.png",
    description: "Housing enclave web platform highlighting community amenities, sample flats, and inquiry tracking."
  },
  {
    title: "Teja Radiant",
    category: "realestate",
    categoryLabel: "Infrastructure",
    url: "http://tejaradiant.com/",
    image: "/images/portfolio/web/teja.png",
    description: "Commercial and industrial construction engineering project showcase for business leasing."
  },
  {
    title: "Life Blyss",
    category: "healthcare",
    categoryLabel: "Wellness & Health",
    url: "https://lifeblyss.com/",
    image: "/images/portfolio/web/lifeblyss.png",
    description: "Holistic health clinic web portal providing therapy information and automated patient appointments."
  },
  {
    title: "E-Satwat",
    category: "corporate",
    categoryLabel: "E-Commerce",
    url: "https://www.esatwat.in/",
    image: "/images/portfolio/web/esatwat.png",
    description: "Customized e-commerce retail platform featuring secure online shopping carts and product search."
  },
  {
    title: "Ratna Chatterjee",
    category: "corporate",
    categoryLabel: "Personal Brand",
    url: "https://ratnachatterjee.com/",
    image: "/images/portfolio/web/ratnachatterjee.png",
    description: "Professional portfolio website for an established author, presenter, and corporate advisor."
  }
];

export const workflowStages = [
  { step: "01", title: "Analyze Requirement", desc: "Detailed discovery of business objectives, user personas, and technical criteria." },
  { step: "02", title: "Brainstorming", desc: "Technical architecture planning, database schema design, and feasibility studies." },
  { step: "03", title: "Workflow Mockup", desc: "Wireframing, UI/UX prototyping, and stakeholder layout alignment." },
  { step: "04", title: "Project Development", desc: "Modular coding, clean API architectures, and performance optimization." },
  { step: "05", title: "Project Testing", desc: "Comprehensive QA, security scans, cross-browser validation, and device audits." },
  { step: "06", title: "Project Deployment", desc: "Production release, SSL enforcement, cloud backups, and ongoing support." }
];

export const vietTech = {
  title: "VietTech Training Center",
  summary: "A dedicated vocational training division of Parasight Solutions in Kalyan (West), providing hands-on software development, digital marketing, and foreign language training.",
  courses: [
    {
      title: "Website Development & Design",
      desc: "Full-stack web fundamentals, responsive CSS, client-side scripting, and real client project deployments."
    },
    {
      title: "Digital Marketing & SEO",
      desc: "Search engine optimization, Google Ads, Meta campaigns, analytics reporting, and conversion funnel strategies."
    },
    {
      title: "Mandarin Language (Chinese)",
      desc: "Structured Mandarin Chinese course for business professionals, international logistics traders, and students."
    }
  ]
};

// Convenience aliases for backward compatibility across components
export const clients = portfolio.map(p => ({
  name: p.title,
  category: p.categoryLabel,
  description: p.description,
  url: p.url,
  tag: p.category,
  image: p.image
}));

export const androidApps = mobileApps;
export const apps = mobileApps;

export const workflowSteps = workflowStages.map(s => ({
  number: s.step,
  title: s.title,
  description: s.desc
}));

export const viettechCourses = vietTech.courses.map(c => ({
  title: c.title,
  desc: c.desc,
  duration: "8–12 Weeks Hands-on",
  category: c.title.toLowerCase().includes("mandarin") || c.title.toLowerCase().includes("chinese") ? "Language" : "Tech"
}));
