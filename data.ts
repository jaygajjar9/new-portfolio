import { ExperienceItem, Project, Certification, DYNAMIC_CERT_NAME } from './types';

export const personalInfo = {
  name: "Jay Gajjar",
  pronouns: "He/Him",
  title: "Artificial Intelligence / Machine Learning",
  subtitle: "Researching Large Language Models & Generative AI",
  education: "Computer Science Student at Elmhurst University",
  location: "Greater Chicago Area",
};

export const websites = {
  portfolio: "www.thejaygajjar.com",
  intelligentllmWebsite: "www.intelligentllm.com",
  intelligentllmPlatform: "www.intelligentllm.ai",
  jgdeveloper: "www.jgdeveloper.com"
};

export const socials = {
  linkedin: "https://www.linkedin.com/in/thejaygajjar/",
  github: "https://github.com/thejaygajjar"
};

export const experiences: ExperienceItem[] = [
  {
    role: "AI Research and Development",
    company: "BRJU InfoSec Inc",
    type: "Internship",
    duration: "Sep 2025 - Present",
    location: "Chicago, Illinois, United States",
    hybrid: true,
    description: [
      "Conducting applied research in large language models (LLMs) and generative AI, focusing on ecosystem scalability and real-world applications.",
      "Prototyping ecosystem components such as AI agent builders, connector-based workflows, and cloud-native deployment pipelines.",
      "Exploring fine-tuning, evaluation metrics, and prompt engineering to enhance multi-modal AI performance (text, images, audio, PDF data).",
      "Collaborating with other development team to integrate research outcomes into ecosystem architecture, bridging innovation with implementation.",
      "Authoring technical reports and documentation to inform future AI ecosystem design.",
    ],
    skills: ["Artificial Intelligence (AI)", "Retrieval-Augmented Generation (RAG)", "Generative AI", "LLM", "Python"],
  },
  {
    role: "Founder",
    company: "IntelligentLLM",
    type: "Self-employed",
    duration: "Jun 2025 - Present",
    location: "Chicago, Illinois, United States",
    hybrid: true,
    description: [
      "Founded IntelligentLLM, leading the design and development of a scalable web app optimized for AI workloads.",
      "Created a no-code/low-code interface for building intelligent agents, streamlining workflow automation and data processing.",
      "Integrated secure storage with vector database retrieval, enhancing context-aware reasoning and data intelligence.",
    ],
    skills: ["Retrieval-Augmented Generation (RAG)", "TensorFlow", "Vector Databases", "No-Code/Low-Code", "AI Agents"],
  },
  {
    role: "Software Engineer",
    company: "AKSHAR FIRE AND SAFETY PVT LTD",
    type: "Full-time",
    duration: "Jun 2022 - Dec 2022",
    location: "Ahmedabad, Gujarat, India",
    hybrid: true,
    description: [
      "Engineered a robust system for fire safety inspection data using Python and MySQL, automating data collection and reducing manual reporting time by 50%.",
      "Developed a mobile application using Android Studio for real-time on-site data input by safety inspectors, incorporating GPS tracking and offline data storage capabilities.",
      "Automated the generation of compliance reports with Python scripts, integrating with Google Cloud for seamless data processing and storage.",
      "Implemented AWS S3 for secure cloud storage, ensuring data accessibility and disaster recovery.",
    ],
    skills: ["Python", "MySQL", "Android Studio", "Google Cloud", "AWS S3", "Problem Solving"],
  },
  {
    role: "Founder",
    company: "JG Developer",
    type: "Self-employed",
    duration: "Apr 2018 - Dec 2022",
    location: "Ahmedabad, Gujarat, India",
    hybrid: false,
    description: [
      "Pioneered a software development and cloud services company specializing in SaaS solutions, leading a team of 15 developers and IT professionals.",
      "Architected integrations with SAP S/4HANA using SAP Cloud Platform Integration, enabling real-time data syncing and enhanced reporting.",
      "Expanded the client base by 50% through targeted marketing campaigns utilizing Google Ads and SEO strategies.",
      "Achieved a 30% reduction in operational costs by migrating to cloud-based infrastructure on AWS, leveraging services such as EC2, and Lambda.",
    ],
    skills: ["Cloud Computing", "AWS", "SAP S/4HANA", "SaaS", "Google Ads", "SEO"],
  },
  {
    role: "Software Developer",
    company: "D.J Corporation",
    type: "Full-time",
    duration: "Apr 2019 - Jun 2022",
    location: "Ahmedabad, Gujarat, India",
    hybrid: true,
    description: [
      "Developed web applications using React and Node.js for streamlined tracking of employee records and construction site visits, improving operational efficiency by 40%.",
      "Collaborated with the analytics team to create custom dashboards with SQL Server, providing real-time insights into project metrics.",
      "Optimized database queries in MySQL, improving data processing speeds by 40%.",
      "Designed and implemented a notification system using Twilio API jobs, reducing delays in project updates by 20%.",
      "Managed project timelines and deliverables using JIRA.",
    ],
    skills: ["React.js", "Node.js", "MySQL", "SQL Server", "Twilio API", "Jira"],
  },
];

