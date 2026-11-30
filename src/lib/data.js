// ข้อมูลทั้งหมดของเว็บอยู่ที่ไฟล์นี้ (ย้ายมาจาก https://suphachet.netlify.app/)
// ข้อความที่เป็นสองภาษาเขียนเป็น { en: '...', th: '...' }

export const profile = {
  name: { en: 'Suphachet Kanthanee', th: 'ศุภเชษฐ์ กันทะณีย์' },
  role: { en: 'Senior Front-End Developer', th: 'Senior Front-End Developer' },
  tagline: {
    en: 'I build maintainable interfaces for the web and mobile.',
    th: 'สร้าง Interface สำหรับเว็บและมือถือที่ใช้งานดีและดูแลต่อได้'
  },
  location: { en: 'Chiang Mai, Thailand', th: 'เชียงใหม่ ประเทศไทย' },
  availability: { en: 'Available for freelance', th: 'พร้อมรับงาน Freelance' },
  photo: '/user-photo.jpg',
  cv: '/Resume-EN.pdf',
  phone: { display: '063 313 0426', href: 'tel:0633130426' },
  links: [
    { label: 'GitHub', href: 'https://github.com/qwertynaruk' },
    { label: 'LinkedIn', href: 'https://shorturl.at/maAJ7' }
  ]
};

export const about = {
  eyebrow: { en: 'Frontend engineering · Web & Mobile', th: 'Frontend Engineering · Web & Mobile' },
  headline: {
    en: 'I turn product ideas into clear, responsive interfaces.',
    th: 'เปลี่ยนไอเดียของผลิตภัณฑ์ให้เป็น Interface ที่ชัดเจนและตอบสนองทุกหน้าจอ'
  },
  en: [
    'Senior front-end developer in Chiang Mai with documented experience across React, React Native and full-stack web delivery. My background spans customer requirements, database design, responsive implementation and leading front-end work.',
    'I care about interfaces that remain understandable after launch: sensible component boundaries, predictable behavior across devices and code that the next developer can continue with confidence.'
  ],
  th: [
    'Senior Front-End Developer อยู่เชียงใหม่ มีประสบการณ์พัฒนาผลิตภัณฑ์ด้วย React, React Native และงานเว็บแบบ Full Stack ตั้งแต่เก็บ Requirement ออกแบบฐานข้อมูล ทำ Responsive ไปจนถึงดูแลทีม Front-End',
    'ให้ความสำคัญกับ Interface ที่ดูแลต่อได้หลังเปิดใช้งานจริง ทั้งโครงสร้าง Component พฤติกรรมที่สม่ำเสมอในทุกอุปกรณ์ และโค้ดที่นักพัฒนาคนถัดไปทำงานต่อได้อย่างมั่นใจ'
  ]
};

export const stats = [
  { value: { en: '5 years', th: '5 ปี' }, label: { en: 'Documented experience', th: 'ประสบการณ์ที่บันทึกไว้' } },
  { value: { en: '12 products', th: '12 ผลงาน' }, label: { en: 'Selected work', th: 'ผลงานที่คัดเลือก' } },
  { value: { en: 'Web + Mobile', th: 'Web + Mobile' }, label: { en: 'Delivery', th: 'รูปแบบผลิตภัณฑ์' } }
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
    featured: true,
    type: { en: 'Blockchain explorer · Web application', th: 'Blockchain Explorer · Web Application' },
    summary: {
      en: 'A React interface for exploring activity on the Stellar network.',
      th: 'Web Interface สำหรับค้นหาและตรวจสอบข้อมูลบนเครือข่าย Stellar'
    },
    stack: 'React, SCSS, Stellar API',
    thumb: thumb('explorer.png'),
    links: [{ label: 'Visit', href: 'https://explorer.omplatform.com/' }]
  },
  {
    name: 'Payap Wallet',
    featured: true,
    type: { en: 'Digital wallet · Mobile application', th: 'Digital Wallet · Mobile Application' },
    summary: {
      en: 'A cross-platform digital wallet delivered for both iOS and Android.',
      th: 'Digital Wallet แบบ Cross-platform สำหรับทั้ง iOS และ Android'
    },
    stack: 'React Native',
    thumb: thumb('payap.png'),
    links: [
      { label: 'iOS', href: 'https://apps.apple.com/th/app/payap-wallet/id1527964135' },
      { label: 'Android', href: 'https://apkpure.com/payap-wallet/com.omplatform.payapwallet' }
    ]
  },
  {
    name: 'We Love CNX',
    featured: true,
    type: { en: 'City privilege · Mobile application', th: 'City Privilege · Mobile Application' },
    summary: {
      en: 'A Chiang Mai privilege application delivered across iOS and Android.',
      th: 'แอปพลิเคชันสิทธิประโยชน์สำหรับเชียงใหม่บน iOS และ Android'
    },
    stack: 'React Native',
    thumb: thumb('welovecnx.png'),
    links: [
      { label: 'iOS', href: 'https://apps.apple.com/th/app/we-love-chiang-mai/id1500455088' },
      { label: 'Android', href: 'https://apkpure.com/we-love-chiang-mai/com.weloveprivilege' }
    ]
  },
  {
    name: 'Ocare',
    featured: true,
    type: { en: 'Health commerce · Web platform', th: 'Health Commerce · Web Platform' },
    summary: {
      en: 'An online health storefront with payments and operational data visualization.',
      th: 'ระบบร้านค้าออนไลน์ด้านสุขภาพ พร้อมระบบชำระเงินและการแสดงผลข้อมูล'
    },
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

// เพิ่มข้อมูลจริงแล้ว section Certificates จะปรากฏในเมนูและหน้าเว็บอัตโนมัติ
// รูปแบบ: { year: '2025', title: { en: '...', th: '...' }, issuer: '...', url: 'https://...' }
export const certificates = [];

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
  interests: { en: 'Beyond code', th: 'นอกเวลางาน' },
  featured: { en: 'Featured work', th: 'ผลงานเด่น' },
  archive: { en: 'More selected work', th: 'ผลงานอื่นที่คัดเลือก' },
  projectRole: { en: 'Contribution', th: 'สิ่งที่ทำ' },
  contactLead: {
    en: 'Have a product problem worth solving? Let’s talk about the interface, the system behind it and the people who will maintain it.',
    th: 'มีโจทย์ผลิตภัณฑ์ที่อยากแก้ มาคุยกันได้ทั้งเรื่อง Interface ระบบเบื้องหลัง และทีมที่จะดูแลมันต่อ'
  },
  call: { en: 'Call', th: 'โทร' },
  downloadCv: { en: 'Download résumé', th: 'ดาวน์โหลด Resume' },
  view: { en: 'Open project', th: 'เปิดดูผลงาน' }
};
