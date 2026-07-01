// Portfolio data — extracted from all three resumes and merged intelligently

export const personal = {
  name: "Prasad Mankar",
  title: "Software Engineer | AI/ML Engineer | Mobile App Developer",
  tagline:
    "Building intelligent software, AI systems, and scalable applications that solve real-world problems.",
  email: "prasadmankar153@gmail.com",
  phone: "+91 9665140463",
  location: "India",
  linkedin: "https://www.linkedin.com/in/prasad-mankar/",
  github: "https://github.com/PrasadMankar1309",
  cgpa: "7.90/10",
  college: "St. Vincent Pallotti College of Engineering & Technology",
  degree: "B.Tech in Information Technology",
  graduationYear: "2026",
  resumeUrl: "#",
};

export const typewriterWords = [
  "Software Engineer",
  "AI/ML Engineer",
  "Mobile App Developer",
  "IEEE Researcher",
  "Full-Stack Developer",
  "LLM App Builder",
];

export const stats = [
  { label: "Projects Built", value: "9+" },
  { label: "IEEE Publications", value: "2" },
  { label: "Farmers Served", value: "500+" },
  { label: "Hackathon Rank", value: "Top 16" },
];

export const skills: Record<
  string,
  { name: string; level: number }[]
> = {
  "Software Engineering": [
    { name: "Java", level: 90 },
    { name: "Python", level: 92 },
    { name: "JavaScript", level: 88 },
    { name: "TypeScript", level: 82 },
    { name: "Node.js", level: 85 },
    { name: "React.js", level: 88 },
    { name: "Spring Boot", level: 78 },
    { name: "FastAPI", level: 80 },
    { name: "Express.js", level: 83 },
    { name: "REST APIs", level: 92 },
    { name: "DSA", level: 85 },
    { name: "OOP", level: 90 },
  ],
  "AI / ML": [
    { name: "TensorFlow", level: 88 },
    { name: "PyTorch", level: 82 },
    { name: "Scikit-learn", level: 90 },
    { name: "NLP / spaCy", level: 85 },
    { name: "OpenCV", level: 80 },
    { name: "LangChain", level: 78 },
    { name: "LlamaIndex", level: 75 },
    { name: "RAG Systems", level: 78 },
    { name: "Agentic AI", level: 72 },
    { name: "CNN / Deep Learning", level: 85 },
    { name: "Prompt Engineering", level: 88 },
    { name: "Federated Learning", level: 72 },
  ],
  "Mobile Dev": [
    { name: "Flutter / Dart", level: 90 },
    { name: "React Native", level: 80 },
    { name: "Android SDK", level: 82 },
    { name: "Firebase", level: 90 },
    { name: "FCM Push Notifications", level: 88 },
    { name: "Google Maps API", level: 85 },
    { name: "Riverpod / Provider", level: 80 },
    { name: "Geo-tagging", level: 85 },
    { name: "Expo", level: 75 },
  ],
  Databases: [
    { name: "MySQL", level: 88 },
    { name: "MongoDB", level: 82 },
    { name: "Firebase Firestore", level: 90 },
    { name: "SQLite", level: 80 },
    { name: "Supabase", level: 75 },
    { name: "Cloud Firestore", level: 85 },
  ],
  "Tools & DevOps": [
    { name: "Docker", level: 78 },
    { name: "Git / GitHub", level: 92 },
    { name: "Postman", level: 88 },
    { name: "Android Studio", level: 85 },
    { name: "VS Code", level: 95 },
    { name: "Figma", level: 72 },
    { name: "Jupyter / Colab", level: 88 },
  ],
};

