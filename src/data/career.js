// src/data/careers.js
export const careers = {
  /* ---------------------------
     INFORMATION TECHNOLOGY
     --------------------------- */
  "software-developer": {
    field: "it",
    title: "Software Developer",
    description:
      "Designs, builds and maintains software applications for web, mobile and desktop. Works in teams to deliver features and fixes.",
    subjects: ["Mathematics", "Information Technology", "Computer Applications Technology"],
    skills: ["JavaScript", "Problem solving", "Algorithms", "Databases", "Git"],
    salary: { entry: 180000, mid: 350000, senior: 650000 },
    jobMarketSA: { demand: "Very High", growth: "Fast", popularCities: ["Cape Town","Johannesburg","Pretoria"] },
    universities: ["UCT","University of Pretoria","Wits","Stellenbosch","University of Johannesburg"]
  },

  "web-developer": {
    field: "it",
    title: "Web Developer",
    description: "Builds and maintains websites and web apps using HTML, CSS, JavaScript and frameworks.",
    subjects: ["Information Technology","Mathematics","Computer Applications Technology"],
    skills: ["HTML","CSS","JavaScript","React","Responsive design"],
    salary: { entry: 150000, mid: 280000, senior: 480000 },
    jobMarketSA: { demand: "High", growth: "Fast", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UCT","University of Johannesburg","VUT"]
  },

  "mobile-developer": {
    field: "it",
    title: "Mobile App Developer",
    description: "Creates applications for Android and iOS platforms using native or cross-platform tools.",
    subjects: ["Mathematics","Information Technology"],
    skills: ["Kotlin","Swift","Flutter","React Native"],
    salary: { entry: 180000, mid: 350000, senior: 600000 },
    jobMarketSA: { demand: "High", growth: "Fast", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UCT","Wits","UP"]
  },

  "data-analyst": {
    field: "it",
    title: "Data Analyst",
    description: "Collects, cleans and analyses data to produce business insights and reports.",
    subjects: ["Mathematics","Statistics","Information Technology"],
    skills: ["SQL","Excel","Python/R","Data visualization"],
    salary: { entry: 200000, mid: 360000, senior: 580000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UCT","UP","Wits"]
  },

  "data-scientist": {
    field: "it",
    title: "Data Scientist",
    description: "Builds predictive models and uses machine learning to solve complex problems.",
    subjects: ["Mathematics","Statistics","Computer Science"],
    skills: ["Python","Machine Learning","Statistics","TensorFlow","R"],
    salary: { entry: 300000, mid: 550000, senior: 1000000 },
    jobMarketSA: { demand: "High", growth: "Very Fast", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UCT","Wits","UP"]
  },

  "cyber-security-analyst": {
    field: "it",
    title: "Cyber Security Analyst",
    description: "Protects networks and systems from cyber threats and responds to incidents.",
    subjects: ["Information Technology","Mathematics"],
    skills: ["Network security","Pen testing","Python","Monitoring tools"],
    salary: { entry: 200000, mid: 380000, senior: 700000 },
    jobMarketSA: { demand: "Very High", growth: "Fast", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Rhodes"]
  },

  "cloud-engineer": {
    field: "it",
    title: "Cloud Engineer",
    description: "Designs, deploys and manages cloud infrastructure and services.",
    subjects: ["Information Technology","Mathematics"],
    skills: ["AWS/Azure/GCP","Containers","Terraform","Linux"],
    salary: { entry: 250000, mid: 480000, senior: 900000 },
    jobMarketSA: { demand: "High", growth: "Very Fast", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UCT","UP","Wits"]
  },

  "devops-engineer": {
    field: "it",
    title: "DevOps Engineer",
    description: "Automates software delivery pipelines and maintains CI/CD, infrastructure as code.",
    subjects: ["Information Technology","Mathematics"],
    skills: ["CI/CD","Docker","Kubernetes","Scripting"],
    salary: { entry: 240000, mid: 460000, senior: 850000 },
    jobMarketSA: { demand: "High", growth: "Fast", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UCT","Wits","UP"]
  },

  "network-engineer": {
    field: "it",
    title: "Network Engineer",
    description: "Designs and supports wired and wireless networks for organisations.",
    subjects: ["Information Technology","Mathematics","Physical Science"],
    skills: ["Routing & switching","Cisco","Troubleshooting","Security"],
    salary: { entry: 160000, mid: 320000, senior: 600000 },
    jobMarketSA: { demand: "Medium-High", growth: "Stable", popularCities: ["Johannesburg","Pretoria"] },
    universities: ["UJ","UP","DUT"]
  },

  "database-administrator": {
    field: "it",
    title: "Database Administrator (DBA)",
    description: "Installs, configures and manages database systems and ensures data availability.",
    subjects: ["Information Technology","Mathematics"],
    skills: ["SQL","Performance tuning","Backup & recovery"],
    salary: { entry: 200000, mid: 420000, senior: 750000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Wits"]
  },

  "it-support-specialist": {
    field: "it",
    title: "IT Support Specialist",
    description: "Provides technical support to users, troubleshoots hardware/software issues.",
    subjects: ["Computer Applications Technology","Information Technology"],
    skills: ["Troubleshooting","Customer service","Hardware knowledge"],
    salary: { entry: 120000, mid: 220000, senior: 380000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["UNISA","TVET Colleges","UP"]
  },

  /* ---------------------------
     ENGINEERING
     --------------------------- */
  "civil-engineer": {
    field: "engineering",
    title: "Civil Engineer",
    description: "Designs and supervises construction of infrastructure such as roads, bridges and buildings.",
    subjects: ["Mathematics","Physical Science","Engineering Graphics & Design"],
    skills: ["AutoCAD","Structural analysis","Project management"],
    salary: { entry: 220000, mid: 400000, senior: 700000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Johannesburg","Durban","Cape Town"] },
    universities: ["UP","Wits","Stellenbosch","UCT"]
  },

  "electrical-engineer": {
    field: "engineering",
    title: "Electrical Engineer",
    description: "Works on power systems, electronics and electrical infrastructure design.",
    subjects: ["Mathematics","Physical Science"],
    skills: ["Circuit design","Power systems","Matlab"],
    salary: { entry: 240000, mid: 420000, senior: 750000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Johannesburg","Pretoria"] },
    universities: ["Wits","UP","UCT"]
  },

  "mechanical-engineer": {
    field: "engineering",
    title: "Mechanical Engineer",
    description: "Designs mechanical systems, machinery and supervises manufacturing processes.",
    subjects: ["Mathematics","Physical Science"],
    skills: ["SolidWorks","Thermodynamics","CAD"],
    salary: { entry: 250000, mid: 430000, senior: 780000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Cape Town","Port Elizabeth"] },
    universities: ["Stellenbosch","UP","Wits"]
  },

  "industrial-engineer": {
    field: "engineering",
    title: "Industrial Engineer",
    description: "Improves production processes, efficiency and systems in manufacturing and services.",
    subjects: ["Mathematics","Physical Science"],
    skills: ["Process optimization","Lean","Six Sigma"],
    salary: { entry: 220000, mid: 410000, senior: 760000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Johannesburg","Durban"] },
    universities: ["UP","Wits","Stellenbosch"]
  },

  "mining-engineer": {
    field: "engineering",
    title: "Mining Engineer",
    description: "Designs and manages mine operations, safety and extraction processes.",
    subjects: ["Mathematics","Physical Science"],
    skills: ["Geotechnical analysis","Mine planning","Safety management"],
    salary: { entry: 260000, mid: 450000, senior: 900000 },
    jobMarketSA: { demand: "Medium-High", growth: "Cyclical", popularCities: ["Johannesburg","Rustenburg"] },
    universities: ["Wits","UP","UCT"]
  },

  "chemical-engineer": {
    field: "engineering",
    title: "Chemical Engineer",
    description: "Designs chemical processes and plants for production of chemicals, fuels and materials.",
    subjects: ["Mathematics","Physical Science","Chemistry"],
    skills: ["Process design","Simulations","Safety"],
    salary: { entry: 230000, mid: 420000, senior: 800000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UP","UCT","Stellenbosch"]
  },

  "metallurgical-engineer": {
    field: "engineering",
    title: "Metallurgical Engineer",
    description: "Specialises in metals extraction, processing and materials development.",
    subjects: ["Mathematics","Chemistry","Physical Science"],
    skills: ["Materials science","Process control"],
    salary: { entry: 240000, mid: 430000, senior: 800000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Wits","UP","UCT"]
  },

  /* ---------------------------
     HEALTH & MEDICAL
     --------------------------- */
  "medical-doctor": {
    field: "health",
    title: "Medical Doctor (Physician)",
    description: "Diagnoses and treats patients, works in clinics and hospitals across specialities.",
    subjects: ["Life Science","Mathematics","Physical Science"],
    skills: ["Clinical skills","Communication","Decision making"],
    salary: { entry: 350000, mid: 650000, senior: 1200000 },
    jobMarketSA: { demand: "Very High", growth: "Growing", popularCities: ["Johannesburg","Cape Town","Durban"] },
    universities: ["UCT","Wits","UP","Stellenbosch"]
  },

  "nurse": {
    field: "health",
    title: "Nurse (General)",
    description: "Provides patient care, assists doctors and performs clinical duties in hospitals and clinics.",
    subjects: ["Life Science"],
    skills: ["Patient care","Clinical skills","Empathy"],
    salary: { entry: 150000, mid: 260000, senior: 400000 },
    jobMarketSA: { demand: "Very High", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["DUT","UCT Nursing School","University of Pretoria"]
  },

  "pharmacist": {
    field: "health",
    title: "Pharmacist",
    description: "Dispenses medicines, advises on pharmaceutical care and manages pharmacy operations.",
    subjects: ["Life Science","Chemistry"],
    skills: ["Pharmacology","Attention to detail","Customer service"],
    salary: { entry: 220000, mid: 420000, senior: 700000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Wits","UCT","UP"]
  },

  "dentist": {
    field: "health",
    title: "Dentist",
    description: "Diagnoses and treats oral health issues, performs dental procedures and surgeries.",
    subjects: ["Life Science","Physical Science"],
    skills: ["Clinical skills","Manual dexterity","Patient care"],
    salary: { entry: 300000, mid: 550000, senior: 1000000 },
    jobMarketSA: { demand: "Medium-High", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UCT","Wits","UP"]
  },

  "physiotherapist": {
    field: "health",
    title: "Physiotherapist",
    description: "Helps patients restore movement and manage pain through therapy and exercise.",
    subjects: ["Life Science"],
    skills: ["Manual therapy","Exercise prescription","Communication"],
    salary: { entry: 180000, mid: 320000, senior: 550000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UCT","UP","Wits"]
  },

  "radiographer": {
    field: "health",
    title: "Radiographer",
    description: "Performs imaging procedures such as X-rays, CT and MRI scans.",
    subjects: ["Physical Science","Mathematics"],
    skills: ["Imaging techniques","Attention to safety","Technical skills"],
    salary: { entry: 160000, mid: 300000, senior: 500000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Wits","UCT","UP"]
  },

  "occupational-therapist": {
    field: "health",
    title: "Occupational Therapist",
    description: "Helps patients regain skills for everyday living after injury or illness.",
    subjects: ["Life Science","Psychology"],
    skills: ["Therapeutic skills","Empathy","Assessment"],
    salary: { entry: 160000, mid: 300000, senior: 520000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["UCT","Wits","UP"]
  },

  /* ---------------------------
     BUSINESS, FINANCE & MANAGEMENT
     --------------------------- */
  "accountant": {
    field: "finance",
    title: "Accountant (CA/Chartered)",
    description: "Prepares financial statements, audits and advises on tax and finance.",
    subjects: ["Mathematics","Accounting","Business Studies"],
    skills: ["Financial reporting","Excel","Attention to detail"],
    salary: { entry: 180000, mid: 300000, senior: 550000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","Wits","UNISA"]
  },

  "financial-analyst": {
    field: "finance",
    title: "Financial Analyst",
    description: "Analyses financial data to assist investment and business decisions.",
    subjects: ["Mathematics","Economics","Accounting"],
    skills: ["Excel","Financial modelling","Research"],
    salary: { entry: 200000, mid: 380000, senior: 700000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Wits","UP","UCT"]
  },

  "business-analyst": {
    field: "business",
    title: "Business Analyst",
    description: "Gathers requirements, defines solutions and improves business processes.",
    subjects: ["Business Studies","Mathematics"],
    skills: ["Requirements analysis","Communication","Process mapping"],
    salary: { entry: 180000, mid: 360000, senior: 650000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Wits"]
  },

  "project-manager": {
    field: "business",
    title: "Project Manager",
    description: "Plans, runs and delivers projects ensuring scope, time and budget are met.",
    subjects: ["Business Studies","Mathematics"],
    skills: ["Planning","Leadership","Risk management"],
    salary: { entry: 240000, mid: 450000, senior: 800000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Varsity College"]
  },

  "human-resources-manager": {
    field: "business",
    title: "Human Resources Manager",
    description: "Manages recruitment, staff development and employee relations.",
    subjects: ["Business Studies","English"],
    skills: ["Recruitment","People management","Labour law"],
    salary: { entry: 200000, mid: 380000, senior: 700000 },
    jobMarketSA: { demand: "Medium-High", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UNISA","UP","UJ"]
  },

  "auditor": {
    field: "finance",
    title: "Auditor",
    description: "Checks financial records for accuracy and compliance, internal or external.",
    subjects: ["Accounting","Mathematics"],
    skills: ["Auditing standards","Detail orientation","Reporting"],
    salary: { entry: 180000, mid: 340000, senior: 600000 },
    jobMarketSA: { demand: "Medium-High", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","Wits","UNISA"]
  },

  "economist": {
    field: "business",
    title: "Economist",
    description: "Analyses economic data, advises on policy and forecasts trends.",
    subjects: ["Economics","Mathematics"],
    skills: ["Data analysis","Research","Modelling"],
    salary: { entry: 200000, mid: 420000, senior: 800000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UCT","UP","Wits"]
  },

  /* ---------------------------
     EDUCATION & TEACHING
     --------------------------- */
  "foundation-phase-teacher": {
    field: "education",
    title: "Foundation Phase Teacher",
    description: "Teaches young children (Grades R-3) foundational literacy and numeracy skills.",
    subjects: ["English","Life Orientation"],
    skills: ["Classroom management","Patience","Instruction"],
    salary: { entry: 120000, mid: 220000, senior: 350000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["UNISA","UP","UCT"]
  },

  "high-school-teacher": {
    field: "education",
    title: "High School Teacher",
    description: "Teaches a specific subject at secondary school level and prepares learners for exams.",
    subjects: ["Subject-specific","Teaching Methodology"],
    skills: ["Instruction","Assessment","Classroom management"],
    salary: { entry: 140000, mid: 260000, senior: 420000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["UP","UCT","Wits"]
  },

  "lecturer": {
    field: "education",
    title: "Lecturer (Higher Education)",
    description: "Teaches and researches at a university or college, often holding a postgraduate degree.",
    subjects: ["Subject-specific"],
    skills: ["Teaching","Research","Presentation"],
    salary: { entry: 250000, mid: 450000, senior: 850000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Wits"]
  },

  "special-needs-educator": {
    field: "education",
    title: "Special Needs Educator",
    description: "Works with learners with disabilities to provide adapted learning support.",
    subjects: ["Education","Psychology"],
    skills: ["Differentiation","Patience","Assessment"],
    salary: { entry: 140000, mid: 260000, senior: 420000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["UNISA","UP","UCT"]
  },

  /* ---------------------------
     LAW & JUSTICE
     --------------------------- */
  "lawyer": {
    field: "law",
    title: "Lawyer / Attorney",
    description: "Represents clients, gives legal advice and prepares legal documents in various areas of law.",
    subjects: ["English","History","Afrikaans/Language"],
    skills: ["Legal research","Advocacy","Writing"],
    salary: { entry: 200000, mid: 450000, senior: 900000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Wits"]
  },

  "advocate": {
    field: "law",
    title: "Advocate (Barrister)",
    description: "Specialises in court advocacy and litigation, often works after gaining experience as an attorney.",
    subjects: ["Law","English"],
    skills: ["Courtroom advocacy","Legal strategy","Research"],
    salary: { entry: 250000, mid: 500000, senior: 1000000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UP","UCT","Wits"]
  },

  "paralegal": {
    field: "law",
    title: "Paralegal",
    description: "Supports lawyers by preparing documents, doing research and managing files.",
    subjects: ["English","Business Studies"],
    skills: ["Legal drafting","Organisation","Research"],
    salary: { entry: 90000, mid: 180000, senior: 320000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","UNISA"]
  },

  /* ---------------------------
     ARTS, DESIGN & MEDIA
     --------------------------- */
  "graphic-designer": {
    field: "arts",
    title: "Graphic Designer",
    description: "Creates visual content for brands, print and digital media using design tools.",
    subjects: ["Visual Arts","Design"],
    skills: ["Photoshop","Illustrator","Typography","Creativity"],
    salary: { entry: 140000, mid: 240000, senior: 380000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["DUT","UJ","Cput"]
  },

  "ui-ux-designer": {
    field: "arts",
    title: "UI / UX Designer",
    description: "Designs user interfaces and experiences for websites and apps to improve usability.",
    subjects: ["Design","Information Technology"],
    skills: ["Wireframing","Prototyping","User research","Figma"],
    salary: { entry: 180000, mid: 340000, senior: 620000 },
    jobMarketSA: { demand: "High", growth: "Fast", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UP","UCT","VUT"]
  },

  "journalist": {
    field: "arts",
    title: "Journalist",
    description: "Researches and writes news stories for print, online and broadcast media.",
    subjects: ["English","History"],
    skills: ["Reporting","Writing","Interviewing"],
    salary: { entry: 120000, mid: 230000, senior: 400000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["UCT","Rhodes","Wits"]
  },

  "photographer": {
    field: "arts",
    title: "Photographer",
    description: "Captures images for events, commercial projects or editorial use.",
    subjects: ["Visual Arts"],
    skills: ["Camera skills","Composition","Editing"],
    salary: { entry: 90000, mid: 200000, senior: 400000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["DUT","Private Colleges"]
  },

  "animator": {
    field: "arts",
    title: "Animator",
    description: "Produces animated content for film, games, advertising and web.",
    subjects: ["Art","Design"],
    skills: ["After Effects","3D modelling","Creativity"],
    salary: { entry: 120000, mid: 260000, senior: 480000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town"] },
    universities: ["VUT","Private Animation Schools"]
  },

  /* ---------------------------
     HOSPITALITY & TOURISM
     --------------------------- */
  "chef": {
    field: "hospitality",
    title: "Chef",
    description: "Prepares meals in restaurants, hotels or catering services and develops menus.",
    subjects: ["Hospitality Studies"],
    skills: ["Food preparation","Menu planning","Time management"],
    salary: { entry: 90000, mid: 180000, senior: 420000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town","Durban"] },
    universities: ["Culinary Schools","TVET Colleges"]
  },

  "hotel-manager": {
    field: "hospitality",
    title: "Hotel Manager",
    description: "Oversees hotel operations, guest services and staff management.",
    subjects: ["Business Studies","Hospitality"],
    skills: ["Operations","Customer service","Leadership"],
    salary: { entry: 160000, mid: 320000, senior: 600000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["Cput","UNISA","Private Colleges"]
  },

  "tour-guide": {
    field: "hospitality",
    title: "Tour Guide",
    description: "Leads tourists on tours, provides historical and cultural information.",
    subjects: ["Geography","History"],
    skills: ["Communication","Local knowledge","Language skills"],
    salary: { entry: 60000, mid: 110000, senior: 220000 },
    jobMarketSA: { demand: "Seasonal", growth: "Growing", popularCities: ["Cape Town","Kruger Park"] },
    universities: ["Tourism Colleges","TVET"]
  },

  "event-planner": {
    field: "hospitality",
    title: "Event Planner",
    description: "Organises conferences, weddings and corporate events from concept to delivery.",
    subjects: ["Business Studies"],
    skills: ["Organisation","Vendor management","Negotiation"],
    salary: { entry: 90000, mid: 200000, senior: 450000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Private Colleges","TVET"]
  },

  /* ---------------------------
     AGRICULTURE & ENVIRONMENT
     --------------------------- */
  "agricultural-scientist": {
    field: "agriculture",
    title: "Agricultural Scientist",
    description: "Researches and improves farming methods, crop yields and livestock health.",
    subjects: ["Biology","Physical Science"],
    skills: ["Research","Soil science","Data analysis"],
    salary: { entry: 140000, mid: 300000, senior: 520000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Gauteng","Eastern Cape"] },
    universities: ["UP","Stellenbosch","UCT"]
  },

  "farmer-commercial": {
    field: "agriculture",
    title: "Commercial Farmer",
    description: "Runs and manages farm operations producing crops and/or livestock for sale.",
    subjects: ["Agricultural Science","Biology"],
    skills: ["Farm management","Machinery operation","Economics"],
    salary: { entry: 90000, mid: 250000, senior: 600000 },
    jobMarketSA: { demand: "Medium", growth: "Variable", popularCities: ["Rural areas"] },
    universities: ["Agricultural Colleges","Stellenbosch"]
  },

  "environmental-scientist": {
    field: "agriculture",
    title: "Environmental Scientist",
    description: "Works on conservation, pollution control and environmental assessments.",
    subjects: ["Biology","Physical Science"],
    skills: ["Fieldwork","GIS","Environmental law knowledge"],
    salary: { entry: 150000, mid: 320000, senior: 600000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town","Durban"] },
    universities: ["UCT","UP","Stellenbosch"]
  },

  "soil-technician": {
    field: "agriculture",
    title: "Soil Technician",
    description: "Performs soil tests, advises on crop and soil management.",
    subjects: ["Biology","Physical Science"],
    skills: ["Laboratory work","Sampling","Reporting"],
    salary: { entry: 90000, mid: 160000, senior: 300000 },
    jobMarketSA: { demand: "Low-Medium", growth: "Stable", popularCities: ["Rural areas"] },
    universities: ["Agricultural Colleges","TVET"]
  },

  /* ---------------------------
     TRANSPORT & LOGISTICS
     --------------------------- */
  "logistics-manager": {
    field: "transport",
    title: "Logistics Manager",
    description: "Oversees warehousing, distribution and supply chain operations.",
    subjects: ["Business Studies","Mathematics"],
    skills: ["Supply chain","Planning","ERP systems"],
    salary: { entry: 180000, mid: 360000, senior: 700000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Durban","Cape Town"] },
    universities: ["UP","UJ","DUT"]
  },

  "supply-chain-analyst": {
    field: "transport",
    title: "Supply Chain Analyst",
    description: "Analyses data to improve supply chain efficiency and reduce costs.",
    subjects: ["Mathematics","Business Studies"],
    skills: ["Excel","SQL","Forecasting"],
    salary: { entry: 160000, mid: 320000, senior: 550000 },
    jobMarketSA: { demand: "High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","UJ"]
  },

  "truck-driver": {
    field: "transport",
    title: "Truck Driver",
    description: "Transports goods across local and regional routes; requires appropriate driving license.",
    subjects: ["Driving training"],
    skills: ["Vehicle handling","Navigation","Time management"],
    salary: { entry: 90000, mid: 160000, senior: 260000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["Truck driving schools"]
  },

  "pilot-commercial": {
    field: "transport",
    title: "Commercial Pilot",
    description: "Operates aircraft commercially; requires rigorous flight training and licensing.",
    subjects: ["Mathematics","Physics"],
    skills: ["Navigation","Decision making","Aviation systems"],
    salary: { entry: 300000, mid: 700000, senior: 1500000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Flight schools","UP Aviation Programmes"]
  },

  /* ---------------------------
     MANUFACTURING & PRODUCTION
     --------------------------- */
  "production-manager": {
    field: "manufacturing",
    title: "Production Manager",
    description: "Manages manufacturing operations, monitors output quality and schedules.",
    subjects: ["Mathematics","Business Studies"],
    skills: ["Operations management","Lean manufacturing","Quality control"],
    salary: { entry: 180000, mid: 380000, senior: 720000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Ekurhuleni","Port Elizabeth"] },
    universities: ["TUT","UJ","UP"]
  },

  "quality-controller": {
    field: "manufacturing",
    title: "Quality Controller",
    description: "Ensures products meet quality and safety standards in production lines.",
    subjects: ["Physical Science","Mathematics"],
    skills: ["Inspection","Testing","Standards knowledge"],
    salary: { entry: 90000, mid: 180000, senior: 320000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Industrial hubs"] },
    universities: ["TVET Colleges","Private training"]
  },

  "factory-technician": {
    field: "manufacturing",
    title: "Factory Technician",
    description: "Operates and maintains manufacturing equipment and machinery.",
    subjects: ["Technical Maths","Physical Science"],
    skills: ["Machinery operation","Maintenance","Safety"],
    salary: { entry: 90000, mid: 180000, senior: 300000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Industrial areas"] },
    universities: ["TVET Colleges","Technical Colleges"]
  },

  /* ---------------------------
     SECURITY & DEFENCE
     --------------------------- */
  "police-officer": {
    field: "security",
    title: "Police Officer",
    description: "Maintains public order, enforces laws and conducts investigations.",
    subjects: ["Life Orientation","Physical fitness"],
    skills: ["Law enforcement","Investigation","Communication"],
    salary: { entry: 90000, mid: 180000, senior: 350000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["Police training academies"]
  },

  "security-guard": {
    field: "security",
    title: "Security Guard",
    description: "Protects property and people, conducts patrols and access control.",
    subjects: ["Security training"],
    skills: ["Observation","Conflict management","Physical fitness"],
    salary: { entry: 60000, mid: 110000, senior: 200000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["Security training colleges"]
  },

  "forensic-analyst": {
    field: "security",
    title: "Forensic Analyst",
    description: "Analyses crime scene evidence and provides scientific reports for investigations.",
    subjects: ["Physical Science","Biology","Chemistry"],
    skills: ["Lab techniques","Attention to detail","Reporting"],
    salary: { entry: 140000, mid: 300000, senior: 550000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UCT","UP","Wits"]
  },

  /* ---------------------------
     HUMANITIES & SOCIAL SCIENCES
     --------------------------- */
  "psychologist": {
    field: "social-science",
    title: "Psychologist",
    description: "Studies behaviour, provides counselling and mental health services.",
    subjects: ["Psychology","Life Orientation"],
    skills: ["Assessment","Counselling","Research"],
    salary: { entry: 140000, mid: 320000, senior: 600000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["UCT","UP","Wits"]
  },

  "social-worker": {
    field: "social-science",
    title: "Social Worker",
    description: "Supports individuals, families and communities to improve wellbeing and access services.",
    subjects: ["Life Orientation","Social Sciences"],
    skills: ["Counselling","Case management","Advocacy"],
    salary: { entry: 90000, mid: 180000, senior: 320000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["UP","UCT","UJ"]
  },

  "historian": {
    field: "social-science",
    title: "Historian / Researcher",
    description: "Researches, records and interprets historical events for education and publications.",
    subjects: ["History","English"],
    skills: ["Research","Writing","Analysis"],
    salary: { entry: 90000, mid: 180000, senior: 360000 },
    jobMarketSA: { demand: "Low-Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["UCT","UP","Wits"]
  },

  /* ---------------------------
     MARKETING & COMMUNICATIONS
     --------------------------- */
  "digital-marketer": {
    field: "marketing",
    title: "Digital Marketer",
    description: "Plans and executes online marketing campaigns including social media and SEM.",
    subjects: ["Business Studies","Information Technology"],
    skills: ["SEO","Content","Analytics","Social media"],
    salary: { entry: 120000, mid: 280000, senior: 520000 },
    jobMarketSA: { demand: "High", growth: "Fast", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","UCT","Private Colleges"]
  },

  "brand-manager": {
    field: "marketing",
    title: "Brand Manager",
    description: "Develops brand strategy, manages campaigns and ensures brand consistency.",
    subjects: ["Business Studies","Economics"],
    skills: ["Marketing strategy","Communication","Project management"],
    salary: { entry: 180000, mid: 380000, senior: 750000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","Wits","UCT"]
  },

  "public-relations-officer": {
    field: "marketing",
    title: "Public Relations Officer",
    description: "Manages public image, media relations and stakeholder communications.",
    subjects: ["English","Business Studies"],
    skills: ["Writing","Media handling","Crisis communication"],
    salary: { entry: 120000, mid: 250000, senior: 450000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["UCT","Rhodes","UJ"]
  },

  /* ---------------------------
     TRADES & TECHNICAL
     --------------------------- */
  "electrician": {
    field: "trades",
    title: "Electrician",
    description: "Installs and repairs electrical systems in homes, businesses and industry.",
    subjects: ["Technical Maths","Physical Science"],
    skills: ["Wiring","Troubleshooting","Safety compliance"],
    salary: { entry: 90000, mid: 220000, senior: 420000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","Apprenticeships"]
  },

  "plumber": {
    field: "trades",
    title: "Plumber",
    description: "Installs and repairs water, gas and drainage systems in buildings.",
    subjects: ["Technical Maths"],
    skills: ["Pipework","Welding","Problem solving"],
    salary: { entry: 80000, mid: 180000, senior: 350000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","Apprenticeships"]
  },

  "carpenter": {
    field: "trades",
    title: "Carpenter",
    description: "Builds and repairs wooden structures, fixtures and cabinetry.",
    subjects: ["Technical Drawing"],
    skills: ["Joinery","Measuring","Finishing"],
    salary: { entry: 80000, mid: 170000, senior: 320000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","Apprenticeships"]
  },

  "welder": {
    field: "trades",
    title: "Welder",
    description: "Joins metal components using welding techniques in manufacturing and construction.",
    subjects: ["Technical Maths"],
    skills: ["MIG/TIG welding","Metalwork","Blueprint reading"],
    salary: { entry: 85000, mid: 170000, senior: 330000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Industrial hubs"] },
    universities: ["TVET Colleges","Apprenticeships"]
  },

  "auto-mechanic": {
    field: "trades",
    title: "Auto Mechanic / Technician",
    description: "Diagnoses and repairs vehicle systems and performs maintenance.",
    subjects: ["Mechanical Technology","Technical Maths"],
    skills: ["Engine repair","Diagnostics","Electronics"],
    salary: { entry: 90000, mid: 200000, senior: 380000 },
    jobMarketSA: { demand: "High", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","Apprenticeships"]
  },

  /* ---------------------------
     SCIENCE & RESEARCH
     --------------------------- */
  "research-scientist": {
    field: "science",
    title: "Research Scientist",
    description: "Conducts experiments and research in fields like chemistry, biology and physics.",
    subjects: ["Mathematics","Physical Science","Biology"],
    skills: ["Research methods","Data analysis","Lab techniques"],
    salary: { entry: 160000, mid: 340000, senior: 700000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UCT","UP","Wits","Stellenbosch"]
  },

  "lab-technician": {
    field: "science",
    title: "Laboratory Technician",
    description: "Supports scientific research and testing in laboratories by performing tests and maintaining equipment.",
    subjects: ["Physical Science","Biology"],
    skills: ["Lab techniques","Record keeping","Safety"],
    salary: { entry: 90000, mid: 170000, senior: 320000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","University Science Departments"]
  },

  /* ---------------------------
     PUBLIC SERVICES & GOVERNMENT
     --------------------------- */
  "policy-analyst": {
    field: "public-services",
    title: "Policy Analyst",
    description: "Researches public issues and advises government or NGOs on policy decisions.",
    subjects: ["Economics","Political Science"],
    skills: ["Research","Report writing","Stakeholder engagement"],
    salary: { entry: 160000, mid: 340000, senior: 650000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Pretoria","Cape Town"] },
    universities: ["UCT","UP","Wits"]
  },

  "social-development-worker": {
    field: "public-services",
    title: "Social Development Worker",
    description: "Designs and implements community-level development programs and services.",
    subjects: ["Social Sciences"],
    skills: ["Programme management","Community engagement","Monitoring & evaluation"],
    salary: { entry: 90000, mid: 200000, senior: 420000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["UNISA","UP","UCT"]
  },

  /* ---------------------------
     CONSTRUCTION & ARCHITECTURE
     --------------------------- */
  "architect": {
    field: "construction",
    title: "Architect",
    description: "Designs buildings and coordinates projects from concept to construction.",
    subjects: ["Mathematics","Visual Arts","Physical Science"],
    skills: ["Design","AutoCAD","3D modelling"],
    salary: { entry: 200000, mid: 420000, senior: 900000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UCT","UP","Wits","Stellenbosch"]
  },

  "quantity-surveyor": {
    field: "construction",
    title: "Quantity Surveyor",
    description: "Manages construction costs, contracts and procurement.",
    subjects: ["Mathematics","Business Studies"],
    skills: ["Cost estimating","Contract law","Procurement"],
    salary: { entry: 160000, mid: 360000, senior: 700000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["National hubs"] },
    universities: ["UP","UCT","Stellenbosch"]
  },

  /* ---------------------------
     ADD-ONS: COMMON/POPULAR CAREERS
     --------------------------- */
  "marketing-manager": {
    field: "marketing",
    title: "Marketing Manager",
    description: "Leads marketing strategy, campaigns and brand positioning.",
    subjects: ["Business Studies","Economics"],
    skills: ["Strategy","Analytics","Communication"],
    salary: { entry: 180000, mid: 400000, senior: 800000 },
    jobMarketSA: { demand: "Medium-High", growth: "Growing", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["UP","Wits","UCT"]
  },

  "insurance-underwriter": {
    field: "finance",
    title: "Insurance Underwriter",
    description: "Evaluates risk and determines insurance terms and pricing.",
    subjects: ["Mathematics","Economics"],
    skills: ["Risk assessment","Analytics","Attention to detail"],
    salary: { entry: 150000, mid: 300000, senior: 600000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Johannesburg"] },
    universities: ["UNISA","UP"]
  },

  "phlebotomist": {
    field: "health",
    title: "Phlebotomist",
    description: "Collects blood samples for testing in clinics and labs.",
    subjects: ["Life Science"],
    skills: ["Sample collection","Record keeping","Patient care"],
    salary: { entry: 70000, mid: 120000, senior: 220000 },
    jobMarketSA: { demand: "Medium", growth: "Stable", popularCities: ["Nationwide"] },
    universities: ["TVET Colleges","Hospital Training"]
  },

  "veterinarian": {
    field: "health",
    title: "Veterinarian",
    description: "Cares for animal health, diagnoses and treats animals in clinics and farms.",
    subjects: ["Biology","Physical Science"],
    skills: ["Clinical skills","Surgery","Animal care"],
    salary: { entry: 180000, mid: 380000, senior: 700000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Nationwide"] },
    universities: ["UP","UCT","Wits"]
  },

  "ux-researcher": {
    field: "it",
    title: "UX Researcher",
    description: "Studies users to inform product design and improve usability.",
    subjects: ["Psychology","Design"],
    skills: ["User research","Interviewing","Analysis"],
    salary: { entry: 160000, mid: 320000, senior: 600000 },
    jobMarketSA: { demand: "Medium-High", growth: "Growing", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["UP","UCT","Private Colleges"]
  },

  "seo-specialist": {
    field: "marketing",
    title: "SEO Specialist",
    description: "Optimises websites to rank better in search engines and drive organic traffic.",
    subjects: ["Information Technology","Business Studies"],
    skills: ["SEO tools","Content strategy","Analytics"],
    salary: { entry: 120000, mid: 250000, senior: 450000 },
    jobMarketSA: { demand: "High", growth: "Fast", popularCities: ["Johannesburg","Cape Town"] },
    universities: ["Private Colleges","Online certifications"]
  },

  "barista-coffee-roaster": {
    field: "hospitality",
    title: "Barista / Coffee Roaster",
    description: "Prepares coffee beverages and manages roasting for cafes and coffee shops.",
    subjects: ["Hospitality Studies"],
    skills: ["Coffee brewing","Customer service","Consistency"],
    salary: { entry: 60000, mid: 120000, senior: 220000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Cape Town","Johannesburg"] },
    universities: ["Short courses","Hospitality colleges"]
  },

  "occupational-health-and-safety-officer": {
    field: "public-services",
    title: "OHS Officer",
    description: "Monitors workplace safety standards and ensures compliance with legislation.",
    subjects: ["Physical Science","Life Orientation"],
    skills: ["Risk assessment","Inspections","Reporting"],
    salary: { entry: 120000, mid: 260000, senior: 500000 },
    jobMarketSA: { demand: "Medium", growth: "Growing", popularCities: ["Industrial areas"] },
    universities: ["TVET Colleges","Private training"]
  },

  /* ---------------------------
     END OF DATA
     --------------------------- */
};

export default careers;
