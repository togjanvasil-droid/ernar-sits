import { Project, Service, WorkExperience, Award, GalleryItem } from '../types';

export const PORTRAIT_IMAGE = "https://lh3.googleusercontent.com/aida/AP1WRLtRLycoM0EKziiCWYogVSeDlLNfgWPBVt4AZ9tgnd5EYAqDSosgAJ3TIYXykBPoQrHbRDQqpIjQNvAJRnLPHiOq1gl1ANHfqMpFRjDpYDrIc1uWcb7hrRsExbzczDhk_xj9MTpkc1jRoQFQ8oeKfVit1V6LrVUWkmkYR6eHJW87cOZCGUrIO6fPO0O0fN_h0iAjkjz1xtR44PkBBdOeaDpw_aP7hYFKMMccJBya2oygPWtkK6PRphVY3g";

export const SERVICES: Service[] = [
  {
    id: 'fullstack',
    title: 'FULL-STACK WEB DEV',
    icon: 'terminal',
    description: 'Building fast Next.js, Vite & Node.js applications with Tailwind CSS and modern ecosystems.',
    details: [
      'React & Next.js SSR / SSG Architecture',
      'RESTful & GraphQL API Development',
      'Tailwind CSS v4 & Motion Micro-interactions',
      'Performance Optimization & High Lighthouse Scores'
    ]
  },
  {
    id: 'ai-vision',
    title: 'AI & COMPUTER VISION',
    icon: 'visibility',
    description: 'Developing RoomPulse face recognition attendance systems with OpenCV & ESP32-CAM technology.',
    details: [
      'OpenCV Python Facial Feature Detection',
      'ESP32-CAM Wireless Video Feed Integration',
      'Real-time Attendance Logging & Metrics',
      'Edge AI Model Deployment'
    ]
  },
  {
    id: 'iot-robotics',
    title: 'EMBEDDED IOT & ROBOTICS',
    icon: 'precision_manufacturing',
    description: 'Programming ESP32, Arduino microcontrollers, hardware sensors & automation systems.',
    details: [
      'ESP32 / ESP8266 Wi-Fi & Bluetooth Mesh',
      'Sensors (Ultrasonic, PIR, DHT22, MPU6050)',
      'Motor Controllers & Robotic Actuators',
      'Hardware Prototyping & Custom Circuit Logic'
    ]
  },
  {
    id: 'database',
    title: 'DATABASE & BACKEND',
    icon: 'database',
    description: 'Structuring backend APIs & cloud storage with MongoDB, PostgreSQL, Supabase & Firebase.',
    details: [
      'PostgreSQL & Drizzle / Prisma ORM',
      'MongoDB Document Design & Aggregation',
      'Supabase Auth & Realtime Subscriptions',
      'Firebase Firestore Security & Rules'
    ]
  },
  {
    id: 'iedc-leadership',
    title: 'IEDC TECH LEADERSHIP',
    icon: 'groups',
    description: 'Organizing tech expos, hackathons, AI workshops, gaming tournaments & science exhibitions.',
    details: [
      'Technical Event Planning & Workshop Mentorship',
      'Inter-college Hackathon Coordination',
      'Student Developer Community Building',
      'Project Incubation & Technical Reviews'
    ]
  },
  {
    id: 'innovation',
    title: 'INNOVATION & DESIGN',
    icon: 'bolt',
    description: 'Leading technical initiatives at IEDC, driving MEX315 operations, and promoting student entrepreneurship.',
    details: [
      'Prototyping MVP Solutions for Competitions',
      'UI/UX Architecture for Hardware & Software Systems',
      'Technical Documentation & Grant Pitching',
      'Cross-disciplinary Engineering Collaboration'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'pibots',
    number: '01',
    title: 'PIBOTS WEBSITE & 3D PLATFORM',
    category: 'web',
    subtitle: 'LIVE PLATFORM • PIBOTS.IN • 3D STL VIEWER',
    description: 'Designed & built the official PIBOTS website featuring interactive 3D STL file viewing for custom robotics chassis, full-stack mobile & web management systems.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsPaTOyWILuez_EiJSU59lIylf9wdwtmVm4WeCNiq0xjPxbi_hB7KKAhs4gy717DJfWXXTou3GFmYWY84XxxREcHjFliOi-g8IujlihaO7EgtDFOEJKOki5BmSyQd7Kgfh-OEQ9-Clq2bwnYGpG4er1r7MJb6-0cRcgMkrV1W4aML1Iy82YK_SmWubXdQCsgnGkQlfDdsH-hAcPd-v_vN74KUk41NaIfjGwR9seG6meZoVlVmGW0VfL4',
    tags: ['React', 'Three.js', 'Node.js', '3D STL', 'Tailwind CSS'],
    liveUrl: 'https://pibots.in',
    githubUrl: 'https://github.com/shadinkappachali/pibots-platform',
    is3D: true,
    features: [
      'Interactive 3D Three.js STL Model Renderer',
      'Robotics Component E-commerce Catalog',
      'Real-time Order Tracking & Telemetry Dashboard',
      'Responsive Mobile & Desktop Full-Stack Portal'
    ]
  },
  {
    id: 'nexq',
    number: '02',
    title: 'NEXQ GLOBAL ADMIN DASHBOARD',
    category: 'web',
    subtitle: 'LIVE PLATFORM • NEXQGLOBAL.COM • ADMIN PAGE',
    description: 'Comprehensive high-performance administration dashboard driving MEX315 operations, client management, revenue metrics, and sales analytics.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLul-xsQUXur6nvYVNQTaaJ5_BTn9cC7x9ASsiTkmKo2K6_OyhBfEpV3siqAufWFqEuDnazX-tW9JUIVAT5pai1HCiD-nSsx9USqLU7tQsWmjH4XfoQne8OSuclI0Szq8zfUQ1hLKfusN-jWqFhej7t1wAFnBzrRrx6DcVS4tqeyVZbBvWg1-WCHAlR7yIlQPd6vcQNlDeR4VVNPHNJIFOEKuWryMtN9Veqj-zBi9dwa0_sqys_tvB3DjC4',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Recharts', 'PostgreSQL'],
    liveUrl: 'https://nexqglobal.com',
    githubUrl: 'https://github.com/shadinkappachali/nexq-dashboard',
    features: [
      'Real-time Revenue & Active Clients Telemetry',
      'MEX315 Operations Control Center',
      'Role-based Client Management Tables',
      'CSV Export & Analytics Data Visualization'
    ]
  },
  {
    id: 'roompulse',
    number: '03',
    title: 'ROOMPULSE ATTENDANCE',
    category: 'ai',
    subtitle: 'AI FACE RECOGNITION • ESP32-CAM & OPENCV',
    description: 'Smart automated attendance system combining embedded ESP32-CAM video streaming with Python OpenCV facial recognition algorithms.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtNgYic47F_2KCRCXjPpAcPnQskt_unlhcNWg9CKpe_6ntMOE75jG8DA-zuR09Sps28tDSOuLu0m8jT_OuYkzy3Gn_6aFzK3h4HftHeqQ65k29psDpCw4waEXXHvYGLuue_Nvdg6U1EC9je4dEPAN1M3CdLU4LpB0VhVxP_wescb6so8BgFj7AtpaSUwveMP3OTZEtGfLoAK78rnDRJS8k0QBgyejD5c5ve7D_wn89UiAP6Si1Cpkv7Tg',
    tags: ['Python', 'OpenCV', 'ESP32-CAM', 'Flask', 'SQLite'],
    githubUrl: 'https://github.com/shadinkappachali/roompulse-attendance',
    features: [
      'Real-time ESP32-CAM MJPEG Video Stream Processing',
      'Deep Neural Network Face Detection & Matching',
      'Automated Timestamped Entry/Exit Log Database',
      'Hardware Load & Latency Monitoring Widgets'
    ]
  },
  {
    id: 'hotwheels',
    number: '04',
    title: 'HOT WHEELS E-COMMERCE',
    category: 'ecommerce',
    subtitle: 'NEXT.JS • ANIMATED 3D SHOWCASE',
    description: 'Dynamic automotive e-commerce concept showcase featuring smooth 3D product turnarounds, interactive spec comparison, and dark brutalist aesthetic.',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtALbAGi0nOONfHWs1BsEzxEB9BxLvXU8293g5JwGGKLkqcAW7rXOQbnAHFckisfJH0L6VrNf0gzIfT-zdUu5BSQ_8CIGbEWlRulY3c4aigwkz7Lv4lJYO7lNrzVTh-jAVsSQvB9hzCzm_coA_OKzFDKfEIo0a5fiS6zv8MYHISOZmc30rUFZbFfQS0SXt3oN5O4HjDBhUt7JfzXXJvL9yu-XJjw7FpU3ssYI2PsXka9mvFzgmjNZ_1bhM',
    tags: ['Next.js', 'Framer Motion', '3D Product Canvas', 'Stripe UI'],
    liveUrl: 'https://hotwheels-demo.vercel.app',
    githubUrl: 'https://github.com/shadinkappachali/hotwheels-3d',
    features: [
      'High-velocity 3D Model Inspection Canvas',
      'Interactive Spec Breakdown & Customizer',
      'Animated Cart Drawer with Direct Stripe Integration UI',
      'Custom Dark Ink Noir Theme'
    ]
  }
];

export const SKILLS = [
  'REACT.JS',
  'NEXT.JS',
  'FLUTTER',
  'NODE.JS',
  'PYTHON',
  'MONGODB',
  'FIREBASE',
  'SUPABASE',
  'OPENCV',
  'ARDUINO',
  'POSTGRESQL'
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: 'pibots-exp',
    company: 'PIBOTS WEBSITE & PLATFORMS',
    role: 'Lead Developer & Admin Management',
    active: true,
    description: 'Designed & built the official PIBOTS Website, full-stack mobile & web management systems.'
  },
  {
    id: 'react-exp',
    company: 'REACT DEVELOPMENT INTERNSHIP',
    role: 'Frontend Web Developer',
    description: 'Worked on React-based web apps, built responsive interfaces, and implemented modern component architecture.'
  }
];

