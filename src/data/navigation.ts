export interface NavSection {
  id: string;
  label: string;
  command: string;
  description: string;
}

export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'home',
    label: 'HOME',
    command: 'cd ~/home',
    description: 'Identity introduction and live terminal overview',
  },
  {
    id: 'whoami',
    label: 'WHOAMI',
    command: 'whoami --verbose',
    description: 'Academic background, philosophy, and profile summary',
  },
  {
    id: 'journey',
    label: 'JOURNEY',
    command: 'cat /var/log/journey',
    description: 'Professional experience, education, and mentorship timeline',
  },
  {
    id: 'arsenal',
    label: 'ARSENAL',
    command: 'ls /opt/arsenal',
    description: 'Interactive security toolkit across web, network, and mobile',
  },
  {
    id: 'skills',
    label: 'SKILLS',
    command: 'cat ./skills.json',
    description: 'Developing offensive security capabilities and platform stats',
  },
  {
    id: 'resume',
    label: 'RESUME',
    command: 'open ./Motheeshwaran.pdf',
    description: 'Personnel record and downloadable PDF curriculum vitae',
  },
  {
    id: 'certs',
    label: 'CERTS',
    command: 'cat ./roadmap.md',
    description: 'CTF certificates, certification targets, and Red Team roadmap',
  },
  {
    id: 'intel',
    label: 'INTEL',
    command: 'ls ./field-reports',
    description: 'Technical intelligence, projects, and write-up archive',
  },
  {
    id: 'contact',
    label: 'CONTACT',
    command: 'ssh mothee@contact',
    description: 'Direct communication channels and encrypted dispatch form',
  },
];

export const PROFILE_LINKS = {
  email: 'motheeshwaranmottukumaresan@gmail.com',
  phone: '+91 6381628820',
  phoneHref: 'tel:+916381628820',
  location: 'Tamil Nadu, India',
  tryhackme:
    'https://tryhackme.com/p/motheeshwaranmottukumaresan?utm_campaign=social_share&utm_medium=social&utm_content=profile&cardVersion=cc6b813527ef&utm_source=copy&share_date=2026-11-30&sharerId=688868605584e3e77bc68c74',
  hackthebox:
    'https://profile.hackthebox.com/profile/019c8eb3-0e53-70a4-a18f-5cd4f659ce72?utm_medium=copy_url',
  offsec:
    'https://portal.offsec.com/public-profile/32ffd03f-59d2-4889-9a03-09022722afbe',
  ctfDriveFolder:
    'https://drive.google.com/drive/folders/1tetqnWmWn8qo-wKLgaDJWRYF7J_qqOdK?usp=sharing',
  ctfDriveEmbed:
    'https://drive.google.com/embeddedfolderview?id=1tetqnWmWn8qo-wKLgaDJWRYF7J_qqOdK#list',
  // Editable social URLs — update these when public profile URLs are finalized
  linkedin: '',
  github: '',
  resumePdf: '/assets/Motheeshwaran.pdf',
  heroVideo: '/assets/aistudio/gemini_generated_video_92c82769_f82b66b9.mp4',
  heroPoster: '',
};