export const experience = [
  {
    company: "Northern Lights Analytics",
    role: "Software Developer / ML Engineer / Mobile Developer Intern",
    period: "Jan 2025 – May 2026",
    location: "Nagpur",
    type: "AI/ML · Mobile · Full-Stack",
    highlights: [
      "Built cross-platform AI-powered crop insurance Flutter app with geotagged image capture, FCM push notifications, and Firebase real-time sync — cutting claim response time by 40% and onboarding 500+ active farmers",
      "Deployed AI/ML incident validation modules using ML classifiers, significantly reducing false-positive claim submissions and improving prediction reliability",
      "Led Agile sprint planning as ML project lead — managed data requirements, tracked model development milestones, and coordinated cross-functional team deliverables",
      "Implemented role-based dashboards (farmer/admin/agent), offline data caching, and OTP-based authentication for security across low-connectivity environments",
    ],
    liveUrl: "#",
    githubUrl: "#",
    logo: "NLA",
    color: "from-violet-500 to-indigo-600",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/20",
  },
  {
    company: "Asterisc Technocrat",
    role: "Android Developer Intern",
    period: "Jul 2023 – Aug 2023",
    location: "Nagpur",
    type: "Mobile · Android",
    highlights: [
      "Built Blood Donation Android app with real-time donor-recipient matching, live availability tracking, and FCM notifications — boosted platform engagement by 70%",
      "Developed Food Donation Android app with Google Maps API for location-based donor discovery and real-time communication workflows",
      "Both apps deployed to live users within the internship period with 70% increased platform engagement",
    ],
    githubUrl: "https://github.com/PrasadMankar1309",
    logo: "AT",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
  },
  {
    company: "Compilers Technology",
    role: "Software Engineer Intern",
    period: "Jul 2022 – Aug 2022",
    location: "Amravati",
    type: "Full-Stack · Backend",
    highlights: [
      "Designed and developed a Fee Management System in Java with MySQL, automating fee collection, payment reconciliation, and student record workflows for college administrative staff",
      "Built Pharmacy Management System using Python + MySQL — automated reconciliation and inventory workflows, cutting manual effort by 90%",
      "Improved financial transparency and reduced administrative paperwork significantly",
    ],
    githubUrl: "https://github.com/PrasadMankar1309",
    logo: "CT",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
  },
];

