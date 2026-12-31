export const profile = {
  name: 'Mohd Azam Ansari',
  shortName: 'Azam',
  email: 'mohdazamansari72@gmail.com',
  github: 'https://github.com/Azam07x',
  linkedin: 'https://www.linkedin.com/in/mohd-azam-ansari-38bb69252',
  resume: '/resume/Mohd-Azam-Ansari-Resume.pdf',
  locations: ['Lucknow', 'Delhi NCR', 'Pune', 'Bengaluru', 'Mumbai', 'Remote'],
  languages: ['English', 'Hindi', 'Urdu'],
  hobbies: ['Exploring new tech', 'Gaming', 'Cricket', 'Football'],
}

export const roles = [
  'Network Engineer',
  'Security Analyst',
  'Web Developer',
  'Software Developer',
  'AI/ML Learner',
]

export type Project = {
  id: string
  name: string
  kind: string
  description: string
  tags: string[]
  image: { src: string; width: number; height: number; alt: string }
  live?: string
  repo: string
}

export const projects = {
  clickkdesi: {
    id: 'clickkdesi',
    name: 'Clickkdesi',
    kind: 'E-commerce website',
    description:
      'A streetwear storefront with a bold, type-led homepage. I worked on the Figma design and frontend during my internship at Avenroo Technologies, building homepage and product sections alongside teammates.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Figma'],
    image: {
      src: '/images/clickkdesi.webp',
      width: 1280,
      height: 800,
      alt: 'Clickkdesi homepage with a black hoodie in front of the words Streetwear Reimagined',
    },
    live: 'https://azam07x.github.io/Clickkdesi/',
    repo: 'https://github.com/Azam07x/Clickkdesi',
  },
  taskflow: {
    id: 'taskflow',
    name: 'TaskFlow',
    kind: 'Task management system',
    description:
      'A React dashboard for creating, filtering and tracking tasks. It has a drag-and-drop Kanban board, due-date tracking, live analytics and a dark theme, and saves everything in the browser.',
    tags: ['React', 'JavaScript', 'CSS', 'Local Storage'],
    image: {
      src: '/images/taskflow.webp',
      width: 1280,
      height: 800,
      alt: 'TaskFlow dashboard showing task counts, search, filters and an empty task workspace',
    },
    live: 'https://azam07x.github.io/TaskFlow/',
    repo: 'https://github.com/Azam07x/TaskFlow',
  },
  medicore: {
    id: 'medicore',
    name: 'MediCore',
    kind: 'Hospital management system',
    description:
      'Manages patients, doctors, appointments, rooms and billing. It blocks double bookings, exports CSV files and prints invoices, all without a single third-party package.',
    tags: ['Python', 'SQLite', 'JavaScript', 'REST API'],
    image: {
      src: '/images/medicore.webp',
      width: 1280,
      height: 800,
      alt: 'MediCore dashboard with patient totals, a billing chart and bed occupancy',
    },
    repo: 'https://github.com/Azam07x/MediCore-HMS',
  },
  wifi: {
    id: 'wifi',
    name: 'Wi-Fi Security Analyzer',
    kind: 'Defensive security tool',
    description:
      'Checks the Wi-Fi network you are connected to: security protocol, encryption, WPS and password strength. It turns the findings into one score with clear recommendations, and exports TXT, JSON or HTML reports.',
    tags: ['Python', 'Wi-Fi security', 'Reporting', 'Automated tests'],
    image: {
      src: '/images/wifi-analyzer.webp',
      width: 880,
      height: 550,
      alt: 'Terminal output of the Wi-Fi Security Analyzer showing an overall security score of 84 out of 100',
    },
    repo: 'https://github.com/Azam07x/Wifi-Security-Analyzer',
  },
  catalogue: {
    id: 'catalogue',
    name: 'Product Catalogue',
    kind: 'Frontend build',
    description:
      'A product listing page for 24 items with search by name, category filters, price sorting and pagination.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: {
      src: '/images/catalogue.webp',
      width: 1280,
      height: 800,
      alt: 'Product Catalogue page with category filters and product cards',
    },
    live: 'https://product-catalogue-henna.vercel.app',
    repo: 'https://github.com/Azam07x/Product-Catalogue',
  },
  search: {
    id: 'search',
    name: 'ShopFind',
    kind: 'Live product search',
    description:
      'A React search page that fetches products from the DummyJSON API and updates results once you pause typing.',
    tags: ['React', 'API', 'CSS Grid'],
    image: {
      src: '/images/search.webp',
      width: 1280,
      height: 800,
      alt: 'ShopFind search page with a large search field and suggested searches',
    },
    live: 'https://product-search-react-seven.vercel.app',
    repo: 'https://github.com/Azam07x/Product-Search-React',
  },
} satisfies Record<string, Project>