export const AWARDS: Award[] = [
  {
    id: 'iedc-head',
    title: 'IEDC TECHNICAL HEAD',
    organization: 'KMCT College of Engineering and Management'
  },
  {
    id: 'best-innovation',
    title: 'BEST INNOVATION AWARD',
    organization: 'Campus Tech Expo / IEDC'
  },
  {
    id: 'outstanding-lead',
    title: 'OUTSTANDING TECHNICAL LEAD',
    organization: 'MEX3.0 Flagship Event'
  }
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'robotics-training',
    title: 'ROBOTICS TRAINING',
    category: 'Workshops & Mentorship',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLv--_dZj1z9gXj6jYZ1kcSDIaiqLDY-98Uvej0OJK8XJH1_YWOorNIWu0gNXjflOa9nQhEHvntx-jygHg1ypjhviFjJSCCj1bxc8xHBgQf15edqkfAnwtf2vH0Q_aCuMjHl1rWSTR6luuVOxvN5PFTtkKBLAMEXc_NXTEv9dgtYC5tK4qQXDP_FINa2MNXgG-aVTFWpTyV9jsHAU_6zItNo6viPsM2AZDxM4HNcQNMka2m4FK4JdUwnjw',
    description: 'Hands-on robotics hardware assembly, sensor wiring, and C++ Arduino microcontroller programming workshop with engineering students.'
  },
  {
    id: 'coding-sessions',
    title: 'CODING SESSIONS',
    category: 'Bootcamps & Hackathons',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLt6U6dAeTvV12PUIfmC4UIxVcN-jUOswAwDpLnMpsnB3_mSVGVb867iTV3NPTiiCG7V9Qk0h0INGegVHtUAHgrzRz-mjQ4y1_4reDeL2UGwvVaKiqD_fMUgRGebJY5gMmo-gsv4opNW5yC0wMUAKGwQvXIDTOrVh10UdVaNbRTgzn110TzO__VXX9bHcj74pYYbOgvAMJr1YUyrLQEGAOBs6bv9wB26Yw0aIQLE_pfq1_LslOwMjx7V0Q',
    description: 'Intense technical session guiding students through Python data structures, OpenCV computer vision pipelines, and web full-stack fundamentals.'
  },
  {
    id: 'tech-expo-demo',
    title: 'TECH EXPO DEMO',
    category: 'Exhibitions & Competitions',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLuADRpfuD1qHAfjRfMgrjSboUDd4dEFug0nzBW5cnbqnp2dE94Hp3uxwntGI1R7_nbWi_5dVQcJ0tjYjnuC0OjIOAWexa6auUnMMUUTH-nAQVrIGfP-ucu0cbL12N8GpWeBYuPES12nM2VyX2mf_Lhidmllsql9jyDkpAfz6NiOb8MzaOE3MBPi1DNDPA706_eDTSWRsSg97OpYk3jy74gA_E7PG9aXy2oWFl5QMoKPq4-cFmVfTvfKoZ4',
    description: 'Demonstrating interactive robotic prototypes, AI face recognition hardware, and IoT automation projects at the campus flagship tech exposition.'
  }
];
