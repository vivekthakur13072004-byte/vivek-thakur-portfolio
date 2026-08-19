// Central content store for the portfolio.
// Edit this file to update site copy without touching component logic.

export const profile = {
  name: 'Vivek Rajendra Thakur',
  firstName: 'Vivek',
  roles: ['Data Scientist', 'AI/ML Engineer', 'Python Developer', 'Data Analyst'],
  location: 'Thane, Maharashtra, India',
  email: 'vivekthakur200407@gmail.com',
  phone: '+91 9326559833',
  linkedin: 'https://www.linkedin.com/in/vivek-thakur-a3a252404',
  github: 'https://github.com/vivekthakur13072004-byte',
  resumeUrl: '/Vivek_Thakur_Resume.pdf',
  intro:
    'Passionate Data Science graduate focused on Artificial Intelligence, Machine Learning, NLP, Data Analytics, Business Intelligence, and intelligent software development. Dedicated to building AI-powered solutions that solve real-world business problems.',
}

export const about = {
  paragraphs: [
    'Motivated B.Sc. Data Science graduate with hands-on experience in Artificial Intelligence, Machine Learning, Data Analytics, Natural Language Processing, Power BI, and Full Stack Application Development.',
    'Skilled in Python, SQL, TensorFlow, Flask, Power BI, Scikit-Learn, Pandas, NumPy, and Data Visualization.',
    'Passionate about solving real-world business challenges through AI-powered software and data-driven decision-making.',
  ],
}

export const education = [
  {
    degree: 'B.Sc. in Data Science',
    school: 'Sheth N.K.T.T College, Thane',
    score: '6.87 CGPA',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Laxman Devram Sonawane College, Kalyan',
    score: '38.67%',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    school: 'S.M.G Vidyamandir School, Diva',
    score: '51.20%',
  },
]

export const languages = ['English', 'Marathi', 'Hindi']

export const strengths = [
  'Strong analytical thinking and problem-solving',
  'Quick learner, adaptable to emerging technologies',
  'Effective communicator and team player',
  'Turns complex datasets into actionable business insights',
]

// Skills grouped like a command palette — category = process / cluster, not decoration
export const skillGroups = [
  {
    id: 'programming',
    label: 'Programming',
    tag: '~/lang',
    skills: ['Python', 'SQL', 'R'],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    tag: '~/ml',
    skills: ['Scikit-Learn', 'TensorFlow', 'PyTorch', 'Classification', 'Regression', 'Model Evaluation'],
  },
  {
    id: 'nlp',
    label: 'Natural Language Processing',
    tag: '~/nlp',
    skills: ['NLTK', 'TF-IDF', 'Bag of Words', 'Sentiment Analysis'],
  },
  {
    id: 'data',
    label: 'Data Analytics',
    tag: '~/data',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'Excel', 'Power BI', 'Business Intelligence'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    tag: '~/tools',
    skills: ['Git', 'GitHub', 'Docker', 'Flask', 'SQLite', 'Jupyter Notebook', 'Power Query', 'DAX', 'Tableau'],
  },
]

export const projects = [
  {
    id: 'nova-ai',
    image: '/projects/nova-ai.png',
    title: 'NOVA AI — Offline AI Chatbot',
    description:
      'Full-stack AI chatbot with ML-based intent classification that operates without internet connectivity — Flask REST APIs, speech recognition/synthesis, and SQLite-backed secure authentication.',
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQLite', 'Scikit-Learn'],
    github: 'https://github.com/vivekthakur13072004-byte',
    demo: null,
    accent: 'violet',
  },
  {
    id: 'sentiment-analysis',
    image: '/projects/sentiment-analysis.png',
    title: 'Sentiment Analysis & Fake Review Detection',
    description:
      'NLP-based sentiment classifier (Positive/Negative/Neutral) with fake-review detection to flag spam and misleading reviews, using TF-IDF and Bag-of-Words feature engineering.',
    tech: ['Python', 'Scikit-Learn', 'NLTK', 'TF-IDF', 'Pandas', 'NumPy'],
    github: 'https://github.com/vivekthakur13072004-byte',
    demo: null,
    accent: 'cyan',
  },
  {
    id: 'blockshield',
    image: '/projects/blockshield.png',
    title: 'BlockShield — AI Powered Blockchain Document Verification',
    description:
      'Blockchain-enabled platform for secure document verification with AI forgery detection, SHA-256 hashing for data integrity, and automated verification workflows for certificates and records.',
    tech: ['Python', 'Blockchain', 'Flask', 'SQLite', 'Machine Learning', 'SHA-256'],
    github: 'https://github.com/vivekthakur13072004-byte',
    demo: null,
    accent: 'magenta',
  },
  {
    id: 'superstore-python',
    image: '/projects/superstore-python.png',
    title: 'Sales Data Analysis & Business Insights Dashboard',
    description:
      'Analyzed sales datasets to identify revenue trends, customer behavior, and top-selling products by region — built dashboards and visualizations in Python to monitor KPIs and support strategic decisions.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Excel'],
    github: 'https://github.com/vivekthakur13072004-byte',
    demo: null,
    accent: 'violet',
  },
  {
    id: 'superstore-powerbi',
    image: '/projects/superstore-powerbi.png',
    title: 'Superstore Ecommerce Sales Dashboard (Power BI)',
    description:
      'Interactive Power BI dashboard analyzing sales performance, profit trends, customer insights, and product categories — tracks monthly business growth and KPIs using DAX measures and interactive visualizations.',
    tech: ['Power BI', 'DAX', 'Data Visualization'],
    github: 'https://github.com/vivekthakur13072004-byte',
    demo: null,
    accent: 'cyan',
    features: ['Sales Dashboard', 'Profit Analysis', 'Customer Insights', 'Monthly Growth', 'Interactive Filters', 'Business KPIs'],
  },
  {
    id: 'hr-analytics',
    image: '/projects/hr-analytics.png',
    title: 'HR Analytics Dashboard (Power BI)',
    description:
      'HR Analytics Dashboard analyzing employee attrition, salary trends, age distribution, and gender insights — with department-wise analysis and workforce KPI visualizations to support HR decision-making.',
    tech: ['Power BI', 'DAX', 'Data Visualization'],
    github: 'https://github.com/vivekthakur13072004-byte',
    demo: null,
    accent: 'magenta',
    features: ['Employee Attrition', 'Salary Analysis', 'Age Distribution', 'Department Insights', 'Gender Analysis', 'Interactive Dashboard'],
  },
]

export const certifications = [
  { title: 'Artificial Intelligence Workshop', issuer: 'Workshop Certification' },
  { title: 'Cybersecurity Certification', issuer: 'Professional Certification' },
  { title: 'Web Designing & Development', issuer: 'Certification' },
  { title: 'OutSkill Professional Development', issuer: 'Workshop' },
  { title: 'MS-CIT', issuer: 'Maharashtra State Certificate in IT' },
  { title: 'English Typing', issuer: 'Certification' },
  { title: 'Marathi Typing', issuer: 'Certification' },
]

export const achievements = [
  { value: 6, suffix: '+', label: 'Projects Completed' },
  { value: 7, suffix: '+', label: 'Certifications Earned' },
  { value: 20, suffix: '+', label: 'Technologies Learned' },
  { value: 4, suffix: '+', label: 'AI/ML Applications Built' },
]
