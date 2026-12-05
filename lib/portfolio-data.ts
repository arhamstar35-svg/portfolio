/**
 * All portfolio content lives in this file.
 * Sources: public LinkedIn profile (linkedin.com/in/zoha-noman-300537243) and the uploaded CV.
 * Edit any value below and the site updates everywhere it is used.
 * Values set to `null` are editable placeholders for information that was not publicly available.
 */

export type Link = { label: string; href: string }

export const profile = {
  name: 'Zoha Noman',
  firstName: 'Zoha',
  headline: 'Social Scientist · Public Health · Research & Evaluation · Sustainable Development',
  currentRole: 'Project Officer',
  currentOrg: 'AWF Pvt Ltd',
  location: 'Islamabad, Pakistan',
  intro:
    'I believe health extends beyond treating diseases to addressing the root causes that lead to them. I support research, evaluation and development programmes — from UNICEF evaluations in Ethiopia, Myanmar and Indonesia to community initiatives across Pakistan.',
  email: 'zohanoman408@gmail.com',
  phone: '+92 310 5783703',
  linkedin: 'https://www.linkedin.com/in/zoha-noman-300537243',
  github: null as string | null,
  profileImage: '/images/zoha-noman.png' as string | null,
  workedWith: ['UNICEF', 'Education Cannot Wait', 'AWF Pvt Ltd', 'Institute of Rural Management', 'PIPS'],
}

export const about = {
  summary: [
    'Social Sciences of Health graduate with a multidisciplinary background in public health, health administration, research methodology, social sciences and community development.',
    'I support development and research projects through coordination, field activities, documentation, data management and reporting — collaborating with field teams and stakeholders, preparing and reviewing project documents, assisting with workshops and contributing to quality assurance and report preparation.',
  ],
  quote:
    'My goal is to contribute to meaningful change through policy interventions and research-driven solutions.',
  careerGoal:
    'To raise health standards and enhance the quality of life for communities — expanding my skills in research, project management, health communication and social advocacy, and connecting with like-minded professionals.',
  interests: [
    'Public health & health policy',
    'Health communication',
    'Gender & social protection',
    'WASH & sanitation',
    'Climate & environment',
    'Community development',
  ],
  languages: [
    { name: 'Urdu', level: 'Native' },
    { name: 'English', level: 'Proficient (C1 spoken · B2 written)' },
  ],
}

export const skillGroups = [
  {
    title: 'Research & Evaluation',
    description: 'Mixed-methods research and programme evaluation.',
    icon: 'search',
    skills: [
      'Quantitative & qualitative research',
      'KIIs & FGDs',
      'Thematic analysis',
      'DAC criteria analysis',
      'Questionnaire design',
      'Data quality assurance',
      'Case studies & success stories',
      'Transcription & translation',
    ],
  },
  {
    title: 'Data & Analysis Tools',
    description: 'Collecting, managing and analysing field data.',
    icon: 'chart',
    skills: ['SPSS', 'Microsoft Excel', 'KoboToolbox', 'Data entry & management', 'Database maintenance'],
  },
  {
    title: 'Design, AI & Communication',
    description: 'Turning findings into clear, visual deliverables.',
    icon: 'palette',
    skills: [
      'Canva',
      'CapCut',
      'Napkin AI',
      'PowerPoint',
      'MS Word',
      'Infographics',
      'Policy briefs',
      'Report writing & editing',
    ],
  },
  {
    title: 'Project & Professional',
    description: 'Coordinating people, partners and programmes.',
    icon: 'users',
    skills: [
      'Proposal development',
      'Partnerships & MoUs',
      'Stakeholder coordination',
      'Workshop facilitation',
      'Strategic planning',
      'Team leadership',
      'Critical thinking',
      'Time management',
    ],
  },
]

export type Project = {
  title: string
  client: string
  period: string
  location: string
  summary: string
  contributions: string[]
  tags: string[]
  links: Link[]
}

