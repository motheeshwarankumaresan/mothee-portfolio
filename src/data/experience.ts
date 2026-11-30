export interface JourneyEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  category: 'Experience' | 'Education' | 'Professional Development';
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface PlatformCardData {
  id: string;
  name: string;
  handle: string;
  stats: string[];
  url: string;
  buttonLabel: string;
}

export interface FieldOperation {
  id: string;
  title: string;
  context: string;
  details: string[];
}

export interface CertificationTarget {
  code: string;
  name: string;
  focus: string;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  topics: string[];
  stage: 'active' | 'next' | 'goal';
}

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    id: 'esperiya',
    organization: 'ESPERIYA STUDIO',
    role: 'Software Project Design',
    period: 'September 2025 – January 2026',
    category: 'Experience',
    highlights: [
      'Evaluated product architectures within a US-based team.',
      'Identified design-level security flaws and misconfigurations.',
    ],
  },
  {
    id: 'infoziant',
    organization: 'INFOZIANT',
    role: 'Web Development Intern',
    period: 'January 2025 – June 2025',
    category: 'Experience',
    highlights: [
      'Developed responsive React.js applications.',
      'Integrated RESTful APIs.',
      'Used AI-assisted development workflows.',
    ],
  },
  {
    id: 'education',
    organization: 'Sri Shanmugha College of Engineering and Technology',
    role: 'Bachelor of Engineering — Computer Science and Engineering (Cybersecurity)',
    period: '2024 – Present',
    category: 'Education',
    highlights: [
      'Focused on computer science fundamentals, networking, and offensive cybersecurity.',
      'Location: Tamil Nadu, India.',
    ],
  },
  {
    id: 'mentorship',
    organization: 'Personal Mentorship — Dr. V. Iraiyanbu (Ex-IAS Officer)',
    role: 'One-Year Professional Development',
    period: '1 Year Program',
    category: 'Professional Development',
    highlights: [
      'One-year personal mentorship under Dr. V. Iraiyanbu (Ex-IAS Officer), focusing on professional ethics, strategic thinking, discipline, and decision-making.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'web-pentest',
    title: 'Web Application Penetration Testing',
    subtitle: 'Developing capability through labs & OWASP methodology',
    items: [
      'Reconnaissance',
      'Directory Enumeration',
      'Vulnerability Assessment',
      'SQL Injection Testing',
      'Cross-Site Scripting',
      'Authentication Testing',
      'API Security Testing',
      'OWASP Top 10',
    ],
  },
  {
    id: 'infra-pentest',
    title: 'Infrastructure Penetration Testing',
    subtitle: 'Practicing host discovery, service enumeration & controlled labs',
    items: [
      'Network Reconnaissance',
      'Port Scanning',
      'Service Enumeration',
      'Vulnerability Identification',
      'Infrastructure Security Assessment',
      'Controlled Exploitation Labs',
    ],
  },
  {
    id: 'mobile-sec',
    title: 'Mobile Application Security',
    subtitle: 'Exploring Android APK internals & static/dynamic review',
    items: [
      'Android APK Analysis',
      'Static Analysis',
      'Dynamic Analysis',
      'MobSF',
      'JADX',
      'Mobile Application Vulnerability Research',
    ],
  },
  {
    id: 'offensive-sec',
    title: 'Offensive Security',
    subtitle: 'Building structured methodology & technical documentation',
    items: [
      'CTF Challenge Solving',
      'Exploit Research',
      'Linux Security',
      'Vulnerability Analysis',
      'Technical Reporting',
    ],
  },
];

