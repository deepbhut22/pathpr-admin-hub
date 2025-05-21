import { Consultant, DrawType, MonthlyUserData, News, ProvinceData, RecentDraw, BlogPostNew } from '@/types';

export const recentDraws = [
  {
    id: '1',
    number: 296,
    date: '2025-05-10',
    type: 'CEC',
    invitations: 1200,
    crsCutOff: 485,
    drawType: DrawType.EXPRESS_ENTRY
  },
  {
    id: '2',
    number: 295,
    date: '2025-05-01',
    type: 'FSW',
    invitations: 900,
    crsCutOff: 520,
    drawType: DrawType.EXPRESS_ENTRY
  },
  {
    id: '3',
    number: 294,
    date: '2025-04-20',
    type: 'PNP',
    invitations: 750,
    crsCutOff: 780,
    drawType: DrawType.PROVINCIAL
  },
  {
    id: '4',
    number: 293,
    date: '2025-04-10',
    type: 'CEC',
    invitations: 1000,
    crsCutOff: 483,
    drawType: DrawType.EXPRESS_ENTRY
  },
  {
    id: '5',
    number: 292,
    date: '2025-04-01',
    type: 'FSW',
    invitations: 850,
    crsCutOff: 518,
    drawType: DrawType.EXPRESS_ENTRY
  },
  {
    id: '6',
    number: 291,
    date: '2025-03-20',
    type: 'PNP',
    invitations: 700,
    crsCutOff: 775,
    drawType: DrawType.PROVINCIAL
  },
  {
    id: '7',
    number: 290,
    date: '2025-03-10',
    type: 'CEC',
    invitations: 1100,
    crsCutOff: 480,
    drawType: DrawType.EXPRESS_ENTRY
  },
  {
    id: '8',
    number: 289,
    date: '2025-03-01',
    type: 'FSW',
    invitations: 800,
    crsCutOff: 515,
    drawType: DrawType.EXPRESS_ENTRY
  },
  {
    id: '9',
    number: 288,
    date: '2025-02-20',
    type: 'PNP',
    invitations: 650,
    crsCutOff: 772,
    drawType: DrawType.PROVINCIAL
  },
  {
    id: '10',
    number: 287,
    date: '2025-02-10',
    type: 'CEC',
    invitations: 950,
    crsCutOff: 478,
    drawType: DrawType.EXPRESS_ENTRY
  }
];