export const projects: Project[] = [
  {
    title: 'Country-Led Formative Evaluation of the Safely Managed Sanitation Assistance Programme (2009–2024)',
    client: 'UNICEF',
    period: 'Dec 2024 – May 2025',
    location: 'Indonesia',
    summary:
      'Young evaluator on a formative evaluation of Indonesia’s safely managed sanitation programme, generating practical insights from 15 years of implementation.',
    contributions: [
      'Assisted in report writing and identified data and knowledge gaps',
      'Organised data systematically for accuracy and ease of analysis',
      'Formatted, edited and proofed the final report; translated documents',
    ],
    tags: ['Sanitation', 'Report writing', 'Data analysis', 'Translation'],
    links: [
      {
        label: 'Read report',
        href: 'https://www.unicef.org/indonesia/media/25506/file/country-led-formative-evaluation-safely-managed-assistance-sanitation-ppsp.pdf',
      },
      {
        label: 'LinkedIn post',
        href: 'https://www.linkedin.com/posts/zoha-noman-300537243_ppsp-unicef-sanitation-activity-7327609659983380480-o8YD',
      },
    ],
  },
  {
    title: 'Formative Evaluation of Community-Led Water Supply & Sanitation Interventions',
    client: 'UNICEF',
    period: 'Jan 2025 – Apr 2025',
    location: 'Magway & Ayeyarwady, Myanmar',
    summary:
      'Young evaluator assessing community-led WASH systems to pinpoint gaps and recommend improvements for efficiency and effectiveness.',
    contributions: [
      'Thematic analysis of qualitative data and report writing support',
      'Coordinated with the in-country consultant for data collection',
      'Organised and sequenced WASH data; translated and edited the final report',
    ],
    tags: ['WASH', 'Thematic analysis', 'Coordination', 'Editing'],
    links: [
      {
        label: 'Read report',
        href: 'https://evaluationreports.unicef.org/GetDocument?documentID=20406&fileID=56372',
      },
    ],
  },
  {
    title: 'Summative Evaluation: Safely Managed Water Supply — RESET I & II',
    client: 'UNICEF',
    period: 'May 2025 – Oct 2025',
    location: 'Ethiopia',
    summary:
      'Young evaluator on the resilience-building programme improving access to safely managed water supply.',
    contributions: [
      'Designed structured questionnaires in KoboToolbox',
      'Monitored project data and ran quality assurance on quantitative and qualitative data',
      'Conducted DAC analysis and synthesised findings for the report',
    ],
    tags: ['KoboToolbox', 'DAC analysis', 'Quality assurance', 'WASH'],
    links: [],
  },
  {
    title: 'Summative Evaluation: Optimizing Care for Newborns and Children',
    client: 'UNICEF',
    period: 'May 2025 – Sep 2025',
    location: 'Afar & Benishangul-Gumuz, Ethiopia',
    summary: 'Young evaluator on a maternal, newborn and child health programme evaluation.',
    contributions: [
      'Designed structured questionnaires in KoboToolbox',
      'Reviewed quantitative and qualitative data and flagged information gaps',
      'Conducted DAC analysis',
    ],
    tags: ['Child health', 'KoboToolbox', 'DAC analysis'],
    links: [],
  },
  {
    title: 'Summative Evaluation: CP-WASH Integrated Project on Resilience, Peace & Protection',
    client: 'UNICEF',
    period: 'Apr 2025 – May 2025',
    location: 'Ethiopia',
    summary:
      'Young evaluator on an integrated child protection and WASH project for children affected by conflict and displacement.',
    contributions: [
      'Built data collection tools in KoboToolbox',
      'Coordinated with project teams to ensure effective data collection',
      'Conducted DAC analysis and contributed to narrative and data-driven reporting',
    ],
    tags: ['Child protection', 'WASH', 'DAC analysis'],
    links: [],
  },
  {
    title: 'Pakistan Multi-Year Resilience Programme',
    client: 'Education Cannot Wait',
    period: 'Nov 2025 – Jan 2026',
    location: 'Pakistan',
    summary: 'Supported qualitative research and field data quality for a multi-year education resilience programme.',
    contributions: [
      'Transcribed field interviews, KIIs and FGDs; carried out TVET survey calls',
      'Assisted in training and onboarding field enumerators',
      'Adapted and translated survey tools; developed infographics for reporting',
    ],
    tags: ['Qualitative analysis', 'Enumerator training', 'Infographics'],
    links: [],
  },
  {
    title: 'Final Evaluation of the National Sight Restoration Project',
    client: 'AWF Pvt Ltd',
    period: 'Sep 2025 – Nov 2025',
    location: 'Pakistan',
    summary: 'Field-based evaluation combining interviews, focus groups and data interpretation.',
    contributions: [
      'Conducted field data collection, KIIs and facilitated FGDs',
      'Prepared transcriptions and maintained organised data records',
      'Thematic qualitative analysis and contributions to report writing',
    ],
    tags: ['Fieldwork', 'KIIs & FGDs', 'Thematic analysis'],
    links: [],
  },
  {
    title: 'WASH In-Depth Assessment of Refugees',
    client: 'AWF Pvt Ltd',
    period: 'Project',
    location: 'KP, Balochistan & Sindh, Pakistan',
    summary: 'Assessment of WASH conditions in refugee villages and host communities.',
    contributions: [
      'Developed a 4–6 page policy brief with data-driven infographics',
      'Formatting and editorial for the final document',
    ],
    tags: ['Policy brief', 'Infographics', 'WASH'],
    links: [],
  },
  {
    title: 'Institutional & Capacity Assessment of Special Education Institutes',
    client: 'AWF Pvt Ltd',
    period: 'Project',
    location: 'Punjab, Pakistan',
    summary: 'Capacity assessment of special education institutes across Punjab.',
    contributions: [
      'Created graphical representations and infographics for the report',
      'Designed stakeholder presentations summarising findings',
      'Editorial and formatting of the final report',
    ],
    tags: ['Infographics', 'Presentations', 'Editing'],
    links: [],
  },
  {
    title: 'WASH Joint Sector Review',
    client: 'AWF Pvt Ltd',
    period: 'Project',
    location: 'Pakistan',
    summary: 'Visual communication of sector review findings and key messages.',
    contributions: ['Designed and prepared the project presentation aligned with objectives and audience needs'],
    tags: ['Presentation design', 'WASH'],
    links: [],
  },
  {
    title: 'WASH Budget Analysis — National, 4 Provinces & AJ&K',
    client: 'AWF Pvt Ltd',
    period: 'Project',
    location: 'Pakistan',
    summary: 'Budget analysis of WASH spending at national and provincial levels.',
    contributions: [
      'Assisted in data entry and analysis for the budget analysis report',
      'Accurately entered and maintained project data',
    ],
    tags: ['Budget analysis', 'Data entry', 'Excel'],
    links: [],
  },
  {
    title: 'Thalassemic Community Field Study',
    client: 'NUMS — University project',
    period: 'Academic',
    location: 'Islamabad, Pakistan',
    summary: 'Field study exploring patient and facility-level challenges at a thalassemia centre.',
    contributions: [
      'Interviewed doctors, nurses, support staff and patients (children and adults)',
      'Identified needs and root causes of service delivery gaps',
      'Produced a short video for the university project',
    ],
    tags: ['Field research', 'Interviews', 'Health services'],
    links: [],
  },
]

