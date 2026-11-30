export type IntelCategory =
  | 'All'
  | 'Web Application Security'
  | 'Infrastructure Penetration Testing'
  | 'Mobile Application Security'
  | 'CTF Writeups'
  | 'Vulnerability Research'
  | 'Linux Security'
  | 'Bug Bounty Research';

export interface IntelArticle {
  id: string;
  title: string;
  category: Exclude<IntelCategory, 'All'>;
  publishedAt: string;
  isPlaceholder: boolean;
  summary: string;
  technologies: string[];
  sections: {
    heading: string;
    body: string;
    codeSnippet?: string;
  }[];
}

export const INTEL_CATEGORIES: IntelCategory[] = [
  'All',
  'Web Application Security',
  'Infrastructure Penetration Testing',
  'Mobile Application Security',
  'CTF Writeups',
  'Vulnerability Research',
  'Linux Security',
  'Bug Bounty Research',
];

/**
 * CMS-friendly Intel archive.
 * Add new write-ups or project reports directly to this array without changing UI code.
 * Existing entries below are explicitly marked as placeholder templates until published write-ups are added.
 */
export const INTEL_ARTICLES: IntelArticle[] = [
  {
    id: 'placeholder-web-owasp-auth',
    title: 'Authentication & Session Logic Assessment Notes [Placeholder Template]',
    category: 'Web Application Security',
    publishedAt: 'Template · Ready for Publication',
    isPlaceholder: true,
    summary:
      'Placeholder write-up slot structured for documenting web authentication testing methodology, Burp Suite request tampering, and session token analysis.',
    technologies: ['Burp Suite', 'OWASP ZAP', 'REST APIs', 'HTTP'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'This entry is a structured CMS placeholder in src/data/intel.ts. Replace this object with real published web security observations, sanitized lab notes, or project documentation.',
      },
      {
        heading: 'Planned Methodology Outline',
        body: 'Document target scope, endpoint enumeration, session cookie flags, JWT or token validation checks, and concrete remediation recommendations.',
        codeSnippet: '# Example structure for future write-up\ncurl -i -s -X POST https://lab.example.local/api/login -d "user=test"',
      },
    ],
  },
  {
    id: 'placeholder-ctf-bronco-notes',
    title: 'BroncoCTF 2026 — Challenge Notes & Takeaways [Placeholder Template]',
    category: 'CTF Writeups',
    publishedAt: 'Template · Post-Event Archive',
    isPlaceholder: true,
    summary:
      'Placeholder field report reserved for Team Tuxors BroncoCTF 2026 challenge breakdowns (26/45 challenges solved, Rank #208).',
    technologies: ['Wireshark', 'Python', 'Linux CLI', 'Burp Suite'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'Reserved write-up slot for documenting individual challenge solutions from BroncoCTF 2026 once formatted for public release.',
      },
      {
        heading: 'Verified Event Context',
        body: 'Team Tuxors completed 26 out of 45 challenges, scoring 839 out of 3,777 points and placing #208 in Santa Clara University’s 7th annual CTF.',
      },
    ],
  },
  {
    id: 'placeholder-mobile-apk-static',
    title: 'Android APK Static Analysis Workflow with MobSF & JADX [Placeholder Template]',
    category: 'Mobile Application Security',
    publishedAt: 'Template · Ready for Publication',
    isPlaceholder: true,
    summary:
      'Placeholder technical report slot for walking through manifest permissions, exported activities, and decompiled Java/Kotlin code inspection.',
    technologies: ['MobSF', 'JADX', 'Android APK Analysis', 'OWASP MASVS'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'This placeholder demonstrates how mobile security research articles render inside the MOTHEE Field Reports reader. Add real lab write-ups in src/data/intel.ts.',
      },
      {
        heading: 'Planned Analysis Steps',
        body: 'Cover APK unpacking, AndroidManifest.xml review, string/endpoint extraction via JADX, and dynamic traffic verification in controlled lab emulators.',
      },
    ],
  },
  {
    id: 'placeholder-infra-enum-lab',
    title: 'Structured Network & Service Enumeration Checklist [Placeholder Template]',
    category: 'Infrastructure Penetration Testing',
    publishedAt: 'Template · Ready for Publication',
    isPlaceholder: true,
    summary:
      'Placeholder field note designed for documenting port discovery, banner analysis, and controlled exploitation steps from lab environments.',
    technologies: ['Nmap', 'Netcat', 'Searchsploit', 'Wireshark'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'Replace this entry in src/data/intel.ts with verified non-spoiler lab write-ups or retired machine methodologies.',
      },
      {
        heading: 'Baseline Enumeration Flow',
        body: 'Two-pass Nmap port scan (fast full-port discovery followed by targeted version/script enumeration) paired with Searchsploit cross-referencing.',
        codeSnippet: 'nmap -p- --min-rate 2000 -T4 <target-ip>\nnmap -sC -sV -p <ports> <target-ip>',
      },
    ],
  },
  {
    id: 'placeholder-linux-hardening',
    title: 'Linux Privilege Escalation Enumeration Basics [Placeholder Template]',
    category: 'Linux Security',
    publishedAt: 'Template · Ready for Publication',
    isPlaceholder: true,
    summary:
      'Placeholder reference slot for documenting SUID binaries, sudo misconfigurations, cron jobs, and file permission checks in Linux labs.',
    technologies: ['Kali Linux', 'Linux Command Line', 'Bash'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'CMS-ready template entry. Update src/data/intel.ts with personal Linux security study notes and lab walkthroughs.',
      },
    ],
  },
  {
    id: 'placeholder-bug-bounty-methodology',
    title: '36-Hour Bug Bounty Reconnaissance & Triage Workflow [Placeholder Template]',
    category: 'Bug Bounty Research',
    publishedAt: 'Template · Ready for Publication',
    isPlaceholder: true,
    summary:
      'Placeholder report slot modeled around time-constrained vulnerability identification workflows practiced during CDAC 2026.',
    technologies: ['Nuclei', 'Gobuster', 'WhatWeb', 'Burp Suite'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'Replace this template in src/data/intel.ts when publishing sanitized vulnerability research or methodology notes.',
      },
    ],
  },
  {
    id: 'placeholder-vuln-research',
    title: 'Design-Level Security Flaw Review Notes [Placeholder Template]',
    category: 'Vulnerability Research',
    publishedAt: 'Template · Ready for Publication',
    isPlaceholder: true,
    summary:
      'Placeholder slot for architecture-level misconfiguration analysis and defensive remediation patterns.',
    technologies: ['REST APIs', 'Architecture Review', 'Threat Modeling'],
    sections: [
      {
        heading: 'Placeholder Notice',
        body: 'Add real vulnerability research write-ups directly into src/data/intel.ts.',
      },
    ],
  },
];
