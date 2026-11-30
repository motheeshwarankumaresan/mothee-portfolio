export type ArsenalCategory =
  | 'ALL'
  | 'WEB'
  | 'INFRASTRUCTURE'
  | 'MOBILE'
  | 'OS'
  | 'DEVELOPMENT';

export interface ArsenalTab {
  id: ArsenalCategory;
  label: string;
  shortLabel: string;
}

export type ToolIconKey =
  | 'proxy'
  | 'scanner'
  | 'network'
  | 'database'
  | 'terminal'
  | 'shield'
  | 'smartphone'
  | 'code'
  | 'globe'
  | 'search'
  | 'lock'
  | 'layers';

export interface ArsenalTool {
  id: string;
  name: string;
  categories: Exclude<ArsenalCategory, 'ALL'>[];
  primaryCategoryLabel: string;
  description: string;
  contextNote: string;
  icon: ToolIconKey;
  docsUrl?: string;
}

export const ARSENAL_TABS: ArsenalTab[] = [
  { id: 'ALL', label: 'ALL TOOLS', shortLabel: 'ALL' },
  { id: 'WEB', label: 'WEB SECURITY', shortLabel: 'WEB' },
  { id: 'INFRASTRUCTURE', label: 'INFRASTRUCTURE', shortLabel: 'INFRA' },
  { id: 'MOBILE', label: 'MOBILE SECURITY', shortLabel: 'MOBILE' },
  { id: 'OS', label: 'OPERATING SYSTEMS', shortLabel: 'OS' },
  { id: 'DEVELOPMENT', label: 'DEVELOPMENT', shortLabel: 'DEV' },
];