export const news: News[] = [
  {
    id: '1',
    title: 'Express Entry: Canada invites 1,500 candidates with minimum CRS of 495',
    summary: 'Immigration, Refugees and Citizenship Canada (IRCC) held an all-program Express Entry draw on May 1, 2025.',
    content: 'IRCC invited 1,500 candidates who had a minimum Comprehensive Ranking System (CRS) score of 495. Today\'s draw is the first all-program draw since April 15 where 1,000 candidates with a minimum score of 497 were invited.',
    date: '2025-05-01',
    imageUrl: 'https://images.unsplash.com/photo-1535082623926-b39352a03fb7',
    source: 'IRCC',
    category: 'federal',
    isDisplayed: true
  },
  {
    id: '2',
    title: 'British Columbia sends out invitations under new PNP draw',
    summary: 'British Columbia issued invitations to apply for provincial nomination to qualified entrepreneurs through its Provincial Nominee Program (PNP) this week.',
    content: 'The British Columbia Provincial Nominee Program (BC PNP) held draws for candidates in the Skills Immigration (SI) and Express Entry BC (EEBC) streams on April 20, 2025.',
    date: '2025-04-20',
    imageUrl: 'https://images.pexels.com/photos/2416602/pexels-photo-2416602.jpeg',
    source: 'BC PNP',
    category: 'provincial',
    isDisplayed: true
  },
  {
    id: '3',
    title: 'Canada announces changes to Post-Graduation Work Permit eligibility',
    summary: 'The Canadian government has announced key changes to the Post-Graduation Work Permit (PGWP) eligibility criteria.',
    content: 'Starting August 1, 2025, international students must meet stricter language proficiency requirements and demonstrate sufficient financial resources to qualify for a Post-Graduation Work Permit.',
    date: '2025-04-15',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1',
    source: 'IRCC',
    category: 'education',
    isDisplayed: false
  },
  {
    id: '4',
    title: 'Ontario introduces new stream for international students',
    summary: 'The Ontario Immigrant Nominee Program (OINP) has launched a new stream targeting international students in specific fields.',
    content: 'The Ontario Immigrant Nominee Program has launched the "Innovation Stream" for international graduates with degrees in STEM fields from Ontario institutions.',
    date: '2025-04-05',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644',
    source: 'OINP',
    category: 'provincial',
    isDisplayed: true
  },
  {
    id: '5',
    title: 'Family Reunification Lottery opens for 2025 applications',
    summary: 'IRCC has reopened the Parents and Grandparents Program (PGP) lottery for 2025 with 30,000 sponsorship spots.',
    content: 'Immigration, Refugees and Citizenship Canada (IRCC) announced today that the Parents and Grandparents Program (PGP) will accept 30,000 applications in 2025. The intake window for expressions of interest will be open from May 15 to June 15, 2025.',
    date: '2025-03-25',
    imageUrl: 'https://images.unsplash.com/photo-1529634597503-139d3726fed5',
    source: 'IRCC',
    category: 'federal',
    isDisplayed: true
  },
  {
    id: '6',
    title: 'Manitoba PNP issues 450 invitations in latest draw',
    summary: 'The Manitoba Provincial Nominee Program (MPNP) invited 450 candidates across three immigration streams on March 20.',
    content: 'The Manitoba Provincial Nominee Program issued 450 Letters of Advice to Apply (LAAs) across the Skilled Workers in Manitoba, Skilled Workers Overseas, and International Education streams. The minimum score was 650 points for all streams.',
    date: '2025-03-20',
    imageUrl: 'https://images.unsplash.com/photo-1492666673288-3c4b8a31410c',
    source: 'MPNP',
    category: 'provincial',
    isDisplayed: true
  },
  {
    id: '7',
    title: 'Canada to increase immigration targets for economic class immigrants',
    summary: 'The Canadian government has announced plans to increase immigration targets for economic class immigrants over the next three years.',
    content: 'Canada\'s Immigration Minister announced that the country will aim to welcome 250,000 economic immigrants in 2026, up from the current target of 210,000. This increase reflects Canada\'s growing demand for skilled workers in key sectors.',
    date: '2025-03-15',
    imageUrl: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8',
    source: 'IRCC',
    category: 'policy',
    isDisplayed: false
  },
  {
    id: '8',
    title: 'Study reveals economic impact of immigration on Canadian communities',
    summary: 'A new study published by Statistics Canada highlights the positive economic contributions of immigrants in mid-sized Canadian cities.',
    content: 'Research shows that communities with higher immigration rates experienced 15% faster economic growth on average compared to similar-sized cities with lower immigration levels. The study tracked economic indicators across 50 Canadian communities over a 10-year period.',
    date: '2025-03-01',
    imageUrl: 'https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3',
    source: 'Statistics Canada',
    category: 'general',
    isDisplayed: true
  }
];