export const PLATFORM_PROFILES: PlatformCardData[] = [
  {
    id: 'tryhackme',
    name: 'TRYHACKME',
    handle: 'motheeshwaranmottukumaresan',
    stats: [
      '14 rooms completed',
      '4 badges earned',
      'Ranked in the top 30% of users',
    ],
    url: 'https://tryhackme.com/p/motheeshwaranmottukumaresan?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=cc6b813527ef&utm_source=copy&share_date=2026-11-30&sharerId=688868605584e3e77bc68c74',
    buttonLabel: 'VIEW TRYHACKME PROFILE',
  },
  {
    id: 'hackthebox',
    name: 'HACK THE BOX',
    handle: 'HTB Profile',
    stats: [
      'Level 10',
      'Beginner Track',
      'Grade 2/3',
    ],
    url: 'https://profile.hackthebox.com/profile/019c8eb3-0e53-70a4-a18f-5cd4f659ce72?utm_medium=copy_url',
    buttonLabel: 'VIEW HTB PROFILE',
  },
  {
    id: 'offsec',
    name: 'OFFSEC PG PLAY',
    handle: 'Public Profile',
    stats: [
      'Level 3',
      'Practicing machine exploitation',
      'Developing network penetration testing capabilities',
    ],
    url: 'https://portal.offsec.com/public-profile/32ffd03f-59d2-4889-9a03-09022722afbe',
    buttonLabel: 'VIEW OFFSEC PROFILE',
  },
];

export const FIELD_OPERATIONS: FieldOperation[] = [
  {
    id: 'broncoctf-2026',
    title: 'BRONCOCTF 2026',
    context: "Santa Clara University's 7th annual CTF",
    details: [
      'Completed 26/45 challenges.',
      'Scored 839/3,777 points.',
      'Ranked #208.',
      'Team: Tuxors.',
    ],
  },
  {
    id: 'crest-ctf-2026',
    title: 'CREST CTF 2026',
    context: 'Pimpri Chinchwad University',
    details: [
      'Participated in an 8-hour CTF competition.',
      'Hosted by CREST Cyber Club.',
      'Sponsored by Hack The Box, OffSec, and CyberWarFare Labs.',
    ],
  },
  {
    id: 'cdac-2026',
    title: 'CDAC 2026 BUG BOUNTY',
    context: '36-Hour Bug Bounty Event',
    details: [
      'Participated in a 36-hour bug bounty event.',
      'Focused on vulnerability identification and reporting under time constraints.',
    ],
  },
];

export const CERTIFICATION_TARGETS: CertificationTarget[] = [
  { code: 'CEH', name: 'Certified Ethical Hacker', focus: 'Ethical hacking foundations & methodologies' },
  { code: 'OSCP', name: 'OffSec Certified Professional', focus: 'Hands-on penetration testing & exploitation' },
  { code: 'CompTIA PenTest+', name: 'CompTIA PenTest+', focus: 'Vulnerability assessment & engagement reporting' },
  { code: 'eJPT', name: 'Junior Penetration Tester', focus: 'Practical host & network penetration testing' },
  { code: 'eCPPT', name: 'Certified Professional Penetration Tester', focus: 'Advanced network, pivoting & reporting' },
];

export const RED_TEAM_ROADMAP: RoadmapPhase[] = [
  {
    phase: 'Phase 01',
    title: 'FOUNDATION',
    topics: ['Linux', 'Windows', 'Networking', 'Web Fundamentals'],
    stage: 'active',
  },
  {
    phase: 'Phase 02',
    title: 'WEB & INFRASTRUCTURE',
    topics: ['Reconnaissance', 'Enumeration', 'Vulnerability Assessment'],
    stage: 'active',
  },
  {
    phase: 'Phase 03',
    title: 'OFFENSIVE SECURITY',
    topics: ['Web Pentesting', 'Infrastructure Pentesting', 'Mobile Security'],
    stage: 'active',
  },
  {
    phase: 'Phase 04',
    title: 'ADVANCED DEVELOPMENT',
    topics: ['Active Directory', 'Red Team Operations', 'Advanced Exploitation'],
    stage: 'next',
  },
  {
    phase: 'Phase 05',
    title: 'PROFESSIONAL GOAL',
    topics: ['Professional Penetration Tester', 'Red Teamer'],
    stage: 'goal',
  },
];