export const education = [
  {
    degree: 'Bachelor of Social Sciences of Health',
    institution: 'National University of Medical Sciences (NUMS)',
    period: 'Sep 2020 – Aug 2024',
    location: 'Islamabad / Rawalpindi, Pakistan',
    website: 'https://numspak.edu.pk/',
    thesis: 'Analyzing Factors Affecting Tobacco Consumption among University Students in Islamabad, Pakistan',
    coursework: [
      'Public Health',
      'Policy Making',
      'Research & Advanced Research Methodology',
      'Health Administration & Hospital Management',
      'Health Informatics',
      'Health Economics',
      'Gender & Health Studies',
      'Political Science & Governance',
      'Health Education',
      'Psychology',
      'Anthropology',
      'Philosophy & Logic',
      'Community & Medical Social Work',
    ],
  },
]

/**
 * From a public LinkedIn post (Aug 2026) announcing acceptance to a Master's at Harvard University.
 * Editable placeholder: set `program` to the exact programme name, or set this to null to hide it.
 */
export const upcomingEducation: { degree: string; institution: string; period: string; program: string | null } | null =
  null

export type GalleryImage = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export type Experience = {
  organization: string
  orgUrl?: string
  location: string
  roles: { title: string; period: string }[]
  highlights: string[]
  gallery?: GalleryImage[]
}