export const consultants: Consultant[] = [
  {
    _id: '1',
    category: 'Consultant',
    businessName: 'Maple Immigration Solutions',
    logoUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf',
    fullName: 'Jane Doe, RCIC',
    shortBio: 'Jane Doe is a Regulated Canadian Immigration Consultant with over 10 years of experience helping clients navigate Canada\'s immigration system. She specializes in Express Entry and Provincial Nominee Programs.',
    about: 'Maple Immigration Solutions is a full-service immigration consultancy based in Vancouver, BC. Founded in 2010, our team offers personalized guidance across all federal and provincial immigration programs, delivering tailored strategies to achieve Canadian permanent residency for skilled workers, students, and families.',
    officeAddress: '123 Main St, Vancouver, BC',
    city: 'Vancouver',
    serviceAreas: ['British Columbia', 'Alberta'],
    membershipNumber: 'R123456',
    licenseStatus: 'Active',
    licenseExpiry: '2026-06-30',
    phoneNumber: '+1-604-555-0123',
    emailAddress: 'jane.doe@mapleimmigration.ca',
    websiteUrl: 'https://mapleimmigration.ca',
    contactPersonName: 'Sarah Lee',
    contactPersonPhone: '+1-604-555-0456',
    contactPersonEmail: 'sarah.lee@mapleimmigration.ca',
    deliveryEmail: 'deliveries@mapleimmigration.ca',
    languagesSpoken: ['English', 'French'],
    starRating: 4.8,
    totalNumberOfReviews: 125,
    testimonials: [
      'Jane made my Express Entry process seamless and stress-free.',
      'Highly recommend Jane for her professionalism and expertise.'
    ],
    areasOfExpertise: ['Express Entry', 'Provincial Nominee Programs', 'Study Permits'],
    consultationFees: [
      {
        serviceName: 'Initial Consultation',
        cost: 100,
        duration: '30 minutes'
      },
      {
        serviceName: 'Full Application Review',
        cost: 250,
        duration: '1 hour'
      }
    ],
    serviceStartsFrom: 100,
    isFeatured: true,
    level: 1
  },
  {
    _id: '2',
    category: 'Law Firm',
    businessName: 'Northern Lights Immigration Law',
    logoUrl: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521',
    fullName: 'Robert Johnson, LLB',
    shortBio: 'Robert Johnson is a Canadian immigration lawyer with 15+ years of experience. He has successfully handled thousands of cases across all immigration streams.',
    about: 'Northern Lights Immigration Law is a boutique law firm specializing exclusively in Canadian immigration law. Our team of experienced lawyers provides comprehensive legal services for permanent residence applications, temporary permits, citizenship, appeals, and humanitarian cases.',
    officeAddress: '456 Bay Street, Toronto, ON',
    city: 'Toronto',
    serviceAreas: ['Ontario', 'Quebec', 'Nova Scotia'],
    membershipNumber: 'L567890',
    licenseStatus: 'Active',
    licenseExpiry: '2027-05-15',
    phoneNumber: '+1-416-555-7890',
    emailAddress: 'robert.johnson@northernlightslaw.ca',
    websiteUrl: 'https://northernlightslaw.ca',
    contactPersonName: 'Emily Chen',
    contactPersonPhone: '+1-416-555-7891',
    contactPersonEmail: 'emily.chen@northernlightslaw.ca',
    deliveryEmail: 'admin@northernlightslaw.ca',
    languagesSpoken: ['English', 'French', 'Mandarin'],
    starRating: 4.9,
    totalNumberOfReviews: 210,
    testimonials: [
      'Robert and his team were instrumental in my successful appeal case.',
      'The expertise at Northern Lights is unmatched. Highly recommended!'
    ],
    areasOfExpertise: ['Business Immigration', 'Family Sponsorship', 'Appeals & Litigation'],
    consultationFees: [
      {
        serviceName: 'Initial Consultation',
        cost: 150,
        duration: '45 minutes'
      },
      {
        serviceName: 'Case Assessment',
        cost: 300,
        duration: '1.5 hours'
      }
    ],
    serviceStartsFrom: 150,
    isFeatured: true,
    level: 1
  },
  {
    _id: '3',
    category: 'Consultant',
    businessName: 'True North Immigration Services',
    logoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a',
    fullName: 'Aisha Patel, RCIC',
    shortBio: 'Aisha Patel is a Regulated Canadian Immigration Consultant specializing in study permits and the Canadian Experience Class pathways.',
    about: 'True North Immigration Services offers specialized support for international students and foreign workers seeking permanent residency in Canada. Our consultancy has a proven track record of guiding clients through the complexities of Canadian immigration policies with a focus on educational pathways.',
    officeAddress: '789 Albert Street, Ottawa, ON',
    city: 'Ottawa',
    serviceAreas: ['Ontario', 'Quebec'],
    membershipNumber: 'R234567',
    licenseStatus: 'Active',
    licenseExpiry: '2026-04-10',
    phoneNumber: '+1-613-555-3456',
    emailAddress: 'aisha.patel@truenorthimmigration.ca',
    websiteUrl: 'https://truenorthimmigration.ca',
    contactPersonName: 'Aisha Patel',
    contactPersonPhone: '+1-613-555-3456',
    contactPersonEmail: 'aisha.patel@truenorthimmigration.ca',
    deliveryEmail: 'documents@truenorthimmigration.ca',
    languagesSpoken: ['English', 'Hindi', 'Urdu', 'Punjabi'],
    starRating: 4.7,
    totalNumberOfReviews: 98,
    testimonials: [
      'Aisha\'s guidance was invaluable during my transition from student to permanent resident.',
      'True North provided clear advice at every stage of my immigration journey.'
    ],
    areasOfExpertise: ['Study Permits', 'Canadian Experience Class', 'PGWP Applications'],
    consultationFees: [
      {
        serviceName: 'Student Pathway Consultation',
        cost: 90,
        duration: '30 minutes'
      },
      {
        serviceName: 'CEC Eligibility Assessment',
        cost: 180,
        duration: '1 hour'
      }
    ],
    serviceStartsFrom: 90,
    isFeatured: true,
    level: 1
  },
  {
    _id: '4',
    category: 'Law Firm',
    businessName: 'Prairie Immigration Law Group',
    logoUrl: 'https://images.unsplash.com/photo-1556157382-97eda2d62296',
    fullName: 'Michael Zhang, JD',
    shortBio: 'Michael Zhang is a senior immigration attorney with extensive experience in business immigration and investor programs.',
    about: 'Prairie Immigration Law Group is a leading immigration law firm serving Western Canada. Our team specializes in business immigration, investor programs, and complex cases requiring legal intervention. We pride ourselves on delivering strategic legal solutions for high-net-worth individuals and corporations.',
    officeAddress: '101 1st Avenue, Calgary, AB',
    city: 'Calgary',
    serviceAreas: ['Alberta', 'Saskatchewan', 'Manitoba'],
    membershipNumber: 'L654321',
    licenseStatus: 'Active',
    licenseExpiry: '2027-08-22',
    phoneNumber: '+1-403-555-9876',
    emailAddress: 'michael.zhang@prairieimmigrationlaw.ca',
    websiteUrl: 'https://prairieimmigrationlaw.ca',
    contactPersonName: 'Laura Wilson',
    contactPersonPhone: '+1-403-555-8765',
    contactPersonEmail: 'laura.wilson@prairieimmigrationlaw.ca',
    deliveryEmail: 'legal@prairieimmigrationlaw.ca',
    languagesSpoken: ['English', 'Mandarin', 'Cantonese'],
    starRating: 4.6,
    totalNumberOfReviews: 87,
    testimonials: [
      'Michael\'s expertise in business immigration was instrumental for our company\'s expansion to Canada.',
      'The Prairie Immigration Law Group team delivered excellent results with our investor visa application.'
    ],
    areasOfExpertise: ['Investor Programs', 'Business Immigration', 'Corporate Transfers'],
    consultationFees: [
      {
        serviceName: 'Business Immigration Consultation',
        cost: 200,
        duration: '1 hour'
      },
      {
        serviceName: 'Investor Program Assessment',
        cost: 350,
        duration: '1.5 hours'
      }
    ],
    serviceStartsFrom: 200,
    isFeatured: true,
    level: 1
  },
  {
    _id: '5',
    category: 'Consultant',
    businessName: 'Atlantic Shores Immigration',
    logoUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df',
    fullName: 'Marie Leblanc, RCIC',
    shortBio: 'Marie Leblanc is a bilingual immigration consultant with specialized knowledge of Atlantic Immigration programs and Francophone mobility.',
    about: 'Atlantic Shores Immigration provides expert guidance for individuals and families looking to settle in Atlantic Canada. We specialize in provincial programs for New Brunswick, Nova Scotia, Prince Edward Island, and Newfoundland & Labrador, with particular expertise in Francophone immigration pathways.',
    officeAddress: '32 Water Street, Halifax, NS',
    city: 'Halifax',
    serviceAreas: ['Nova Scotia', 'New Brunswick', 'PEI', 'Newfoundland & Labrador'],
    membershipNumber: 'R345678',
    licenseStatus: 'Active',
    licenseExpiry: '2026-11-15',
    phoneNumber: '+1-902-555-2345',
    emailAddress: 'marie.leblanc@atlanticshores.ca',
    websiteUrl: 'https://atlanticshores.ca',
    contactPersonName: 'Jean Tremblay',
    contactPersonPhone: '+1-902-555-3456',
    contactPersonEmail: 'jean.tremblay@atlanticshores.ca',
    deliveryEmail: 'documents@atlanticshores.ca',
    languagesSpoken: ['English', 'French'],
    starRating: 4.9,
    totalNumberOfReviews: 76,
    testimonials: [
      'Marie\'s understanding of the Atlantic Immigration Program made my relocation to Halifax seamless.',
      'I\'m grateful for the personalized attention and regional expertise provided by Atlantic Shores.'
    ],
    areasOfExpertise: ['Atlantic Immigration Program', 'Francophone Mobility', 'Provincial Nominee Programs'],
    consultationFees: [
      {
        serviceName: 'Atlantic Immigration Consultation',
        cost: 110,
        duration: '45 minutes'
      },
      {
        serviceName: 'Provincial Pathways Assessment',
        cost: 220,
        duration: '1 hour'
      }
    ],
    serviceStartsFrom: 110,
    isFeatured: true,
    level: 1
  },
  {
    _id: '6',
    category: 'Law Firm',
    businessName: 'Pacific Gateway Immigration Law',
    logoUrl: 'https://images.unsplash.com/photo-1521791055366-0d553872125f',
    fullName: 'David Kim, JD',
    shortBio: 'David Kim specializes in complex immigration cases including humanitarian applications and refugee claims.',
    about: 'Pacific Gateway Immigration Law provides comprehensive legal services focusing on human rights-based immigration cases. Our firm has extensive experience representing clients in humanitarian & compassionate applications, refugee claims, and appeals before the Immigration and Refugee Board.',
    officeAddress: '567 Burrard Street, Vancouver, BC',
    city: 'Vancouver',
    serviceAreas: ['British Columbia', 'Yukon'],
    membershipNumber: 'L987654',
    licenseStatus: 'Active',
    licenseExpiry: '2027-03-28',
    phoneNumber: '+1-604-555-8765',
    emailAddress: 'david.kim@pacificgatewaylaw.ca',
    websiteUrl: 'https://pacificgatewaylaw.ca',
    contactPersonName: 'Michelle Wong',
    contactPersonPhone: '+1-604-555-9876',
    contactPersonEmail: 'michelle.wong@pacificgatewaylaw.ca',
    deliveryEmail: 'cases@pacificgatewaylaw.ca',
    languagesSpoken: ['English', 'Korean', 'Spanish'],
    starRating: 4.8,
    totalNumberOfReviews: 112,
    testimonials: [
      'David\'s expertise in refugee law was life-changing for our family.',
      'Pacific Gateway provided compassionate and effective representation during a difficult time.'
    ],
    areasOfExpertise: ['Humanitarian Applications', 'Refugee Claims', 'Inadmissibility Appeals'],
    consultationFees: [
      {
        serviceName: 'Refugee Claim Consultation',
        cost: 180,
        duration: '1 hour'
      },
      {
        serviceName: 'Appeal Case Assessment',
        cost: 250,
        duration: '1 hour'
      }
    ],
    serviceStartsFrom: 180,
    isFeatured: true,
    level: 1
  },
  {
    _id: '7',
    category: 'Consultant',
    businessName: 'Northern Horizons Immigration',
    logoUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
    fullName: 'James Wilson, RCIC',
    shortBio: 'James Wilson is a former immigration officer with specialized knowledge of northern and remote community immigration programs.',
    about: 'Northern Horizons Immigration focuses on connecting skilled workers with opportunities in northern and remote Canadian communities. Our consultancy works closely with employers and community organizations in the territories and northern provinces to facilitate successful immigration pathways.',
    officeAddress: '47 Yellowknife Drive, Yellowknife, NT',
    city: 'Yellowknife',
    serviceAreas: ['Northwest Territories', 'Yukon', 'Nunavut', 'Northern Saskatchewan'],
    membershipNumber: 'R456789',
    licenseStatus: 'Active',
    licenseExpiry: '2026-08-05',
    phoneNumber: '+1-867-555-1234',
    emailAddress: 'james.wilson@northernhorizons.ca',
    websiteUrl: 'https://northernhorizons.ca',
    contactPersonName: 'James Wilson',
    contactPersonPhone: '+1-867-555-1234',
    contactPersonEmail: 'james.wilson@northernhorizons.ca',
    deliveryEmail: 'files@northernhorizons.ca',
    languagesSpoken: ['English', 'French', 'Inuktitut'],
    starRating: 4.7,
    totalNumberOfReviews: 43,
    testimonials: [
      'James\'s understanding of northern communities was invaluable for my relocation to Yellowknife.',
      'Northern Horizons made the transition to living in the North smooth and well-supported.'
    ],
    areasOfExpertise: ['Northern and Remote Immigration Pilot', 'Territorial Nominee Programs', 'Rural Immigration Pathways'],
    consultationFees: [
      {
        serviceName: 'Northern Immigration Consultation',
        cost: 120,
        duration: '45 minutes'
      },
      {
        serviceName: 'Remote Community Placement Assessment',
        cost: 240,
        duration: '1 hour'
      }
    ],
    serviceStartsFrom: 120,
    isFeatured: true,
    level: 1
  }
];

