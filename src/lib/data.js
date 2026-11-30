// ข้อมูลทั้งหมดของเว็บอยู่ที่ไฟล์นี้ (ย้ายมาจาก https://suphachet.netlify.app/)
// ข้อความที่เป็นสองภาษาเขียนเป็น { en: '...', th: '...' }

export const profile = {
  name: { en: 'Suphachet Kanthanee', th: 'ศุภเชษฐ์ กันทะณีย์' },
  role: { en: 'Front-End Developer', th: 'Front-End Developer' },
  tagline: {
    en: 'React developer and freelance web developer based in Chiang Mai.',
    th: 'React Developer และ Freelance Web Developer อยู่เชียงใหม่'
  },
  location: { en: 'Chiang Mai, Thailand', th: 'เชียงใหม่ ประเทศไทย' },
  photo: '/user-photo.jpg',
  cv: '/Resume-EN.pdf',
  phone: { display: '063 313 0426', href: 'tel:0633130426' },
  links: [
    { label: 'LinkedIn', href: 'https://shorturl.at/maAJ7' },
    { label: 'Instagram', href: 'https://www.instagram.com/kn_suphachet/' }
  ]
};

// เว็บเก่าเว้นช่องนี้ไว้เป็น "..." จึงเขียนสรุปจากข้อมูลในเว็บเก่า แก้ได้ตามต้องการ
export const about = {
  en: [
    'Front-end developer in Chiang Mai with more than four years of experience building websites and mobile apps. I started on the back end with PHP and MySQL, then moved to React, Next.js and React Native.',
    'Most recently I led front-end work on web and mobile products, and I am now available for freelance projects.'
  ],
  th: [
    'Front-End Developer อยู่เชียงใหม่ ประสบการณ์มากกว่า 4 ปีในการพัฒนาเว็บไซต์และแอปพลิเคชันมือถือ เริ่มจากงานหลังบ้านด้วย PHP และ MySQL ก่อนย้ายมาทำ React, Next.js และ React Native',
    'งานล่าสุดดูแลทีม Front-End ของผลิตภัณฑ์ทั้งเว็บและมือถือ ตอนนี้รับงาน Freelance'
  ]
};

export const stats = [
  { value: { en: '4+ years', th: 'มากกว่า 4 ปี' }, label: { en: 'Experience', th: 'ประสบการณ์' } },
  { value: { en: '10+ projects', th: 'มากกว่า 10 เว็บไซต์' }, label: { en: 'Completed', th: 'ผลงาน' } },
  { value: { en: 'Freelance', th: 'Freelance' }, label: { en: 'Available', th: 'พร้อมรับงาน' } }
];

export const interests = [
  { en: 'Crypto Currency', th: 'Crypto Currency' },
  { en: 'Decentralized Finance', th: 'Decentralized Finance' },
  { en: 'Games', th: 'เล่นเกม' },
  { en: 'Movies', th: 'ดูหนัง' }
];