export const ARSENAL_TOOLS: ArsenalTool[] = [
  // Operating Systems
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    categories: ['OS'],
    primaryCategoryLabel: 'Operating Systems',
    description: 'Debian-derived security distribution used as primary lab environment for web, network, and CTF testing.',
    contextNote: 'Explored in security labs & CTFs',
    icon: 'terminal',
    docsUrl: 'https://www.kali.org/docs/',
  },
  {
    id: 'blackarch-linux',
    name: 'BlackArch Linux',
    categories: ['OS'],
    primaryCategoryLabel: 'Operating Systems',
    description: 'Arch-based penetration testing environment explored for specialized security utilities and lightweight workflows.',
    contextNote: 'Explored in testing environments',
    icon: 'terminal',
    docsUrl: 'https://blackarch.org/guide.html',
  },
  {
    id: 'windows',
    name: 'Windows',
    categories: ['OS'],
    primaryCategoryLabel: 'Operating Systems',
    description: 'Desktop and target OS environment analyzed for permissions, services, and foundational system administration.',
    contextNote: 'Lab targets & daily workstation',
    icon: 'layers',
    docsUrl: 'https://learn.microsoft.com/en-us/windows/',
  },

  // Web Application Security (and shared Infra tools)
  {
    id: 'burp-suite',
    name: 'Burp Suite',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'HTTP/HTTPS intercepting proxy used to inspect requests, manipulate parameters, and test authentication flows.',
    contextNote: 'Hands-on web lab & CTF testing',
    icon: 'proxy',
    docsUrl: 'https://portswigger.net/burp/documentation',
  },
  {
    id: 'owasp-zap',
    name: 'OWASP ZAP',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Open-source web application proxy and automated scanner explored for baseline vulnerability discovery.',
    contextNote: 'Used in web assessment exercises',
    icon: 'shield',
    docsUrl: 'https://www.zaproxy.org/docs/',
  },
  {
    id: 'nmap',
    name: 'Nmap',
    categories: ['WEB', 'INFRASTRUCTURE'],
    primaryCategoryLabel: 'Web & Infrastructure',
    description: 'Network mapper used for host discovery, TCP/UDP port scanning, service fingerprinting, and NSE scripting.',
    contextNote: 'Core reconnaissance in TryHackMe & HTB',
    icon: 'network',
    docsUrl: 'https://nmap.org/docs.html',
  },
  {
    id: 'sqlmap',
    name: 'SQLmap',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Automated SQL injection detection and database enumeration tool practiced in controlled lab challenges.',
    contextNote: 'Practiced in OWASP & CTF labs',
    icon: 'database',
    docsUrl: 'https://github.com/sqlmapproject/sqlmap/wiki',
  },
  {
    id: 'wpscan',
    name: 'WPScan',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'WordPress security scanner used to enumerate plugins, themes, and known CMS weaknesses in lab instances.',
    contextNote: 'Explored in CMS enumeration labs',
    icon: 'scanner',
    docsUrl: 'https://wpscan.com/docs/',
  },
  {
    id: 'nikto',
    name: 'Nikto',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Web server scanner checked for outdated server software, dangerous files, and default configurations.',
    contextNote: 'Used during initial web recon',
    icon: 'scanner',
    docsUrl: 'https://github.com/sullo/nikto/wiki',
  },
  {
    id: 'dirb',
    name: 'Dirb',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Dictionary-based web content scanner used to uncover hidden paths and unlinked endpoints.',
    contextNote: 'Used in directory brute-forcing labs',
    icon: 'search',
    docsUrl: 'https://www.kali.org/tools/dirb/',
  },
  {
    id: 'gobuster',
    name: 'Gobuster',
    categories: ['WEB', 'INFRASTRUCTURE'],
    primaryCategoryLabel: 'Web & Infrastructure',
    description: 'Fast Go-based brute-forcing utility for URI directory discovery, DNS subdomains, and virtual hosts.',
    contextNote: 'Frequently used in CTF & box enumeration',
    icon: 'search',
    docsUrl: 'https://github.com/OJ/gobuster',
  },
  {
    id: 'nuclei',
    name: 'Nuclei',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Template-driven vulnerability scanner explored for repeatable checks across HTTP endpoints and misconfigurations.',
    contextNote: 'Explored in bug bounty & recon workflows',
    icon: 'scanner',
    docsUrl: 'https://docs.projectdiscovery.io/tools/nuclei/overview',
  },
  {
    id: 'whatweb',
    name: 'WhatWeb',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Web technology fingerprinter used to identify frameworks, server headers, CMS platforms, and JS libraries.',
    contextNote: 'Used for passive & active recon',
    icon: 'globe',
    docsUrl: 'https://github.com/urbanadventurer/WhatWeb/wiki',
  },
  {
    id: 'shodan',
    name: 'Shodan',
    categories: ['WEB', 'INFRASTRUCTURE'],
    primaryCategoryLabel: 'Web & Infrastructure',
    description: 'Internet-connected asset search engine used for passive reconnaissance of exposed banners and services.',
    contextNote: 'Explored in OSINT & recon exercises',
    icon: 'globe',
    docsUrl: 'https://help.shodan.io/',
  },
  {
    id: 'searchsploit',
    name: 'Searchsploit',
    categories: ['WEB', 'INFRASTRUCTURE'],
    primaryCategoryLabel: 'Web & Infrastructure',
    description: 'Command-line search interface for Exploit-DB used to map discovered service versions to public advisories.',
    contextNote: 'Used alongside service enumeration',
    icon: 'search',
    docsUrl: 'https://www.exploit-db.com/searchsploit',
  },
  {
    id: 'cewl',
    name: 'CeWL',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Custom wordlist generator that spiders target web pages to extract domain-specific terms.',
    contextNote: 'Explored in password & brute-force labs',
    icon: 'terminal',
    docsUrl: 'https://www.kali.org/tools/cewl/',
  },
  {
    id: 'crunch',
    name: 'Crunch',
    categories: ['WEB'],
    primaryCategoryLabel: 'Web Application Security',
    description: 'Pattern-based wordlist generator used to craft structured permutations during controlled lab assessments.',
    contextNote: 'Practiced in authentication lab exercises',
    icon: 'terminal',
    docsUrl: 'https://www.kali.org/tools/crunch/',
  },

  // Infrastructure & Network Security (non-duplicated ones)
  {
    id: 'metasploit',
    name: 'Metasploit Framework',
    categories: ['INFRASTRUCTURE'],
    primaryCategoryLabel: 'Infrastructure & Network',
    description: 'Exploitation and post-exploitation framework studied in controlled lab environments to validate vulnerabilities.',
    contextNote: 'Practiced in TryHackMe & OffSec PG labs',
    icon: 'shield',
    docsUrl: 'https://docs.metasploit.com/',
  },
  {
    id: 'nessus',
    name: 'Nessus',
    categories: ['INFRASTRUCTURE'],
    primaryCategoryLabel: 'Infrastructure & Network',
    description: 'Enterprise vulnerability scanner explored to understand CVE prioritization, host audits, and scan reporting.',
    contextNote: 'Explored for vulnerability management',
    icon: 'scanner',
    docsUrl: 'https://docs.tenable.com/nessus/',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    categories: ['INFRASTRUCTURE'],
    primaryCategoryLabel: 'Infrastructure & Network',
    description: 'Packet analyzer used to inspect PCAP captures, troubleshoot network protocols, and solve CTF forensics tasks.',
    contextNote: 'Used in network analysis & CTF challenges',
    icon: 'network',
    docsUrl: 'https://www.wireshark.org/docs/',
  },
  {
    id: 'proxychains',
    name: 'Proxychains',
    categories: ['INFRASTRUCTURE'],
    primaryCategoryLabel: 'Infrastructure & Network',
    description: 'TCP traffic routing wrapper explored for tunneling CLI tools through SOCKS/HTTP proxies in pivoting labs.',
    contextNote: 'Explored in network pivoting practice',
    icon: 'lock',
    docsUrl: 'https://github.com/haad/proxychains',
  },
  {
    id: 'tor',
    name: 'Tor',
    categories: ['INFRASTRUCTURE'],
    primaryCategoryLabel: 'Infrastructure & Network',
    description: 'Onion routing network studied for privacy-preserving routing concepts and SOCKS proxy chaining.',
    contextNote: 'Studied for operational anonymity concepts',
    icon: 'lock',
    docsUrl: 'https://tb-manual.torproject.org/',
  },
  {
    id: 'netcat',
    name: 'Netcat',
    categories: ['INFRASTRUCTURE'],
    primaryCategoryLabel: 'Infrastructure & Network',
    description: 'TCP/UDP networking utility used for banner grabbing, port checks, file transfers, and lab reverse shells.',
    contextNote: 'Daily driver in CTF & lab exploitation',
    icon: 'terminal',
    docsUrl: 'https://www.kali.org/tools/netcat/',
  },

  // Mobile Application Security
  {
    id: 'mobsf',
    name: 'MobSF',
    categories: ['MOBILE'],
    primaryCategoryLabel: 'Mobile Application Security',
    description: 'Mobile Security Framework used for automated static and dynamic inspection of Android APK packages.',
    contextNote: 'Used for Android security labs',
    icon: 'smartphone',
    docsUrl: 'https://mobsf.github.io/docs/',
  },
  {
    id: 'jadx',
    name: 'JADX',
    categories: ['MOBILE'],
    primaryCategoryLabel: 'Mobile Application Security',
    description: 'Dex-to-Java decompiler used to reverse-engineer APK bytecode and inspect hardcoded secrets or logic flaws.',
    contextNote: 'Used in APK reverse engineering',
    icon: 'smartphone',
    docsUrl: 'https://github.com/skylot/jadx/wiki',
  },
  {
    id: 'android-apk-analysis',
    name: 'Android APK Analysis',
    categories: ['MOBILE'],
    primaryCategoryLabel: 'Mobile Application Security',
    description: 'Inspecting AndroidManifest.xml permissions, exported components, intents, and packaged resource files.',
    contextNote: 'Core mobile pentest practice area',
    icon: 'smartphone',
    docsUrl: 'https://mas.owasp.org/MASTG/',
  },
  {
    id: 'static-app-analysis',
    name: 'Static Application Analysis',
    categories: ['MOBILE'],
    primaryCategoryLabel: 'Mobile Application Security',
    description: 'Reviewing decompiled source code and configuration manifests without executing the target binary.',
    contextNote: 'Practiced with JADX & MobSF',
    icon: 'code',
    docsUrl: 'https://mas.owasp.org/MASTG/techniques/android/MASTG-TECH-0014/',
  },
  {
    id: 'dynamic-app-analysis',
    name: 'Dynamic Application Analysis',
    categories: ['MOBILE'],
    primaryCategoryLabel: 'Mobile Application Security',
    description: 'Observing runtime behavior, local storage, network calls, and API interactions of mobile applications.',
    contextNote: 'Explored in Android testing labs',
    icon: 'smartphone',
    docsUrl: 'https://mas.owasp.org/MASTG/techniques/android/MASTG-TECH-0015/',
  },
  {
    id: 'android-security-testing',
    name: 'Android Security Testing',
    categories: ['MOBILE'],
    primaryCategoryLabel: 'Mobile Application Security',
    description: 'Structured evaluation of Android apps against OWASP MASVS security controls and insecure data handling.',
    contextNote: 'Guided by OWASP MASVS / MASTG',
    icon: 'shield',
    docsUrl: 'https://mas.owasp.org/MASVS/',
  },

  // Additional Security & Development
  {
    id: 'git',
    name: 'Git',
    categories: ['DEVELOPMENT'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Distributed version control used for tracking codebases, auditing commit history, and collaborative workflows.',
    contextNote: 'Used in engineering & security projects',
    icon: 'code',
    docsUrl: 'https://git-scm.com/doc',
  },
  {
    id: 'github',
    name: 'GitHub',
    categories: ['DEVELOPMENT'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Code hosting platform used for collaborative software delivery, project documentation, and security research.',
    contextNote: 'Used across internships & projects',
    icon: 'code',
    docsUrl: 'https://docs.github.com/',
  },
  {
    id: 'reactjs',
    name: 'React.js',
    categories: ['DEVELOPMENT'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Component-driven frontend library used professionally during internship to build responsive web applications.',
    contextNote: 'Production experience at Infoziant',
    icon: 'code',
    docsUrl: 'https://react.dev/learn',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    categories: ['DEVELOPMENT'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Web runtime language used for building frontend interfaces and understanding client-side XSS and DOM security.',
    contextNote: 'Foundation for web dev & XSS research',
    icon: 'code',
    docsUrl: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    categories: ['DEVELOPMENT'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Stateless HTTP service design integrated in web apps and tested for authorization and input validation flaws.',
    contextNote: 'Built & tested in real projects',
    icon: 'globe',
    docsUrl: 'https://owasp.org/API-Security/',
  },
  {
    id: 'python',
    name: 'Python',
    categories: ['DEVELOPMENT'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Scripting language used for automating reconnaissance tasks, parsing outputs, and solving CTF challenges.',
    contextNote: 'Automation & CTF scripting',
    icon: 'terminal',
    docsUrl: 'https://docs.python.org/3/',
  },
  {
    id: 'linux-cli',
    name: 'Linux Command Line',
    categories: ['DEVELOPMENT', 'OS'],
    primaryCategoryLabel: 'Security & Development',
    description: 'Shell fluency with bash pipelines, permissions, networking tools, process inspection, and text processing.',
    contextNote: 'Core daily operational environment',
    icon: 'terminal',
    docsUrl: 'https://www.gnu.org/software/bash/manual/',
  },
];