export const projects = [
  {
    title: "AI-Powered Crop Insurance Platform",
    description:
      "Cross-platform Flutter mobile app with geotagged image reporting, AI incident validation, real-time claim processing, and role-based dashboards serving 500+ active farmers.",
    problem:
      "Farmers suffered delayed crop insurance claims due to manual inspection, high false positives, and lack of real-time communication.",
    solution:
      "Built full-stack platform integrating AI/ML image classification, Flutter frontend, Firebase backend, and FCM notifications.",
    impact: "500+ farmers · 40% faster claims · 2 deployment cycles",
    tech: ["Flutter", "Dart", "Firebase", "FCM", "TensorFlow", "Python", "REST API", "Geo-tagging"],
    github: "https://github.com/PrasadMankar1309/INSURANCE_APP",
    live: "#",
    featured: true,
    category: "AI/ML · Mobile",
    color: "from-violet-500 to-purple-600",
    iconColor: "text-violet-400",
  },
  {
    title: "Student ERP System",
    description:
      "Full-stack college ERP with geo-tagged GPS attendance, digital leave management, real-time complaint tracking dashboard, and multi-role portals for faculty, admin, and students.",
    problem:
      "Manual administrative processes caused paperwork overload and delayed responses for students and faculty.",
    solution:
      "Node.js + React.js SaaS with REST APIs, geo-tagged attendance, MySQL, and automated workflows.",
    impact: "40% less paperwork · 100+ students · Multi-role portals",
    tech: ["Node.js", "React.js", "REST API", "MySQL", "Geo-tagging", "JavaScript"],
    github: "https://github.com/PrasadMankar1309",
    live: "#",
    featured: true,
    category: "Full-Stack",
    color: "from-blue-500 to-cyan-600",
    iconColor: "text-blue-400",
  },
  {
    title: "Real-Time Pharmacy Ordering Platform",
    description:
      "Full-stack medicine ordering platform with prescription upload, live GPS delivery tracking, OTP auth, and pharmacy management dashboard.",
    problem:
      "Fragmented pharmacy ordering with no live tracking increased patient wait times and order errors.",
    solution:
      "React.js + Python platform with REST APIs, MySQL, real-time GPS tracking, and automated pharmacy dashboard.",
    impact: "40% reduced wait time · 35% better fulfillment efficiency",
    tech: ["Python", "React.js", "REST API", "MySQL", "Flask", "Firebase", "Google Maps API"],
    github: "https://github.com/PrasadMankar1309/MediReach_User",
    live: "#",
    featured: true,
    category: "Full-Stack",
    color: "from-cyan-500 to-teal-600",
    iconColor: "text-cyan-400",
  },
  {
    title: "Birth Outcome Prediction System",
    description:
      "Real-time web ML tool analyzing pregnancy parameters to predict delivery mode (Normal/C-section) with high accuracy, deployed via Flask for clinical use.",
    problem:
      "Healthcare providers lacked data-driven tools to predict delivery mode early, risking delayed interventions.",
    solution:
      "ML pipeline with Scikit-learn + TensorFlow, deployed as Flask REST API with clean clinical UI.",
    impact: "95%+ accuracy · Clinical-use interface for healthcare providers",
    tech: ["Python", "Scikit-learn", "TensorFlow", "NumPy", "Pandas", "Flask"],
    github: "https://github.com/PrasadMankar1309",
    live: "#",
    featured: false,
    category: "AI/ML",
    color: "from-rose-500 to-pink-600",
    iconColor: "text-rose-400",
  },
  {
    title: "EEG Depression Classification",
    description:
      "Hybrid deep learning system classifying depression severity from EEG brain signals — published in IEEE Xplore 2025.",
    problem:
      "Depression diagnosis relied on subjective assessment with no objective signal-based classification.",
    solution:
      "Hybrid ML pipeline combining CNN and traditional classifiers on EEG signals with advanced feature engineering.",
    impact: "IEEE Xplore 2025 · International AI Paper Award Winner",
    tech: ["Python", "TensorFlow", "CNN", "EEG", "NumPy", "Scikit-learn"],
    github: "https://github.com/PrasadMankar1309/EEG",
    live: "https://ieeexplore.ieee.org/document/11070695",
    featured: true,
    category: "Research · AI/ML",
    color: "from-amber-500 to-yellow-600",
    iconColor: "text-amber-400",
  },
  {
    title: "Lumpy Skin Disease Detection",
    description:
      "CNN multi-classifier ensemble detecting Lumpy Skin Disease from cattle images — published in IEEE Xplore 2025.",
    problem:
      "Manual veterinary inspection for Lumpy Skin Disease was slow and inaccurate, causing livestock losses.",
    solution:
      "CNN multi-classifier ensemble with data augmentation and transfer learning trained on cattle imagery.",
    impact: "IEEE Xplore 2025 · High detection accuracy across CNN architectures",
    tech: ["Python", "TensorFlow", "CNN", "OpenCV", "Transfer Learning", "Scikit-learn"],
    github: "https://github.com/PrasadMankar1309",
    live: "https://ieeexplore.ieee.org/document/11070341",
    featured: false,
    category: "Research · AI/ML",
    color: "from-emerald-500 to-green-600",
    iconColor: "text-emerald-400",
  },
  {
    title: "Climate-Based Crop Planning System",
    description:
      "Data-intelligent ML decision system for crop planning based on climate patterns and disease risk modeling — published in IJRCIT 2024.",
    problem:
      "Farmers lacked scientific, data-driven guidance on crop planning based on climate and disease risk.",
    solution:
      "ML pipeline with Scikit-learn and Pandas integrating climate datasets for actionable crop recommendations.",
    impact: "IJRCIT 2024 · Data-driven agricultural intelligence",
    tech: ["Python", "Scikit-learn", "Pandas", "ML", "Data Analysis"],
    github: "https://github.com/PrasadMankar1309",
    live: "https://ijrcit.co.in/downloads/special_issue/volume_2/issue_1/43.pdf",
    featured: false,
    category: "Research · AI/ML",
    color: "from-lime-500 to-green-600",
    iconColor: "text-lime-400",
  },
  {
    title: "Blood Donation App",
    description:
      "Android app with real-time donor-recipient matching, live availability tracking, and FCM push notifications — boosted engagement by 70%.",
    problem:
      "Blood seekers faced delays finding donors due to no real-time matching or communication system.",
    solution:
      "Android app with live donor matching, Firebase real-time DB, FCM notifications, and Google Maps.",
    impact: "70% engagement boost · Deployed to live users",
    tech: ["Android", "Java", "Firebase", "FCM", "Google Maps API"],
    github: "https://github.com/PrasadMankar1309/Blood_Bank-Android-App",
    live: "#",
    featured: false,
    category: "Mobile",
    color: "from-red-500 to-rose-600",
    iconColor: "text-red-400",
  },
  {
    title: "Food Donation App",
    description:
      "Android app enabling location-based food donor discovery via Google Maps API with real-time communication workflows.",
    problem:
      "Food surplus at restaurants went to waste with no platform to connect donors and needy individuals.",
    solution:
      "Android app with Google Maps donor discovery, Firebase real-time DB, and FCM communication.",
    impact: "70% engagement boost · Deployed to live users",
    tech: ["Android", "Java", "Firebase", "Google Maps API", "FCM"],
    github: "https://github.com/PrasadMankar1309",
    live: "#",
    featured: false,
    category: "Mobile",
    color: "from-orange-500 to-amber-600",
    iconColor: "text-orange-400",
  },
];