// export const blogPostsData: BlogPostNew[] = [
//   {
//     id: "1",
//     slug: "getting-started-with-react",
//     title: "Getting Started with React in 2025",
//     excerpt: "Learn how to build modern React applications with the latest features and best practices.",
//     thumbnailUrl: "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
//     author: {
//       // id: "a1",
//       name: "Sarah Johnson",
//       avatarUrl: "/images/authors/sarah.jpg"
//     },
//     content: `# Getting Started with React in 2025

// React continues to evolve and improve with each passing year. In this guide, we'll explore the latest best practices, tools, and techniques for building modern React applications in 2025.

// ## Setting Up Your Development Environment

// First, let's set up a new React project using the latest tools:

// \`\`\`bash
// # Using Create React App
// npx create-react-app my-app --template typescript

// # Or using Vite (recommended for faster builds)
// npm create vite@latest my-app -- --template react-ts
// \`\`\`

// ## Key Concepts to Understand

// ### 1. React Hooks

// Hooks remain the cornerstone of React development...`,
//     categories: ["Development", "React", "Frontend"],
//     tags: ["React", "JavaScript", "TypeScript", "Web Development"],
//     status: "published",
//     readingTime: 8,
//     createdAt: "2025-05-10T10:30:00Z",
//     updatedAt: "2025-05-15T14:45:00Z",
//     publishedAt: "2025-05-15T15:00:00Z",
//     seo: {
//       metaTitle: "Getting Started with React in 2025 | Dev Blog",
//       metaDescription: "A comprehensive guide to building modern React applications with the latest features and best practices in 2025.",
//       metaKeywords: ["React", "JavaScript", "Frontend", "Web Development"],
//       openGraphImageUrl: "/images/og/react-guide-og.jpg"
//     },
//     tableData: [
//       {
//         headers: ["Tool", "Purpose", "Recommendation"],
//         rows: [
//           ["Vite", "Build Tool", "Highly Recommended"],
//           ["TypeScript", "Type Safety", "Recommended"],
//           ["React Query", "Data Fetching", "Recommended"],
//           ["Zustand", "State Management", "Optional"]
//         ],
//         caption: "Popular React Tools in 2025"
//       }
//     ],
//     imageData: [
//       {
//         src: "/images/blog/react-architecture.jpg",
//         alt: "React Component Architecture Diagram",
//         caption: "Modern React Component Architecture",
//         position: "center"
//       }
//     ],
//     isFeatured: true,
//   },
//   {
//     id: "2",
//     slug: "advanced-css-techniques",
//     title: "Advanced CSS Techniques You Should Know",
//     excerpt: "Discover powerful CSS techniques that will take your web designs to the next level.",
//     thumbnailUrl: "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
//     author: {
//       id: "a2",
//       name: "Alex Chen",
//       avatarUrl: "/images/authors/alex.jpg"
//     },
//     content: `# Advanced CSS Techniques You Should Know