export const experience = [
  {
    period: { en: 'Jul 2019 — May 2021', th: 'ก.ค. 2019 — พ.ค. 2021' },
    title: 'Senior Front-End Developer',
    company: 'Siam D App',
    points: {
      en: [
        'Built front-end websites with React JS',
        'Built Android and iOS apps with React Native',
        'Supervised and coordinated the front-end developers on each project',
        'Built responsive websites for different devices and browsers',
        'Mentored and assigned work to interns'
      ],
      th: [
        'พัฒนาเว็บไซต์ Front-End ด้วย React JS',
        'พัฒนาแอปพลิเคชัน Android และ iOS ด้วย React Native',
        'ดูแลและควบคุมการทำงานของ Front-End ในแต่ละโปรเจกต์ที่ได้รับมอบหมาย',
        'พัฒนาเว็บไซต์ Responsive รองรับหลายอุปกรณ์และเบราว์เซอร์',
        'ดูแลและมอบหมายงานให้นักศึกษาฝึกงาน'
      ]
    },
    tags: ['React', 'React Native']
  },
  {
    period: { en: 'Sep 2017 — Jun 2019', th: 'ก.ย. 2017 — มิ.ย. 2019' },
    title: 'Web Developer',
    company: 'Ocare Health Hub',
    points: {
      en: [
        'Built front-end with PHP CodeIgniter 3',
        'Built front-end with C# ASP.NET Razor',
        'Built front-end with Angular 6',
        'Built responsive websites for different devices and browsers',
        'Designed and created MySQL and SQL Server databases',
        'Mentored and assigned work to interns'
      ],
      th: [
        'พัฒนาเว็บไซต์ Front-End ด้วย PHP CodeIgniter 3',
        'พัฒนาเว็บไซต์ Front-End ด้วย C# ASP.NET Razor',
        'พัฒนาเว็บไซต์ Front-End ด้วย Angular 6',
        'พัฒนาเว็บไซต์ Responsive รองรับหลายอุปกรณ์และเบราว์เซอร์',
        'ออกแบบและสร้างฐานข้อมูลด้วย MySQL และ SQL Server',
        'ดูแลและมอบหมายงานให้นักศึกษาฝึกงาน'
      ]
    },
    tags: ['CodeIgniter', 'ASP.NET', 'Angular', 'MySQL']
  },
  {
    period: { en: 'Jun 2016 — Jul 2017', th: 'มิ.ย. 2016 — ก.ค. 2017' },
    title: 'PHP Developer',
    company: 'Zaxis IT Solution',
    points: {
      en: [
        'Built front-end websites with PHP',
        'Built back-end with PHP and PHPMaker',
        'Built responsive websites for different devices and browsers',
        'Designed and created MySQL databases',
        'Met customers on site and gathered requirements'
      ],
      th: [
        'พัฒนาเว็บไซต์ Front-End ด้วย PHP',
        'พัฒนาเว็บไซต์ Back-End ด้วย PHP และ PHPMaker',
        'พัฒนาเว็บไซต์ Responsive รองรับหลายอุปกรณ์และเบราว์เซอร์',
        'ออกแบบและสร้างฐานข้อมูลด้วย MySQL',
        'พูดคุยงานและรับ Requirement จากลูกค้าตามสถานที่ต่างๆ'
      ]
    },
    tags: ['PHP', 'PHPMaker', 'MySQL']
  }
];

const thumb = (f) => `/portfolio/${f}`;