export const research = [
  {
    title:
      "Enhanced Classification of Depression Through EEG and Hybrid ANFIS-GA Systems",
    journal: "IEEE Xplore",
    year: "2025",
    type: "Conference Paper",
    description:
      "Novel hybrid ML pipeline combining EEG signal processing with ANFIS-GA optimization for automated and enhanced classification of depression.",
    tags: ["EEG", "ANFIS", "Genetic Algorithm", "Hybrid Systems", "Depression"],
    doi: "https://ieeexplore.ieee.org/document/11070695",
    impact: "International AI Paper Award Winner",
    color: "from-violet-500 to-indigo-600",
    borderColor: "border-violet-500/30",
    icon: "🧠",
  },
  {
    title:
      "Enhancing Lumpy Skin Disease Detection Accuracy through CNN-Based Feature Extraction and Multi-Classifier Systems",
    journal: "IEEE Xplore",
    year: "2025",
    type: "Conference Paper",
    description:
      "Multi-classifier CNN ensemble for accurate detection of Lumpy Skin Disease from cattle images. Addresses veterinary AI gap in livestock disease management with high cross-architecture accuracy.",
    tags: ["CNN", "Computer Vision", "Veterinary AI", "Transfer Learning", "Detection"],
    doi: "https://ieeexplore.ieee.org/document/11070341",
    impact: "High-accuracy cross-architecture detection",
    color: "from-emerald-500 to-teal-600",
    borderColor: "border-emerald-500/30",
    icon: "🔬",
  },
  {
    title:
      "Climate Based Crop Planning with Disease Prevention Through Data Intelligent Decision Making",
    journal: "IJRCIT",
    year: "2024",
    type: "Research Paper",
    description:
      "Data-intelligent ML system recommending optimal crop choices and risk mitigation strategies based on climate data, historical disease patterns, and regional soil analytics.",
    tags: ["ML", "Agriculture", "Climate AI", "Decision Systems", "Data Analytics"],
    doi: "https://ijrcit.co.in/downloads/special_issue/volume_2/issue_1/43.pdf",
    impact: "Applied ML for agricultural intelligence",
    color: "from-amber-500 to-yellow-600",
    borderColor: "border-amber-500/30",
    icon: "🌱",
  },
];

export const achievements = [
  {
    title: "International AI Paper Award",
    description:
      "First-place recognition for applied ML research at an international academic conference",
    icon: "🏆",
    year: "2025",
    color: "from-amber-500 to-yellow-500",
    bgColor: "bg-amber-500/10",
  },
  {
    title: "Top 16 / 200+ Teams",
    description:
      "National AI & ML Hackathon — ranked Top 16 out of 200+ teams in a national-level competition",
    icon: "🥇",
    year: "2024",
    color: "from-violet-500 to-purple-500",
    bgColor: "bg-violet-500/10",
  },
  {
    title: "R&D Cell Coordinator",
    description:
      "SVCPET — Led student research initiatives, organized tech events, and mentored junior researchers toward publication",
    icon: "🔬",
    year: "2024–2025",
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    title: "Technical Workshop Facilitator",
    description:
      "Delivered hands-on web development workshop for 50+ students at SVCPET covering frontend fundamentals and project-based learning",
    icon: "🎓",
    year: "2024",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
  },
  {
    title: "NPTEL Certified",
    description:
      "Java Programming — Completed NPTEL certification (Jan–May 2025)",
    icon: "📜",
    year: "2025",
    color: "from-cyan-500 to-sky-500",
    bgColor: "bg-cyan-500/10",
  },
  {
    title: "IEEE Published Author",
    description:
      "Published 2 peer-reviewed papers in IEEE Xplore 2025 and 1 in IJRCIT 2024",
    icon: "📖",
    year: "2025",
    color: "from-rose-500 to-pink-500",
    bgColor: "bg-rose-500/10",
  },
];