// CSS continues to evolve with powerful features that make complex designs easier to implement...`,
//     categories: ["Design", "CSS", "Frontend"],
//     tags: ["CSS", "Web Design", "Animation", "Layout"],
//     status: "published",
//     readingTime: 6,
//     createdAt: "2025-05-05T09:15:00Z",
//     updatedAt: "2025-05-10T11:30:00Z",
//     publishedAt: "2025-05-10T12:00:00Z",
//     imageData: [
//       {
//         src: "/images/blog/css-grid-example.jpg",
//         alt: "CSS Grid Layout Example",
//         caption: "Complex layouts made simple with CSS Grid",
//         position: "center"
//       },
//       {
//         src: "/images/blog/css-animation.jpg",
//         alt: "CSS Animation Example",
//         caption: "Smooth animations with CSS transitions",
//         position: "right"
//       }
//     ],
//     videoData: [
//       {
//         url: "https://www.youtube.com/embed/xYkz0Ueg0L4",
//         type: "youtube",
//         caption: "CSS Grid Tutorial"
//       }
//     ],
//     isFeatured: true,
//   },
//   {
//     id: "3",
//     slug: "mastering-typescript",
//     title: "Mastering TypeScript for Modern Development",
//     excerpt: "A comprehensive guide to leveraging TypeScript in your projects for better code quality.",
//     thumbnailUrl: "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
//     author: {
//       id: "a3",
//       name: "Michael Brown",
//       avatarUrl: "/images/authors/michael.jpg"
//     },
//     content: `# Mastering TypeScript for Modern Development

