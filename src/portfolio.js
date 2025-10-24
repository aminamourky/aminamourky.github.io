const header = {
  // all the properties are optional - can be left empty or deleted
  homepage: 'https://aminamourky.github.io/',
  title: 'AM.',
}

const about = {
  // all the properties are optional - can be left empty or deleted
  name: 'Amina Mourky',
  role: 'NLP/ML Engineer',
  picture: "amina.jpeg",
  
  description:
    'NLP/ML Engineer with a Masters in Natural Language Processing and hands-on experience building production-ready ML systems. Specialized in LLMs, RAG systems, and multilingual NLP. Former Research Intern at DFKI with expertise in citation classification and large-scale data curation. Looking for positions where I can build AI systems that make a real difference. Interested in working on challenging NLP problems, LLM applications, and production ML systems.',
  resume: 'https://docs.google.com/document/d/1tr7eP85qcRVj2qeIhkccoaeQrMaGD58H/edit?usp=sharing&ouid=115527802865384594150&rtpof=true&sd=true', // Resume link
  social: {
    linkedin: 'https://www.linkedin.com/in/aminamourky/', // Update with your LinkedIn
    github: 'https://github.com/aminamourky', // Update with your GitHub
  },
}

const projects = [
  // projects can be added an removed
  // if there are no projects, Projects section won't show up
  {
    name: 'BuildDoctor - AI-Powered CI/CD Log Analyzer',
    description:
      'Production-ready Kotlin service parsing TeamCity, GitHub Actions, and Jenkins logs. Integrated OpenAI GPT-3.5 API for automated root cause analysis and actionable fix recommendations, reducing manual debugging time with instant diagnostics.',
    stack: ['Kotlin', 'Ktor', 'OpenAI API', 'Docker', 'REST API', 'Gradle'],
    sourceCode: 'https://github.com/aminamourky/BuildDoctor', 
    livePreview: '', // Optional: Add if you have a live demo
  },
  {
    name: 'Multilingual RAG System for Biomedical Q&A',
    description:
      'Architected production-ready multilingual RAG system orchestrating 6-stage AI pipeline for biomedical question-answering across languages. Built semantic search using SentenceTransformer embeddings and Chroma vector database. Developed agentic RAG workflow with dynamic query routing through preprocessing, retrieval, and GPT-3.5 generation.',
    stack: ['Python', 'LangChain', 'OpenAI API', 'Transformers', 'Streamlit', 'Chroma'],
    sourceCode: 'https://github.com/nellazabrina/multilingual-rag-system-for-biomedical-ir', 
    livePreview: '', // Optional: Add if you have a deployed version
  },
  {
    name: 'Cross-Lingual POS Tagging',
    description:
      'Evaluated XLM-R and Glot500 models for part-of-speech tagging in zero-shot cross-lingual setting. Fine-tuned models on high-resource languages and tested transfer to low-resource languages. Analyzed effect of subword tokenization fragmentation on transfer performance. Achieved up to 72% F1 score on low-resource targets.',
    stack: ['Python', 'PyTorch', 'Hugging Face', 'Transformers', 'Pandas', 'NumPy'],
    sourceCode: 'https://github.com/ibrahimbukhari1998/-Zero-Shot-for-Under-Resourced-Language', 
    livePreview: '',
  },
]

const skills = [
  // skills can be added or removed
  // if there are no skills, Skills section won't show up
  
  // NLP & ML
  'PyTorch',
  'TensorFlow',
  'Hugging Face',
  'Transformers',
  'LangChain',
  'SpaCy',
  
  // AI & LLMs
  'RAG',
  'LLM Fine-tuning',
  'Prompt Engineering',
  'OpenAI API',
  'Vector Databases',
  
  // Programming Languages
  'Python',
  'Kotlin',
  'Java',
  'SQL',
  'R',
  'C++',
  
  // Data Science
  'Pandas',
  'NumPy',
  'Scikit-Learn',
  
  // Tools & DevOps
  'Git',
  'Docker',
  'REST APIs',
  'FastAPI',
  'CI/CD',
  
  // Web Development
  'HTML',
  'CSS',
  'JavaScript',
]

const contact = {
  // email is optional - if left empty Contact section won't show up
  email: 'mourkyamina@gmail.com',
}

export { header, about, projects, skills, contact }