import { Project, ProjectCategory } from '@/types';

export const CATEGORIES: ProjectCategory[] = ['All', 'AI/ML', 'Data Science', 'Fullstack'];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Neural Style Transfer App',
    category: 'AI/ML',
    description:
      'Web app applying artistic style transfer to user-uploaded images using PyTorch and a ResNet-based model.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Python', 'PyTorch', 'FastAPI', 'React'],
    githubUrl: 'https://github.com/octocat/neural-style-transfer',
    liveUrl: 'https://neural-style.demo.app',
    featured: true,
  },
  {
    id: '2',
    title: 'Sentiment Analysis Dashboard',
    category: 'AI/ML',
    description:
      'Real-time dashboard analysing social media sentiment using a fine-tuned BERT model deployed on AWS Lambda.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Python', 'HuggingFace', 'AWS', 'Next.js'],
    githubUrl: 'https://github.com/octocat/sentiment-dashboard',
    featured: true,
  },
  {
    id: '3',
    title: 'COVID-19 Data Visualizer',
    category: 'Data Science',
    description:
      'Interactive globe and chart dashboard visualising global COVID-19 trends using D3.js and public health APIs.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['TypeScript', 'D3.js', 'Python', 'Pandas'],
    githubUrl: 'https://github.com/octocat/covid-visualizer',
    liveUrl: 'https://covid-viz.demo.app',
    featured: false,
  },
  {
    id: '4',
    title: 'Stock Price Predictor',
    category: 'Data Science',
    description:
      'Time-series forecasting model (LSTM) predicting stock closing prices with Jupyter notebooks and an interactive Streamlit front-end.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Python', 'TensorFlow', 'Streamlit', 'Pandas'],
    githubUrl: 'https://github.com/octocat/stock-predictor',
    featured: false,
  },
  {
    id: '5',
    title: 'E-Commerce Platform',
    category: 'Fullstack',
    description:
      'Full-featured e-commerce app with cart, Stripe payments, Firebase Auth, and an admin dashboard for product management.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Next.js', 'Firebase', 'Stripe', 'Tailwind CSS'],
    githubUrl: 'https://github.com/octocat/ecommerce-platform',
    liveUrl: 'https://shop.demo.app',
    featured: true,
  },
  {
    id: '6',
    title: 'Real-Time Chat App',
    category: 'Fullstack',
    description:
      'Socket.io powered chat application with rooms, typing indicators, read receipts, and end-to-end encrypted messages.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Node.js', 'Socket.io', 'React', 'MongoDB'],
    githubUrl: 'https://github.com/octocat/realtime-chat',
    featured: false,
  },
  {
    id: '7',
    title: 'Task Management SaaS',
    category: 'Fullstack',
    description:
      'Notion-inspired productivity app with drag-and-drop Kanban boards, team collaboration, and AI-powered task suggestions.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Next.js', 'PostgreSQL', 'Prisma', 'TypeScript'],
    githubUrl: 'https://github.com/octocat/task-saas',
    liveUrl: 'https://tasks.demo.app',
    featured: true,
  },
  {
    id: '8',
    title: 'LLM Document Analyser',
    category: 'AI/ML',
    description:
      'RAG pipeline ingesting PDF documents into a vector database (Pinecone) and answering questions via the Gemini API.',
    imageUrl: '/images/project-placeholder.jpg',
    techStack: ['Python', 'LangChain', 'Pinecone', 'Gemini'],
    githubUrl: 'https://github.com/octocat/llm-doc-analyser',
    featured: true,
  },
];