export type Field = {
  slug: string
  title: string
  plate: string
  door: string
  intro: string
  resume: string
  skills: { label: string; items: string[] }[]
  learning: string[]
  projects: Project[]
  labs: { name: string; tools: string; note: string }[]
  showPaper?: boolean
}

export const fields: Field[] = [
  {
    slug: 'networking',
    title: 'Networking',
    plate: 'Network Engineer',
    door: 'var(--door-1)',
    intro:
      'The field I am aiming for. I am building the fundamentals behind network, NOC and IT support work: how traffic moves, how it breaks and how to trace the fault.',
    resume: '/resume/Mohd-Azam-Ansari-Networking.pdf',
    skills: [
      {
        label: 'Networking',
        items: ['TCP/IP', 'OSI model', 'DNS', 'DHCP', 'IPv4 and IPv6', 'Routing and switching', 'Troubleshooting'],
      },
      { label: 'Tools', items: ['Cisco Packet Tracer', 'Wireshark', 'Nmap'] },
      { label: 'Systems', items: ['Windows 10/11', 'Linux', 'Ubuntu', 'Kali Linux'] },
    ],
    learning: ['Subnetting and VLSM', 'VLANs', 'Inter-VLAN routing', 'STP', 'OSPF', 'NAT', 'ACLs'],
    projects: [projects.wifi],
    labs: [
      { name: 'Small office network', tools: 'Cisco Packet Tracer', note: 'VLANs for each department, inter-VLAN routing and DHCP.' },
      { name: 'Multi-branch routing', tools: 'Cisco Packet Tracer', note: 'OSPF between three routers, with NAT and ACL rules.' },
      { name: 'Packet analysis', tools: 'Wireshark', note: 'Capturing and studying DNS, DHCP and TCP handshake traffic.' },
    ],
    showPaper: true,
  },
  {
    slug: 'cyber-security',
    title: 'Cyber Security',
    plate: 'Security Analyst',
    door: 'var(--door-2)',
    intro:
      'Defensive security, starting with the network. I study how systems are attacked so I can explain the risk and help close the gap.',
    resume: '/resume/Mohd-Azam-Ansari-Cyber-Security.pdf',
    skills: [
      {
        label: 'Security',
        items: ['Network security', 'Authentication and authorization', 'Risk management', 'Security monitoring', 'Ethical hacking basics'],
      },
      { label: 'Tools', items: ['Wireshark', 'Nmap', 'Kali Linux (basic)', 'Cisco Packet Tracer'] },
    ],
    learning: ['SIEM (Splunk)', 'Log analysis', 'OWASP Top 10', 'Burp Suite', 'Incident response', 'Linux hardening'],
    projects: [projects.wifi],
    labs: [
      { name: 'SIEM log monitoring', tools: 'Splunk', note: 'Collecting system logs and spotting repeated failed logins.' },
      { name: 'Web vulnerability testing', tools: 'Burp Suite, DVWA', note: 'Testing SQL injection and XSS in a local practice environment, then documenting fixes.' },
      { name: 'Network scanning', tools: 'Nmap, Wireshark', note: 'Scanning a personal lab network and reporting open ports and services.' },
    ],
    showPaper: true,
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    plate: 'Web Developer',
    door: 'var(--door-3)',
    intro:
      'Responsive interfaces built with HTML, CSS, JavaScript and React, planned in Figma and shipped with Git. This is where I have worked with a team.',
    resume: '/resume/Mohd-Azam-Ansari-Web-Developer.pdf',
    skills: [
      { label: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive design', 'UI development'] },
      { label: 'Tools', items: ['Figma', 'Git', 'GitHub', 'VS Code'] },
    ],
    learning: ['Tailwind CSS', 'TypeScript', 'Next.js', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
    projects: [projects.clickkdesi, projects.taskflow, projects.catalogue, projects.search],
    labs: [
      { name: 'Full-stack task manager', tools: 'React, Node.js, MongoDB', note: 'Adding user login, a REST API and database storage.' },
    ],
  },
  {
    slug: 'software-development',
    title: 'Software Development',
    plate: 'Software Developer',
    door: 'var(--door-4)',
    intro:
      'Applications with real data behind them, from database tables to the screen. Supported by coursework in DBMS, operating systems and software engineering.',
    resume: '/resume/Mohd-Azam-Ansari-Software-Developer.pdf',
    skills: [
      { label: 'Languages', items: ['JavaScript', 'Python (basic)', 'Java (basic)', 'SQL (basic)'] },
      { label: 'Core subjects', items: ['DBMS', 'Operating systems', 'Computer networks', 'Software engineering'] },
      { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma'] },
    ],
    learning: ['Data structures and algorithms', 'Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'TypeScript'],
    projects: [projects.medicore, projects.taskflow],
    labs: [
      { name: 'Full-stack task manager', tools: 'React, Node.js, MongoDB', note: 'Adding user login, a REST API and database storage.' },
      { name: 'E-commerce backend', tools: 'Express.js, MongoDB', note: 'Product, cart and order APIs.' },
    ],
  },
  {
    slug: 'ai-ml',
    title: 'AI & Machine Learning',
    plate: 'AI/ML Learner',
    door: 'var(--door-5)',
    intro:
      'My newest field. I have the coursework and certificates, and my first machine learning projects are now in progress.',
    resume: '/resume/Mohd-Azam-Ansari-AI-ML.pdf',
    skills: [
      { label: 'MCA coursework', items: ['Artificial intelligence', 'Machine learning with Python', 'Neural networks', 'Data science'] },
      { label: 'Programming', items: ['Python (basic)', 'SQL (basic)'] },
    ],
    learning: ['NumPy', 'pandas', 'Matplotlib', 'scikit-learn', 'Model evaluation', 'NLP basics', 'Jupyter Notebook'],
    projects: [],
    labs: [
      { name: 'Spam message classifier', tools: 'Python, scikit-learn', note: 'Cleaning text data, training a classifier and measuring precision and recall.' },
      { name: 'House price prediction', tools: 'pandas, scikit-learn', note: 'Exploring a public dataset and comparing regression models.' },
      { name: 'Student performance analysis', tools: 'pandas, Matplotlib', note: 'Analysing marks data and presenting the findings with charts.' },
    ],
  },
]

export const paper = {
  title: 'WPA2 vs WPA3: A Comparative Study on Wi-Fi Security Evolution',
  authors: 'Mohd Azam Ansari, Hamza Jamal and Shweta Dwivedi',
  status: 'College research paper, Integral University. Not published in a journal.',
  summary:
    'A literature-based comparison of how WPA2 and WPA3 handle authentication, encryption and management-frame protection. It covers KRACK, Dragonblood and FragAttacks, and proposes a repeatable lab method for testing both.',
  link: 'https://github.com/Azam07x/Wifi-Security-Analyzer/tree/main/research',
}

const credential = (id: string) => `https://www.coursera.org/account/accomplishments/professional-cert/${id}`

export const certificates = [
  { name: 'IT Support', issuer: 'Google', link: credential('XDW8HXOZL797') },
  { name: 'Cybersecurity', issuer: 'Google', link: credential('6HVRC7SLHM62') },
  { name: 'Ethical Hacking with Open Source Tools', issuer: 'IBM', link: credential('R99XPXNSN5A5') },
  { name: 'AI & ML Engineering', issuer: 'Microsoft', link: credential('SPGVJ16N3V8H') },
  { name: 'Google AI', issuer: 'Google', link: credential('65T5E79X7R2Z') },
]

export const story = [
  {
    year: '2027',
    period: 'Next',
    title: 'Network Engineer',
    place: 'The role I am working towards',
    points: [
      'Finishing my MCA and looking for a network, NOC, IT support or junior security role.',
      'Ready to relocate anywhere in India, or work remotely.',
    ],
  },
  {
    year: '2026',
    period: '31 Oct to 29 Nov 2026',
    title: 'Web Development Intern',
    place: 'Avenroo Technologies',
    points: [
      'Worked on the Figma design and frontend of the Clickkdesi e-commerce website.',
      'Built homepage components including hero sections, product sections and banners.',
      'Collaborated with teammates using Git and GitHub.',
    ],
    link: {
      label: 'Verify internship certificate',
      href: 'https://avenroo.in/verify-certificate/AVT-INT-2026-FB4AB521484678B4F68B8EF5',
    },
  },
  {
    year: '2025',
    period: '2025 to 2027',
    title: 'Master of Computer Applications',
    place: 'Integral University, Lucknow',
    points: [
      'CGPA 8.33 after three semesters.',
      'Studying computer networks, cyber security, machine learning and advanced databases.',
    ],
  },
  {
    year: '2022',
    period: '2022 to 2025',
    title: 'Bachelor of Computer Applications',
    place: 'Chhatrapati Shahu Ji Maharaj University, Kanpur',
    points: [
      'First Division, CGPA 7.64.',
      'Where it started: Java, databases, operating systems and my first networks course.',
    ],
  },
]
