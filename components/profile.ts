// Edit this single file when you add a new project or change contact details.
export const profile={
  name:'Hasan Mesinovic',
  email:'hasan.mesinovic@icloud.com',
  github:'https://github.com/hmesinoviic',
  linkedin:'https://linkedin.com/in/hasan-mesinovic-71026a296',
  location:'Bosnia & Herzegovina',
};
export const projects=[
  {
    
  title: 'MetricFlow',
  type: 'Full-stack web analytics platform',
  description: 'A privacy-minded analytics platform that tracks real website traffic, visitor sessions, pageviews, traffic sources and devices through a custom tracking script.',
  tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Recharts', 'REST API'],
  image: '/projects/metricflow.png',
  repository: 'https://github.com/hmesinoviic/metricflow',
  liveUrl: 'https://metricflow-self.vercel.app/',
  highlights: [
    'Real website traffic tracking',
    'Custom JavaScript tracking script and REST API',
    'Supabase authentication and PostgreSQL database',
    'Multi-website analytics dashboard',
    'Interactive charts and automatic data refresh',
    'Production deployment on Vercel'
  ],
  gallery: [
    { src: '/projects/metricflow.png', label: 'Analytics dashboard' },
    { src: '/projects/metricflow-light.png', label: 'Light mode' },
    { src: '/projects/metricflow-install.png', label: 'Tracking integration' },
    { src: '/projects/metricflow-mobile.png', label: 'Mobile dashboard' }
  ]

  },
 {
  title:'JobTrack',
  type:'Full-stack web application',
  description:'A workspace that turns the chaos of a job search into a clear, manageable pipeline. Track applications, interviews, and progress from one dashboard.',
  tags:['Next.js','TypeScript','Supabase','PostgreSQL','Recharts'],
  image:'/projects/dark.png',
  repository:'https://github.com/hmesinoviic/jobtrack',
  // Add your exact Vercel URL here after deploying JobTrack.
  liveUrl:'',
  highlights:['CRUD with persistent demo data and optional cloud storage','Kanban stages with drag-and-drop and accessible status controls','Calendar, analytics, interview conversion and CSV export','Optional email authentication and PostgreSQL row-level security'],
  gallery:[
    {src:'/projects/dark.png',label:'Dark dashboard'},
    {src:'/projects/dashboard.png',label:'Light dashboard'},
    {src:'/projects/board.png',label:'Kanban board'},
    {src:'/projects/calendar.png',label:'Interview calendar'}
  ],
 },
 {
  title: 'NovaShop',
  type: 'Full-stack e-commerce application',
  description: 'A modern electronics webshop featuring product management, shopping cart, wishlist, checkout and an admin dashboard.',
  tags: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL'],
  image: '/projects/novashop-storefront.png',
  repository: 'https://github.com/hmesinoviic/novashop',
  liveUrl: '',
  highlights: [
    'Product catalog with search and filtering',
    'Shopping cart and wishlist',
    'Checkout and order management',
    'Admin dashboard with inventory management'
  ],
  gallery: [
    { src: '/projects/novashop-storefront.png', label: 'Storefront' },
    { src: '/projects/novashop-catalog.png', label: 'Product catalog' },
    { src: '/projects/novashop-admin.png', label: 'Admin dashboard' },
    { src: '/projects/novashop-product.png', label: 'Product details' }
  ]
},
] as const;
export const education={
 title:'Software Engineering',
 organization:'University of Zenica · Faculty of Polytechnic',
 period:'Oct 2023 – Present',
 description:'Undergraduate studies focused on web technologies, object-oriented programming, relational databases, software testing and system analysis.'
};
export const experience=[
 {title:'IT Intern / Trainee',organization:'BH Telecom · Zenica, Bosnia & Herzegovina',period:'Mar 2026',description:'Assisted with routine IT activities and gained exposure to telecommunications systems and IT infrastructure.'},
 {title:'Postal Delivery Worker (Seasonal)',organization:'Deutsche Post · Germany',period:'Jul 2024 – Sep 2026',description:'Managed delivery routes independently, organized parcels and correspondence, and communicated with customers while meeting daily deadlines.'}
];
export const skills=[
 {title:'Web development',items:['JavaScript','TypeScript','React','Next.js','HTML & CSS']},
 {title:'Backend & databases',items:['C#','.NET','EF Core','SQL Server','PostgreSQL','Supabase']},
 {title:'Tools & fundamentals',items:['Git & GitHub','OOP','Software testing','VS Code','Vercel']}
];