export const projects: Project[] = [
  {
    name: "IntelligentLLM",
    url: "https://www.intelligentllm.com",
    description: "A scalable web app optimized for AI workloads, featuring a no-code/low-code interface for building intelligent agents and streamlining workflow automation."
  },
  {
    name: "JG Developer",
    url: "https://www.jgdeveloper.com",
    description: "A software development and cloud services company specializing in SaaS solutions, with expertise in SAP integrations and AWS cloud infrastructure."
  }
];

export const skillCategories = {
  "AI/ML": ["Generative AI", "LLM", "Retrieval-Augmented Generation (RAG)", "TensorFlow", "PyTorch", "Keras", "Scikit-learn", "Hugging Face Transformers", "LangChain", "Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Vector Databases", "GANs"],
  "Cloud & DevOps": ["AWS", "Google Cloud", "Docker", "Containerization", "Oracle Cloud", "Linux", "Ubuntu", "CI/CD"],
  "Languages": ["Python", "JavaScript/TypeScript", "C++", "SQL", "Java", "R", "Go", "Rust", "Shell Scripting", "HTML/CSS"],
  "Frameworks & Libraries": ["React.js", "Node.js", "Express.js", "Flask", "Django", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
  "Databases": ["MySQL", "SQL Server", "PostgreSQL", "MongoDB", "Redis", "Firebase"],
  "Tools & Platforms": ["Jira", "Git", "GitHub", "VS Code", "Postman", "SAP S/4HANA", "KNIME", "Wolfram Language", "Zendesk", "Twilio API", "Tableau", "Power BI"]
};


export const certifications: Certification[] = [
  { name: DYNAMIC_CERT_NAME.DOCKER_FOUNDATIONS, issuer: "Docker, Inc", date: "Oct 2025", skills: ["Docker Products", "Containerization"] },
  { name: DYNAMIC_CERT_NAME.DOCKER_FIRST_PROJECT, issuer: "LinkedIn", date: "Oct 2025", skills: ["Docker Products"] },
  { name: DYNAMIC_CERT_NAME.LEARNING_DOCKER, issuer: "LinkedIn", date: "Oct 2025", skills: ["Docker Products"] },
  { name: DYNAMIC_CERT_NAME.LEARNING_DOCKER_COMPOSE, issuer: "LinkedIn", date: "Oct 2025", skills: ["Docker Products"] },
  { name: DYNAMIC_CERT_NAME.TENSORFLOW_NLP, issuer: "LinkedIn", date: "Oct 2025", skills: ["Artificial Intelligence (AI)", "TensorFlow"] },
  { name: DYNAMIC_CERT_NAME.AI_PYTORCH_LIGHTNING, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Neural Networks", "PyTorch"] },
  { name: DYNAMIC_CERT_NAME.AI_GANS_DENSE, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Neural Networks", "Artificial Intelligence (AI)"] },
  { name: DYNAMIC_CERT_NAME.AI_GANS_DEEP, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Generative Adversarial Networks (GANs)"] },
  { name: DYNAMIC_CERT_NAME.ADVANCE_DEEP_LEARNING, issuer: "LinkedIn", date: "Sep 2025", skills: ["Generative Adversarial Networks (GANs)", "Neural Networks"] },
  { name: DYNAMIC_CERT_NAME.ADVANCED_RAG_VECTOR_DB, issuer: "LinkedIn", date: "Sep 2025", skills: ["Python (Programming Language)", "Retrieval-Augmented Generation (RAG)"] },
  { name: DYNAMIC_CERT_NAME.AI_FOUNDATIONS_NEURAL, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Machine Learning"] },
  { name: DYNAMIC_CERT_NAME.BUILDING_RAG_AZURE, issuer: "LinkedIn", date: "Sep 2025", skills: ["Azure AI Studio", "Azure AI Foundry"] },
  { name: DYNAMIC_CERT_NAME.DEEP_LEARNING_PYTHON_CNN, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Deep Learning"] },
  { name: DYNAMIC_CERT_NAME.DEEP_LEARNING_PYTHON_OPTIMIZING, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Deep Learning"] },
  // FIX: Corrected a typo in the enum key from `DEEP_LEARNING_GETTING_, STARTED` to `DEEP_LEARNING_GETTING_STARTED`.
  { name: DYNAMIC_CERT_NAME.DEEP_LEARNING_GETTING_STARTED, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Deep Learning"] },
  { name: DYNAMIC_CERT_NAME.HANDS_ON_AI_RAG_LLAMAINDEX, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "LLaMA"] },
  { name: DYNAMIC_CERT_NAME.INTRO_GANS, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Generative Adversarial Networks (GANs)"] },
  { name: DYNAMIC_CERT_NAME.LLM_FOUNDATIONS_VECTOR_DB, issuer: "LinkedIn", date: "Sep 2025", skills: ["Artificial Intelligence (AI)", "Large Language Models (LLM)"] },
  { name: DYNAMIC_CERT_NAME.RAG_FINETUNING_EXPLAINED, issuer: "LinkedIn", date: "Sep 2025", skills: ["Retrieval-Augmented Generation (RAG)", "AI Software Development"] },
  { name: DYNAMIC_CERT_NAME.VECTOR_DB_IN_PRACTICE, issuer: "LinkedIn", date: "Sep 2025", skills: ["Database Development", "Vector Databases"] },
  { name: DYNAMIC_CERT_NAME.AWS_ML_ESSENTIAL, issuer: "LinkedIn", date: "Aug 2025", skills: ["Amazon Web Services (AWS)", "Machine Learning"] },
  { name: DYNAMIC_CERT_NAME.ANACONDA_PYTHON_DATA_SCIENCE, issuer: "Anaconda, Inc.", date: "Aug 2025", skills: ["Statistics", "Data Analysis"] },
  { name: DYNAMIC_CERT_NAME.LEARNING_PYTHON_2021, issuer: "LinkedIn", date: "Aug 2025", skills: ["Python (Programming Language)"] },
  { name: DYNAMIC_CERT_NAME.NLP_PYTHON_ML_ESSENTIAL, issuer: "LinkedIn", date: "Aug 2025", skills: ["Natural Language Processing (NLP)"] },
  { name: DYNAMIC_CERT_NAME.ORACLE_CLOUD_GENAI_PREP, issuer: "LinkedIn", date: "Aug 2025", skills: ["Oracle Cloud"] },
  { name: DYNAMIC_CERT_NAME.INTRO_DATA_SCIENCE, issuer: "LinkedIn", date: "Jul 2025", skills: ["Data Science"] },
  { name: DYNAMIC_CERT_NAME.STATS_FOUNDATIONS_1, issuer: "LinkedIn", date: "Jul 2025", skills: ["Statistics"] },
  { name: DYNAMIC_CERT_NAME.STATS_FOUNDATIONS_3, issuer: "LinkedIn", date: "Jul 2025", skills: ["Statistical Data Analysis"] },
  { name: DYNAMIC_CERT_NAME.CAREER_ESSENTIALS_GENAI_MS, issuer: "Microsoft", date: "Jun 2025", skills: ["Prompt Engineering"] },
  { name: DYNAMIC_CERT_NAME.ETHICS_GENAI, issuer: "LinkedIn", date: "Jun 2025", skills: ["Computer Ethics", "Responsible AI"] },
  { name: DYNAMIC_CERT_NAME.GENAI_EVOLUTION_SEARCH, issuer: "LinkedIn", date: "Jun 2025", skills: ["Search Engine Technology"] },
  { name: DYNAMIC_CERT_NAME.LEARNING_MS_COPILOT, issuer: "LinkedIn", date: "Jun 2025", skills: ["Office 35"] },
  { name: DYNAMIC_CERT_NAME.STREAMLINING_MS_COPILOT, issuer: "LinkedIn", date: "Jun 2025", skills: ["Artificial Intelligence for Business", "AI Productivity"] },
  { name: DYNAMIC_CERT_NAME.DATA_SCIENCE_PRO_KNIME, issuer: "KNIME", date: "Apr 2025", skills: ["Artificial Intelligence for Business", "Artificial Intelligence (AI)"] },
  { name: DYNAMIC_CERT_NAME.GENAI_INTRO_LLM, issuer: "LinkedIn", date: "Apr 2025", skills: ["Large Language Models (LLM)", "Generative AI"] },
  { name: DYNAMIC_CERT_NAME.INTRO_AI, issuer: "LinkedIn", date: "Apr 2025", skills: ["Artificial Intelligence (AI)"] },
  { name: DYNAMIC_CERT_NAME.LOW_CODE_DATA_LITERACY_KNIME, issuer: "LinkedIn", date: "Apr 2025", skills: ["Knime", "Data Literacy"] },
  { name: DYNAMIC_CERT_NAME.ML_AI_CLASSIFICATION, issuer: "LinkedIn", date: "Apr 2025", skills: ["Data Classification"] },
  { name: DYNAMIC_CERT_NAME.NON_TECHNICAL_SKILLS_DATA_SCIENTISTS, issuer: "LinkedIn", date: "Apr 2025", skills: ["Soft Skills"] },
  { name: DYNAMIC_CERT_NAME.AI_FOUNDATIONS_ML, issuer: "LinkedIn", date: "Mar 2025", skills: ["Machine Learning"] },
  { name: DYNAMIC_CERT_NAME.ML_WOLFRAM, issuer: "LinkedIn", date: "Mar 2025", skills: ["Machine Learning", "Wolfram Language"] },
  { name: DYNAMIC_CERT_NAME.ML_FOUNDATIONS_CALCULUS, issuer: "LinkedIn", date: "Mar 2025", skills: ["Calculus"] },
  { name: DYNAMIC_CERT_NAME.ML_FOUNDATIONS_LINEAR_ALGEBRA, issuer: "LinkedIn", date: "Mar 2025", skills: ["Linear Algebra", "Machine Learning"] },
  { name: DYNAMIC_CERT_NAME.ML_FOUNDATIONS_PROBABILITY, issuer: "LinkedIn", date: "Mar 2025", skills: ["Machine Learning", "Probability"] },
  { name: DYNAMIC_CERT_NAME.ML_FOUNDATIONS_STATS, issuer: "LinkedIn", date: "Mar 2025", skills: ["Statistical Analysis"] },
  { name: DYNAMIC_CERT_NAME.CPP_DESIGN_PATTERNS, issuer: "LinkedIn", date: "Dec 2024", skills: ["Data Structures", "C++"] },
  { name: DYNAMIC_CERT_NAME.CPP_DEV_ADVANCED, issuer: "LinkedIn", date: "Dec 2024", skills: ["C++"] },
  { name: DYNAMIC_CERT_NAME.CPP_ESSENTIAL, issuer: "LinkedIn", date: "Dec 2024", skills: ["C++"] },
  { name: DYNAMIC_CERT_NAME.CPP_PRO_CERTIFICATE, issuer: "C++ Institute", date: "Dec 2024", skills: ["Programming", "Data Structures"] },
  { name: DYNAMIC_CERT_NAME.LEARNING_LINUX_CMD, issuer: "LinkedIn", date: "Dec 2024", skills: ["Linux System Administration", "CLI"] },
  { name: DYNAMIC_CERT_NAME.NETWORK_PROG_C, issuer: "LinkedIn", date: "Dec 2024", skills: ["Network Programming"] },
  { name: DYNAMIC_CERT_NAME.PROG_FOUNDATIONS_DESIGN, issuer: "LinkedIn", date: "Dec 2024", skills: ["Software Design Patterns"] },
  { name: DYNAMIC_CERT_NAME.UBUNTU_PRO_CERTIFICATE, issuer: "Canonical", date: "Dec 2024", skills: ["User Management"] },
  { name: DYNAMIC_CERT_NAME.UBUNTU_OS_BASICS, issuer: "LinkedIn", date: "Dec 2024", skills: ["Ubuntu"] },
  { name: DYNAMIC_CERT_NAME.UBUNTU_STORAGE, issuer: "LinkedIn", date: "Dec 2024", skills: ["Ubuntu", "Linux System Administration"] },
  { name: DYNAMIC_CERT_NAME.UBUNTU_USER_GROUP, issuer: "LinkedIn", date: "Dec 2024", skills: ["Ubuntu", "Linux System Administration"] },
  { name: DYNAMIC_CERT_NAME.PROG_FOUNDATIONS_OOP, issuer: "LinkedIn", date: "Mar 2024", skills: ["Software Design Patterns", "Object-Oriented Programming (OOP)"] },
  { name: DYNAMIC_CERT_NAME.WHAT_IS_GENAI, issuer: "LinkedIn", date: "Mar 2024", skills: ["Artificial Intelligence (AI)"] },
  { name: DYNAMIC_CERT_NAME.AWS_CLOUD_PRACTITIONER, issuer: "Amazon Web Services (AWS)", date: "Mar 2023", skills: ["Amazon Web Services (AWS)", "Cloud Computing"] },
  { name: DYNAMIC_CERT_NAME.AUTODESK_REVIT_PRO, issuer: "Khodiyar CAD Center, Ahmedabad", date: "Dec 2021", skills: ["Building Information Modeling (BIM)", "Revit 3D"] },
  { name: DYNAMIC_CERT_NAME.AUTODESK_AUTOCAD_USER, issuer: "Khodiyar CAD Center, Ahmedabad", date: "Nov 2021", skills: ["Building Information Modeling (BIM)", "Autodesk Civil 3D"] },
  { name: DYNAMIC_CERT_NAME.MERIT_SCIENCE_OLYMPIADS, issuer: "Gujarat Council of Science City", date: "Jan 2014", skills: ["STEM", "Science"] },
  { name: DYNAMIC_CERT_NAME.APPRECIATION_SPEED_MATHS, issuer: "Central Education", date: "Jan 2011", skills: ["Speed Maths", "Mathematics"] },
  { name: DYNAMIC_CERT_NAME.APPRECIATION_MATH, issuer: "Sri Ramakrishna Math - India", date: "Jan 2010", skills: ["Mathematics"] },
];