export const experience: Experience[] = [
  {
    organization: 'AWF Pvt Ltd',
    orgUrl: 'https://www.linkedin.com/company/awfpvtltd',
    location: 'Islamabad, Pakistan',
    roles: [
      { title: 'Project Officer', period: 'Jul 2025 – Present' },
      { title: 'Management Trainee', period: 'Nov 2024 – Jun 2025' },
    ],
    highlights: [
      'Support quantitative and qualitative research and analysis using Excel and SPSS',
      'Conduct field visits and data collection (KIIs, FGDs, case studies) with quality assurance checks',
      'Develop questionnaires and monitor data collection in KoboToolbox',
      'Develop proposals; review ToRs and identify suitable experts; format CVs to client requirements',
      'Build partnerships with international universities, research institutions, NGOs and consulting firms; coordinate MoUs',
      'Create presentations and infographics to visualise project data and key findings',
    ],
  },
  {
    organization: 'Institute of Rural Management (IRM)',
    orgUrl: 'https://www.linkedin.com/company/institute-of-rural-management',
    location: 'Islamabad, Pakistan',
    roles: [{ title: 'Social & Gender Protection Intern', period: 'Jul 2023 – Aug 2023' }],
    highlights: [
      'Authored a research paper on the impact of climate change on honey bee populations',
      'Coordinator, Department of Gender & Social Protection — organised workshops empowering women through skill-building and entrepreneurship',
      'Managed CSR dealings, securing sponsors and funding for gender empowerment initiatives',
    ],
  },
  {
    organization: 'Pakistan Institute for Peace Studies (PIPS)',
    orgUrl: 'https://www.linkedin.com/company/pakistan-institute-for-peace-studies-pips-',
    location: 'Islamabad, Pakistan',
    roles: [{ title: 'Research Intern', period: 'Sep 2022 – Oct 2022' }],
    highlights: [
      'Conducted research and administration supporting peace and conflict studies initiatives',
      'Event coordinator for a UN-funded Peace Festival — managed communication with embassies, civil society, media and sponsors',
    ],
    gallery: [
      {
        src: '/images/pips-experience-certificate.png',
        alt: 'Experience certificate from Pak Institute for Peace Studies confirming Zoha Noman worked as Research Intern from 12 September to 11 October 2022',
        caption: 'Research Intern — Experience Certificate',
        width: 530,
        height: 712,
      },
    ],
  },
]

export const leadership: Experience[] = [
  {
    organization: 'AIESEC in Pakistan',
    orgUrl: 'https://www.linkedin.com/company/aiesecinpakistan',
    location: 'Islamabad, Pakistan',
    roles: [
      { title: 'Member Partnership / Branding', period: 'Feb 2024 – Jul 2024' },
      { title: 'Sales Team Lead', period: 'Jul 2023 – Feb 2024' },
      { title: 'Marketing Director', period: 'Aug 2023 – Sep 2023' },
      { title: 'Recruitment Taskforce', period: 'Aug 2023 – Oct 2023' },
      { title: 'Member, Social Development Project', period: 'May 2023 – Aug 2023' },
      { title: 'Member, Sales & Customer Experience', period: 'Feb 2023 – Jul 2023' },
    ],
    highlights: [
      'Team Lead, Global Cultural Exchange — programmes aligned with the UN SDGs',
      'Led marketing and branding for Spark-athon, a social-impact tech pitching event',
      'Secured sponsorship for a community outreach project supporting elderly residents',
    ],
    gallery: [
      {
        src: '/images/aiesec-sales-team.png',
        alt: 'Zoha Noman with her AIESEC sales team posing in front of a painted mural',
        caption: 'Sales Team Lead',
        width: 1025,
        height: 767,
      },
      {
        src: '/images/aiesec-marketing-team.png',
        alt: 'Zoha Noman with the AIESEC marketing team in front of a graffiti wall, one member holding a certificate',
        caption: 'Marketing Director',
        width: 1025,
        height: 767,
      },
      {
        src: '/images/aiesec-social-development.png',
        alt: 'Zoha Noman with the AIESEC Social Development Project Taskforce, eight members posing together indoors',
        caption: 'Social Development Project Taskforce',
        width: 1056,
        height: 651,
      },
    ],
  },
  {
    organization: 'WMD — We Make A Difference',
    orgUrl: 'https://www.linkedin.com/company/wmd-charity',
    location: 'Islamabad, Pakistan',
    roles: [{ title: 'Member', period: 'Mar 2023 – Present' }],
    highlights: [
      'Support humanitarian outreach: Ramadan rations, flood relief, medical aid, education support and blood drives',
      'Event coordination, beneficiary registration, logistics and on-ground implementation',
    ],
    gallery: [
      {
        src: '/images/wmd-participation-certificate.png',
        alt: 'WMD Certificate of Participation awarded to Zoha Noman for the Ramzan Rashan Drive 2026, 3 February to 3 March 2026',
        caption: 'Certificate of Participation — Ramzan Rashan Drive 2026',
        width: 545,
        height: 767,
      },
      {
        src: '/images/wmd-volunteer-certificate.png',
        alt: 'WMD Volunteer Service Certificate presented to Zoha Noman for outstanding volunteer services',
        caption: 'Volunteer Service Certificate',
        width: 545,
        height: 747,
      },
    ],
  },
  {
    organization: 'Happy Little Family (Orphanage Home)',
    location: 'Islamabad, Pakistan',
    roles: [{ title: 'Volunteer', period: '' }],
    highlights: [],
  },
]

