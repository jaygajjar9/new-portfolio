
export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  duration: string;
  location: string;
  hybrid: boolean;
  description: string[];
  skills: string[];
}

export interface Project {
  name: string;
  url: string;
  description: string;
}

export interface Certification {
  name: DYNAMIC_CERT_NAME;
  issuer: string;
  date: string;
  skills: string[];
}

// Using an enum for dynamic certificate names to improve type safety and autocompletion.
// This handles the large number of certificate names provided.
export enum DYNAMIC_CERT_NAME {
  DOCKER_FOUNDATIONS = "Docker Foundations Professional Certificate",
  DOCKER_FIRST_PROJECT = "Docker: Your First Project",
  LEARNING_DOCKER = "Learning Docker",
  LEARNING_DOCKER_COMPOSE = "Learning Docker Compose",
  TENSORFLOW_NLP = "TensorFlow: Working with NLP",
  AI_PYTORCH_LIGHTNING = "AI Workshop: Build a Neural Network with PyTorch Lightning (2023)",
  AI_GANS_DENSE = "AI Workshop: Hands-on with GANs Using Dense Neural Networks (2023)",
  AI_GANS_DEEP = "AI Workshop: Hands-on with GANs with Deep Convolutional Networks",
  ADVANCE_DEEP_LEARNING = "Advance Your Skills in Deep Learning and Neural Networks",
  ADVANCED_RAG_VECTOR_DB = "Advanced RAG Applications with Vector Databases",
  AI_FOUNDATIONS_NEURAL = "Artificial Intelligence Foundations: Neural Networks",
  BUILDING_RAG_AZURE = "Building RAG Solutions with Azure AI Foundry (Formerly Azure AI Studio)",
  DEEP_LEARNING_PYTHON_CNN = "Deep Learning with Python: Convolutional Neural Networks",
  DEEP_LEARNING_PYTHON_OPTIMIZING = "Deep Learning with Python: Optimizing Deep Learning Models",
  DEEP_LEARNING_GETTING_STARTED = "Deep Learning: Getting Started",
  HANDS_ON_AI_RAG_LLAMAINDEX = "Hands-On AI: RAG using LlamaIndex",
  INTRO_GANS = "Introduction to Generative Adversarial Networks (GANs)",
  LLM_FOUNDATIONS_VECTOR_DB = "LLM Foundations: Vector Databases for Caching and Retrieval Augmented Generation (RAG)",
  RAG_FINETUNING_EXPLAINED = "RAG and Fine-Tuning Explained",
  VECTOR_DB_IN_PRACTICE = "Vector Databases in Practice: Deep Dive",
  AWS_ML_ESSENTIAL = "Amazon Web Services Machine Learning Essential Training",
  ANACONDA_PYTHON_DATA_SCIENCE = "Anaconda Python for Data Science Professional Certificate",
  LEARNING_PYTHON_2021 = "Learning Python (2021)",
  NLP_PYTHON_ML_ESSENTIAL = "NLP with Python for Machine Learning Essential Training",
  ORACLE_CLOUD_GENAI_PREP = "Oracle Cloud Infrastructure Generative AI Professional Cert Prep",
  INTRO_DATA_SCIENCE = "Introduction to Data Science",
  STATS_FOUNDATIONS_1 = "Statistics Foundations 1: The Basics",
  STATS_FOUNDATIONS_3 = "Statistics Foundations 3: Using Data Sets",
  CAREER_ESSENTIALS_GENAI_MS = "Career Essentials in Generative AI by Microsoft and LinkedIn",
  ETHICS_GENAI = "Ethics in the Age of Generative AI",
  GENAI_EVOLUTION_SEARCH = "Generative AI: The Evolution of Thoughtful Online Search",
  LEARNING_MS_COPILOT = "Learning Microsoft 365 Copilot for Work",
  STREAMLINING_MS_COPILOT = "Streamlining Your Work with Microsoft Copilot",
  DATA_SCIENCE_PRO_KNIME = "Data Science Professional Certificate by KNIME",
  GENAI_INTRO_LLM = "Generative AI: Introduction to Large Language Models",
  INTRO_AI = "Introduction to Artificial Intelligence",
  LOW_CODE_DATA_LITERACY_KNIME = "Low Code/No-Code Data Literacy with KNIME: From Basic to Advanced",
  ML_AI_CLASSIFICATION = "Machine Learning and AI Foundations: Classification Modeling",
  NON_TECHNICAL_SKILLS_DATA_SCIENTISTS = "The Non-Technical Skills of Effective Data Scientists",
  AI_FOUNDATIONS_ML = "Artificial Intelligence Foundations: Machine Learning",
  ML_WOLFRAM = "Built-in Machine Learning in the Wolfram Language",
  ML_FOUNDATIONS_CALCULUS = "Machine Learning Foundations: Calculus",
  ML_FOUNDATIONS_LINEAR_ALGEBRA = "Machine Learning Foundations: Linear Algebra",
  ML_FOUNDATIONS_PROBABILITY = "Machine Learning Foundations: Probability",
  ML_FOUNDATIONS_STATS = "Machine Learning Foundations: Statistics",
  CPP_DESIGN_PATTERNS = "C++ Design Patterns: Structural",
  CPP_DEV_ADVANCED = "C++ Development: Advanced Concepts, Lambda Expressions, and Best Practices",
  CPP_ESSENTIAL = "C++ Essential Training",
  CPP_PRO_CERTIFICATE = "C++ Programming Professional Certificate by OpenEDG C++ Institute",
  LEARNING_LINUX_CMD = "Learning Linux Command Line",
  NETWORK_PROG_C = "Network Programming in C: Develop Reliable Client/Server Applications",
  PROG_FOUNDATIONS_DESIGN = "Programming Foundations: Design Patterns",
  UBUNTU_PRO_CERTIFICATE = "Ubuntu Linux Professional Certificate by Canonical",
  UBUNTU_OS_BASICS = "Ubuntu Linux: Operating System Basics",
  UBUNTU_STORAGE = "Ubuntu Linux: Storage Management",
  UBUNTU_USER_GROUP = "Ubuntu Linux: User and Group Management",
  PROG_FOUNDATIONS_OOP = "Programming Foundations: Object-Oriented Design",
  WHAT_IS_GENAI = "What Is Generative AI?",
  AWS_CLOUD_PRACTITIONER = "Amazon Web Services Cloud Practitioner",
  AUTODESK_REVIT_PRO = "Autodesk Revit Certified Professional Certification",
  AUTODESK_AUTOCAD_USER = "Autodesk AutoCAD User Certification",
  MERIT_SCIENCE_OLYMPIADS = "Certificate Of Merit Science Olympiads",
  APPRECIATION_SPEED_MATHS = "Appriciation Certificate Speed Maths",
  APPRECIATION_MATH = "Certificate Of Appreciation",
}
