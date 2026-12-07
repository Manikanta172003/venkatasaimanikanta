export const experienceSubtitle = 'Building document intelligence and data automation in production';

export type ExperienceEntry = {
  role: string;
  company: string;
  dateRange: string;
  duration: string;
  current: boolean;
  highlights: { title: string; description: string }[];
  technologies: string[];
  project?: { title: string; subtitle: string };
};

export const experienceEntries: ExperienceEntry[] = [
  {
    role: 'Associate Consultant - Data Ops',
    company: 'Aquarient Technologies',
    dateRange: 'Aug 2025 - Present',
    duration: '~1.5 years',
    current: true,
    highlights: [
      {
        title: 'SchematicIQ SLD (flagship)',
        description: 'Conceived the idea and built the automation end to end using Python and computer vision (YOLOv8, OCR, CRNN, and data augmentation) to convert electrical single-line diagrams into structured data at ~90% accuracy; presented the tool in client demos.',
      },
      {
        title: 'Doc Extractor',
        description: 'Built a schema-driven tool that converts PDFs into Excel at ~90% field-level accuracy, with source hyperlinks tracing every value back to its exact location in the document.',
      },
      {
        title: 'HITL Metadata Extraction & QA/QC',
        description: 'Handled metadata extraction and QA/QC across large document sets, including document integration mapping, flagging schema violations, missing fields, and format errors before delivery.',
      },
      {
        title: 'Clinical Trial Navigator',
        description: 'Built a data ingestion and validation pipeline that turns clinical trial records into structured, searchable datasets.',
      },
      {
        title: 'LLM Validation & Data Annotation',
        description: 'Checked LLM outputs against source documents and led data annotation.',
      },
    ],
    technologies: ['Python', 'YOLOv8', 'OCR', 'CRNN', 'Computer Vision', 'Data Augmentation', 'Excel', 'Metadata Extraction', 'QA/QC', 'Clinical Data', 'LLM Validation', 'Data Annotation'],
  },
  {
    role: 'Data Science Intern',
    company: 'Shiash Info Solutions',
    dateRange: 'Mar 2024 - Jun 2024',
    duration: '4 Months',
    current: false,
    highlights: [
      {
        title: 'Predictive Model Development',
        description: 'Created a predictive model for cryptocurrency pricing using XGBoost.',
      },
      {
        title: 'Performance Optimization',
        description: 'Optimized model performance with GridSearchCV and feature engineering.',
      },
      {
        title: 'Data Analysis & Evaluation',
        description: 'Contributed to exploratory data analysis and model evaluation.',
      },
    ],
    technologies: ['Python', 'XGBoost', 'GridSearchCV', 'Feature Engineering', 'Exploratory Data Analysis', 'Model Evaluation'],
    project: {
      title: 'Enhanced Cryptocurrency Price Prediction',
      subtitle: 'XGBoost Algorithm with Comparative Analysis',
    },
  },
] ;

export type FeaturedProject = {
  title: string;
  category: string;
  badge?: string;
  note?: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  flagship?: boolean;
  image?: 'stock' | 'crypto' | 'fakeNews';
};

export const featuredProjects: FeaturedProject[] = [
  {
    title: 'SchematicIQ SLD - AI for Electrical Single-Line Diagrams',
    category: 'Work project',
    badge: 'Flagship',
    note: 'Built at Aquarient',
    description: 'My most challenging build. I came up with the idea and automated it end to end: computer vision and OCR read electrical single-line and circuit diagrams, detect components and connections, and output structured data at ~90% accuracy - work that is normally done by hand.',
    technologies: ['Python', 'YOLOv8', 'OCR', 'CRNN', 'Computer Vision', 'Data Augmentation'],
    demoUrl: 'https://schematiciq-sld-production.up.railway.app',
    flagship: true,
  },
  {
    title: 'Doc Extractor',
    category: 'Work project · Aquarient',
    badge: 'Proprietary - built at Aquarient',
    description: 'A schema-driven tool that converts PDFs into Excel at ~90% field-level accuracy, with source hyperlinks so every value traces back to its exact location in the document.',
    technologies: ['Python', 'Document Extraction', 'Excel', 'Schema Validation'],
  },
  {
    title: 'Real-Time Stock Dashboard',
    category: 'B.Tech project',
    description: 'A live financial dashboard that processes market data and presents stock trends and technical insights through interactive visualizations.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Tkinter', 'yfinance', 'Matplotlib', 'Real-Time Data Processing', 'Data Visualization', 'Git & GitHub'],
    githubUrl: 'https://github.com/Manikanta172003/real-time-stock-dashboard',
    image: 'stock',
  },
  {
    title: 'Fake News Detection',
    category: 'B.Tech project',
    description: 'A machine-learning classifier that applies natural language processing to identify fake news, achieving 97% accuracy.',
    technologies: ['Python', 'scikit-learn', 'NLP'],
    image: 'fakeNews',
  },
  {
    title: 'Sentiment Analysis for Reviews',
    category: 'B.Tech project',
    description: 'Classified customer review sentiment and predicted product ratings to surface customer-satisfaction insights.',
    technologies: ['Python', 'Pandas', 'Data Mining', 'NLP'],
  },
  {
    title: 'Crypto Price Prediction',
    category: 'Internship',
    description: 'Cryptocurrency price prediction using XGBoost, GridSearchCV, and feature engineering, supported by exploratory data analysis and model evaluation.',
    technologies: ['Python', 'XGBoost', 'GridSearchCV', 'Feature Engineering', 'Pandas', 'NumPy', 'scikit-learn'],
    githubUrl: 'https://github.com/Manikanta172003/Crypto-currency',
    image: 'crypto',
  },
];