// TypeScript has become an essential tool for JavaScript developers seeking type safety and improved tooling...`,
//     categories: ["Development", "TypeScript", "Programming"],
//     tags: ["TypeScript", "JavaScript", "Programming", "Type Safety"],
//     status: "published",
//     readingTime: 10,
//     createdAt: "2025-04-28T14:20:00Z",
//     updatedAt: "2025-05-03T16:45:00Z",
//     publishedAt: "2025-05-04T10:00:00Z",
//     tableData: [
//       {
//         headers: ["Feature", "Description", "Benefit"],
//         rows: [
//           ["Type Inference", "Automatic type detection", "Less manual typing"],
//           ["Interfaces", "Type definitions for objects", "Better IDE suggestions"],
//           ["Generics", "Reusable components", "Type-safe flexibility"]
//         ],
//         caption: "Key TypeScript Features"
//       }
//     ],
//     isFeatured: true,
//   },
//   {
//     id: "4",
//     slug: "responsive-design-principles",
//     title: "Core Principles of Responsive Web Design",
//     excerpt: "Learn the fundamental principles that make websites work beautifully across all device sizes.",
//     thumbnailUrl: "https://images.ctfassets.net/hrltx12pl8hq/28ECAQiPJZ78hxatLTa7Ts/2f695d869736ae3b0de3e56ceaca3958/free-nature-images.jpg?fit=fill&w=1200&h=630",
//     author: {
//       id: "a2",
//       name: "Alex Chen",
//       avatarUrl: "/images/authors/alex.jpg"
//     },
//     content: `# Core Principles of Responsive Web Design

