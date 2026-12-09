export interface Project {
  id: number;
  name: string;
  description: string;
  period: string;
  technologies: string[];
  category: string;
  githubUrl?: string;
  githubClientUrl?: string;
  githubServerUrl?: string;
  collaborators: boolean;
  featured?: boolean;
  demoUrl?: string;
}

// Public catalogue only. Private coursework stays in the owner's school archive.
// Add a demo URL only after its deployed behavior has been verified.
export const projects: Project[] = [
  {
    id: 2,
    name: 'ITAssetManager - IT Asset Tracking',
    description: 'Nine-person coursework project built with ASP.NET Core MVC, Razor views and SQL Server. My contributions include authentication and backup work, and replacing placeholder warranty-report data with an asynchronous EF Core query.',
    period: 'Sept 2025 - Dec 2025',
    technologies: ['ASP.NET Core', 'C#', 'Razor', 'Entity Framework Core', 'SQL Server', 'JWT'],
    category: 'full-stack',
    githubUrl: 'https://github.com/Salal226/Code-Innovators-',
    collaborators: true,
    featured: true
  },
  {
    id: 10,
    name: 'WanderList - Travel Bucket List',
    description: 'Individually built, course-assigned final project using React Native and Expo. Includes destination photos and notes, visited-state tracking, Firebase authentication, map links and sharing features.',
    period: 'Mar 2025 - Apr 2025',
    technologies: ['React Native', 'Expo', 'JavaScript', 'Firebase', 'AsyncStorage'],
    category: 'mobile',
    githubUrl: 'https://github.com/Duonye/wanderlist_mobile',
    collaborators: false,
    featured: true
  },
  {
    id: 11,
    name: 'DocuScanAI - Document Scanner',
    description: 'Individually built, course-assigned Android final project with camera capture, ML Kit OCR, local document storage and Gemini-powered text features.',
    period: 'Fall 2025',
    technologies: ['Kotlin', 'Android', 'CameraX', 'ML Kit', 'Room', 'Hilt', 'Gemini'],
    category: 'mobile',
    githubUrl: 'https://github.com/Duonye/docuscanai_mobile',
    collaborators: false,
    featured: true
  }
];