export type Certification = {
  title: string
  issuer: string
  date: string
  description?: string
  certificateId?: string
  signatory?: string
  note?: string
  image?: string
}

export const certifications: Certification[] = [
  {
    title: 'Prevention of Sexual Exploitation and Abuse (PSEA)',
    issuer: 'UNICEF · AGORA',
    date: '3 July 2026',
    description:
      "Certificate of completion for successfully completing UNICEF's training on the prevention of sexual exploitation and abuse.",
    certificateId: 'ALMe80mFkO',
    signatory: 'Hannan Sulieman, Deputy Executive Director – Management, UNICEF',
    note: 'This certificate is issued by UNICEF through the AGORA platform. It may not be recognized by other institutions, including third-party vendors or universities from which course content may be offered.',
    image: '/images/awf-experience.png',
  },
  {
    title: 'Best Member for Living Diversity',
    issuer: 'AIESEC in Pakistan',
    date: 'Aug 2023',
  },
  {
    title: 'Oxford Dialogue Completion',
    issuer: 'Pakistan Youth Parliament',
    date: 'Aug 2022',
  },
  {
    title: 'Public Health Policy and Management',
    issuer: 'ASHM',
    date: 'Aug 2022',
  },
  {
    title: 'International Conference on Substance Abuse, Prevention & Treatment (SAPTC 2022) — Organiser',
    issuer: 'National University of Medical Sciences',
    date: 'Jun 2022',
  },
]

export const publications: {
  title: string
  venue: string
  year: string
  authors: string
  href: string | null
}[] = [
  {
    title: 'Unmasking the Hidden Habit: Tackling Tobacco Use Among University Students',
    venue: 'The Agriculture Economist',
    year: '2024',
    authors: 'Zoha Noman & Dr. Yasir Mehmood',
    href: 'https://agrieconomist.com/unmasking-the-hidden-habit-tackling-tobacco-use-among-university-students',
  },
  {
    title: 'Fragile Balance: Interplay of Deforestation and Climate Change on Honeybee Population in Khyber Pakhtunkhwa, Pakistan',
    venue: 'Qlantic Journal of Social Sciences',
    year: '2023',
    authors: 'Zoha Noman & Maryam Zafar',
    href: 'https://doi.org/10.55737/qjss.112446725',
  },
  {
    title: 'Political Kerfuffle in Pakistan',
    venue: 'The Asian Mirror',
    year: '2022',
    authors: 'Zoha Noman',
    href: 'https://theasianmirror.com/contributions/8773/political-kurfuffle-in-pakistan/',
  },
]

export const achievements = [
  'Accepted to a Master’s programme at Harvard University (2026)',
  'Contributed to published UNICEF evaluation reports for Indonesia and Myanmar',
  'Peer-reviewed publication on deforestation, climate change and honeybee populations (cited)',
  'Organiser, International Conference on Substance Abuse, Prevention & Treatment (SAPTC 2022)',
  'Participant, Sensitization of Youth for Socially Resilient Communities in a Digitalizing World — supported by the U.S. Mission in Pakistan & PUAN (Nov 2020)',
  'Participant, Rotaract District Seminar — NUMS',
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]