// Creating websites that provide an optimal viewing experience across a wide range of devices has become essential...`,
//     categories: ["Design", "CSS", "UX"],
//     tags: ["Responsive Design", "Mobile First", "Web Design", "Media Queries"],
//     status: "published",
//     readingTime: 7,
//     createdAt: "2025-05-01T08:45:00Z",
//     updatedAt: "2025-05-02T13:20:00Z",
//     publishedAt: "2025-05-02T15:00:00Z",
//     imageData: [
//       {
//         src: "/images/blog/responsive-example.jpg",
//         alt: "Responsive design across multiple devices",
//         caption: "One design, many devices",
//         position: "center"
//       }
//     ],
//     isFeatured: true,
//   }
// ];


// Analytics data


export const analyticsData = {
  totalUsers: 7850,
  newUsersToday: 34,
  newUsersThisMonth: 321,
  totalConsultants: consultants.length,
  consultationRequests: 189,
  monthlyUserData: [
    { month: 'Jan', users: 450 },
    { month: 'Feb', users: 470 },
    { month: 'Mar', users: 510 },
    { month: 'Apr', users: 550 },
    { month: 'May', users: 620 },
    { month: 'Jun', users: 650 },
    { month: 'Jul', users: 680 },
    { month: 'Aug', users: 720 },
    { month: 'Sep', users: 740 },
    { month: 'Oct', users: 760 },
    { month: 'Nov', users: 790 },
    { month: 'Dec', users: 810 },
  ],
  provinceData: [
    { name: 'Ontario', count: 2540 },
    { name: 'British Columbia', count: 1680 },
    { name: 'Quebec', count: 1240 },
    { name: 'Alberta', count: 890 },
    { name: 'Manitoba', count: 450 },
    { name: 'Saskatchewan', count: 380 },
    { name: 'Nova Scotia', count: 320 },
    { name: 'New Brunswick', count: 190 },
    { name: 'Newfoundland', count: 160 }
  ],
  consultantsByCity: {
    'Vancouver': 2,
    'Toronto': 1,
    'Ottawa': 1,
    'Calgary': 1,
    'Halifax': 1,
    'Yellowknife': 1
  },
  consultantsByProvince: {
    'British Columbia': 2,
    'Ontario': 2,
    'Alberta': 1,
    'Nova Scotia': 1,
    'Northwest Territories': 1
  },
  consultantsByCategory: {
    'Consultant': 4,
    'Law Firm': 3
  }
};