export const projects = [
  {
    name: 'Omplatform Explorer',
    type: { en: 'Web application', th: 'Web Application' },
    stack: 'React, SCSS, Stellar API',
    thumb: thumb('explorer.png'),
    links: [{ label: 'Visit', href: 'https://explorer.omplatform.com/' }]
  },
  {
    name: 'Payap Wallet',
    type: { en: 'Mobile application', th: 'Mobile Application' },
    stack: 'React Native',
    thumb: thumb('payap.png'),
    links: [
      { label: 'iOS', href: 'https://apps.apple.com/th/app/payap-wallet/id1527964135' },
      { label: 'Android', href: 'https://apkpure.com/payap-wallet/com.omplatform.payapwallet' }
    ]
  },
  {
    name: 'We Love CNX',
    type: { en: 'Mobile application', th: 'Mobile Application' },
    stack: 'React Native',
    thumb: thumb('welovecnx.png'),
    links: [
      { label: 'iOS', href: 'https://apps.apple.com/th/app/we-love-chiang-mai/id1500455088' },
      { label: 'Android', href: 'https://apkpure.com/we-love-chiang-mai/com.weloveprivilege' }
    ]
  },
  {
    name: 'Ocare',
    type: { en: 'Online shop', th: 'Shopping Website' },
    stack: 'CodeIgniter, jQuery, MySQL, Omise, Highcharts',
    thumb: thumb('ocare-min.png'),
    links: [{ label: 'Visit', href: 'https://www.ocare.co.th/' }]
  },
  {
    name: 'Mitr Phol',
    type: { en: 'Multipage website', th: 'Multipage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('mitrphol-min.png'),
    links: [{ label: 'Visit', href: 'https://www.mitrphol.com/home.php' }]
  },
  {
    name: 'Stardome Golf Club',
    type: { en: 'Multipage website', th: 'Multipage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('stardome-thumb.jpg'),
    links: [{ label: 'Visit', href: 'http://www.stardomegolfclub.com/' }]
  },
  {
    name: 'Alpine Golf Resort',
    type: { en: 'Multipage website', th: 'Multipage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('apgolf-min.png'),
    links: [{ label: 'Visit', href: 'http://www.alpinegolfresort.com/' }]
  },
  {
    name: 'CM Furniture',
    type: { en: 'Multipage website', th: 'Multipage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('cmfur-min.png'),
    links: [{ label: 'Visit', href: 'http://www.cmfurnituremall.com/' }]
  },
  {
    name: 'Everexceed',
    type: { en: 'Multipage website', th: 'Multipage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('ever-min.png'),
    links: [{ label: 'Visit', href: 'http://everexceed.co.th/home.php' }]
  },
  {
    name: 'Jabelmann',
    type: { en: 'Multipage website', th: 'Multipage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('jabel-min.png'),
    links: [{ label: 'Visit', href: 'http://www.jabelmannhalle.de/' }]
  },
  {
    name: 'INTCO Travel',
    type: { en: 'Single-page website', th: 'Singlepage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('intco-min.png'),
    links: [{ label: 'Visit', href: 'http://www.intcotravel.com/' }]
  },
  {
    name: '9w Boutique',
    type: { en: 'Single-page website', th: 'Singlepage Website' },
    stack: 'PHP, jQuery, MySQL, PHPMaker',
    thumb: thumb('9w-min.png'),
    links: [{ label: 'Visit', href: 'http://9w.zaxishost.com/' }]
  }
];

export const skills = [
  {
    group: 'Frontend',
    items: ['React', 'Preact', 'Next.js', 'JavaScript', 'HTML', 'CSS / SCSS', 'jQuery', 'Angular']
  },
  { group: 'Mobile', items: ['React Native'] },
  { group: 'Backend & Data', items: ['PHP', 'CodeIgniter 3', 'MySQL'] },
  {
    group: 'Tools',
    items: [
      'Visual Studio Code',
      'Sublime Text',
      'Navicat',
      'Sourcetree',
      'GitLab',
      'Postman',
      'PHPMaker',
      'Figma',
      'Trello'
    ]
  }
];

export const education = [
  {
    period: '2012 — 2014',
    title: { en: 'Bachelor of Science, Computer Science', th: 'วท.บ. วิทยาการคอมพิวเตอร์' },
    place: { en: 'University of Phayao, Phayao', th: 'มหาวิทยาลัยพะเยา' }
  },
  {
    period: '2006 — 2012',
    title: {
      en: 'High School, Science and Mathematics',
      th: 'มัธยมศึกษา หลักสูตรวิทยาศาสตร์และคณิตศาสตร์'
    },
    place: { en: 'Chaiprakarn School, Chiang Mai', th: 'โรงเรียนไชยปราการ จังหวัดเชียงใหม่' }
  }
];

// เว็บเก่าไม่มีข้อมูลใบรับรอง สองรายการนี้เป็นตัวอย่าง ให้แก้เป็นของจริงหรือลบทิ้ง
// url ไม่ใส่ก็ได้ (ถ้าใส่ จะกดไปดูใบรับรองได้)
export const certificates = [
  {
    year: '20XX',
    title: { en: 'Certificate name (edit in data.js)', th: 'ชื่อใบรับรอง (แก้ที่ data.js)' },
    issuer: 'Issuer',
    url: ''
  },
  {
    year: '20XX',
    title: { en: 'Another certificate (edit in data.js)', th: 'ใบรับรองอื่น (แก้ที่ data.js)' },
    issuer: 'Issuer',
    url: ''
  }
];

export const ui = {
  skip: { en: 'Skip to content', th: 'ข้ามไปเนื้อหา' },
  nav: {
    about: { en: 'About', th: 'เกี่ยวกับ' },
    experience: { en: 'Experience', th: 'ประสบการณ์' },
    projects: { en: 'Projects', th: 'ผลงาน' },
    skills: { en: 'Skills', th: 'ทักษะ' },
    education: { en: 'Education', th: 'การศึกษา' },
    certificates: { en: 'Certificates', th: 'ใบรับรอง' },
    contact: { en: 'Contact', th: 'ติดต่อ' }
  },
  interests: { en: 'Interests', th: 'งานอดิเรก' },
  contactLead: {
    en: 'Available for freelance projects. Call or message me.',
    th: 'รับงาน Freelance โทรหรือส่งข้อความมาได้เลย'
  },
  downloadCv: { en: 'Download CV', th: 'ดาวน์โหลด CV' },
  noCerts: { en: 'No certificates yet.', th: 'ยังไม่มีใบรับรอง' },
  view: { en: 'View', th: 'ดู' }
};
