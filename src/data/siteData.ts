export interface ServicePillar {
  id: string;
  badge: string;
  title: string;
  description: string;
  link: string;
  ctaText: string;
  iconName: string;
  imageUrl: string;
}

export interface FrameworkStep {
  stepNumber: string;
  stepName: string;
  title: string;
  link: string;
  ctaText: string;
  bullets: string[];
}

export interface Achievement {
  year?: string;
  title: string;
  description?: string;
  badge?: string;
}

export interface Certification {
  name: string;
  code: string;
  issuer: string;
  logoUrl?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  source: string;
  type: 'Podcast' | 'Webcast' | 'Keynote' | 'Press';
  embedUrl: string;
  thumbnailUrl: string;
  duration?: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: 'Healthcare' | 'Workplace DEI' | 'Policy & Guidelines' | 'Media & Public Policy';
  clientType: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  outcomeSummary: string;
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'DEI' | 'Health Equity' | 'Trans Advocacy' | 'AI & Technology';
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  tags: string[];
  sourceUrl?: string;
}

export interface WorkshopTopic {
  id: string;
  title: string;
  category: 'Most Popular' | 'AI & Clinical Equity' | 'Workplace & Policy' | 'Personal & Motivational';
  description: string;
  audience: string;
  popular?: boolean;
}

export const SITE_CONFIG = {
  companyName: 'Rebekon Consulting LLC',
  shortName: 'Rebekon',
  founder: 'Celia Sandhya Daniels',
  pronouns: '(she/they)',
  foundedYear: '2018',
  address: '2471 Portola Rd Suite 100, Ventura, CA 93003',
  location: 'Thousand Oaks & Ventura, California',
  phone: '805 222 0502',
  phoneFormatted: '(805) 222-0502',
  email: 'info@rebekon.com',
  website: 'https://www.rebekon.com',
  tagline: 'Educate. Engage. Empower.',
  positioningLine: 'Organizations to be truly inclusive — from the Bathroom to the Boardroom.',
  socials: {
    linkedin: 'https://www.linkedin.com/in/celiasdaniels',
    youtube: 'https://www.youtube.com/@RebekonConsultingLLC',
    facebook: 'https://www.facebook.com/rebekonconsulting',
    instagram: 'https://www.instagram.com/rebekonconsulting',
  }
};

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'ai-strategy',
    badge: 'HUMANIZING BUSINESS',
    title: 'Strategic AI Planning and Execution',
    description:
      'Looking to develop your business but not sure where to turn in the age of AI? Need help planning or executing your next project? Let us guide you. Building for the future in today’s rapidly evolving environment with diverse teams means helping organizations regain their business value by focusing on human value.',
    link: '/services',
    ctaText: 'Explore AI Planning',
    iconName: 'Sparkles',
    imageUrl: '/images/real/corporate_training.jpeg',
  },
  {
    id: 'healthcare',
    badge: 'HUMANIZING HEALTHCARE',
    title: 'Health Equity Consultation',
    description:
      'Healthcare organizations require expertise in developing and executing strategic plans to address challenges faced by underrepresented communities like racial, sexual, gender minorities including people with disabilities. We provide inclusive healthcare and clinical trials consulting based on market analysis, strategic planning, and implementation support.',
    link: '/healthcare',
    ctaText: 'More Info',
    iconName: 'HeartHandshake',
    imageUrl: '/images/real/healthcare_workshop.jpeg',
  },
  {
    id: 'deib',
    badge: 'HUMANIZING WORKPLACE',
    title: 'Diversity and Inclusion Consulting',
    description:
      'With years of experience, we have the capabilities and expertise to take your organizational change from the Bathroom to the Boardroom. We combine our insights and skills to transform your People, Processes, and IT strategies into an inclusive company backed by lived experiences.',
    link: '/deib',
    ctaText: 'More Info',
    iconName: 'Users',
    imageUrl: '/images/real/panel_discussion.jpg',
  },
  {
    id: 'policies-training',
    badge: 'EDUCATE · ENGAGE · EMPOWER',
    title: 'TGI Policies & Executive Workshops',
    description:
      'Transforming organizations with Behavioral, Structural, and Operational DEI gap assessments, Transgender & Gender-Diverse transition toolkits, AI/ML bias mitigation workshops, and leadership alignment across Legal, HR, ERGs, and IT.',
    link: '/policies',
    ctaText: 'View Guidelines',
    iconName: 'ShieldCheck',
    imageUrl: '/images/real/celia_official_speaker.jpg',
  }
];

export const FRAMEWORK_STEPS: FrameworkStep[] = [
  {
    stepNumber: '01',
    stepName: 'EDUCATE',
    title: 'Trainings and Workshops',
    link: '/topics',
    ctaText: 'Explore Workshops',
    bullets: [
      'Inclusive Workplace and Allyship workshops for ERGs, HR, DEI, recruiters, IT, corporate communications, and diverse suppliers.',
      'Humanizing healthcare workshops for healthcare professionals, medical insurance, and life sciences companies, focusing on gender-affirming care and HIV/AIDS for LGBTQ+ patients from various intersections.',
      'Inclusive Clinical Research: Deliver workshops on racial, gender, and health equity in a world of AI/ML and technological advancement.'
    ]
  },
  {
    stepNumber: '02',
    stepName: 'ENGAGE',
    title: 'Consulting & Management',
    link: '/healthcare',
    ctaText: 'Consulting Services',
    bullets: [
      'Offer end-to-end DEI Consultation and Project management services.',
      'Inclusive healthcare and inclusive clinical trials consulting for Medical providers, BioPharma, Insurance companies and policy makers.',
      'Behavioral, structural, and operational DEI gap assessments for recruitment, HR, marketing, Training, Security and business functions.',
      'Racial and Gender Equity, HR consultation for policies, benefits, accessibility and transition guidelines for racial, sexual and gender minorities.'
    ]
  },
  {
    stepNumber: '03',
    stepName: 'EMPOWER',
    title: 'Community Engagement',
    link: '/resources',
    ctaText: 'Community Initiatives',
    bullets: [
      'Community Awareness — public speaking engagements, keynotes, panel discussions, conferences, webcasts, podcasts, and blogs on DEI, IT, healthcare, and related topics.',
      'Promote awareness and advocacy with government agencies and policymakers in Race, Sexual and Gender minorities.',
      'Community empowerment events, including resume building, job readiness, job fairs, mentorship, branding, wrap-around services, and collaboration with supportive partnerships.'
    ]
  }
];

export const SERVICES_INCLUDE = {
  healthcare: [
    'Trainings, workshops, and consultation for healthcare professionals, medical insurance, and life sciences companies, focused on Gender Affirming Care for trans, gender-diverse, and intersex patients from various intersections.',
    'Diversity in Clinical Trials Consultation for LGBTQ+ patients (decentralized clinical trials, Real World Data analysis, inclusive informed consent & case report forms, and degendering studies).',
    'SOGI (Sexual Orientation & Gender Identity) and disability data collection workflows & EHR system optimization.',
    'Diversity in Healthcare and Clinical Trials workshop and consultation for Medical Providers, Payors, Pharmaceuticals and Policy makers (4Ps Framework).'
  ],
  workplace: [
    'DEI Consultation and Project Management services — including Strategic AI Planning & Execution for diverse teams.',
    'Conduct behavioral, structural, and operational DEI gap assessment for Talent Acquisition, HR, Marketing, Legal, Finance, IT, and Business functions.',
    'Implement policies and guidelines for Trans and Gender-diverse and Intersex (TGI) employees and job seekers.',
    'Job fairs, industry-specific training, and Pride 365 meaningful allyship workshops.',
    'Racial, Gender, and Health Equity workshops including AI/ML bias mitigation.'
  ]
};

export const WORKSHOP_TOPICS: WorkshopTopic[] = [
  {
    id: 'ai-ml-equity',
    title: 'Transforming AI/ML for Equity and Empowerment in Trans, Gender Diverse, and Intersex Communities',
    category: 'Most Popular',
    popular: true,
    audience: 'AI/ML Engineers, Biopharma Data Scientists, Enterprise Tech Leaders & DEI Councils',
    description:
      'How to integrate AI/ML in ways that respect human diversity and dignity while addressing key challenges like removing bias and minimizing hallucinations to create more reliable and empathetic systems.'
  },
  {
    id: 'health-equity-4ps',
    title: 'Advancing Health Equity for Underserved Population',
    category: 'Most Popular',
    popular: true,
    audience: 'Medical Providers, Payors, Pharmaceutical Companies & Policymakers',
    description:
      'How to influence change and reduce bias across the Four Pillars of Healthcare (Provider, Payor, Pharmaceutical, and Policymakers) toward Racial, Sexual, Gender minorities and Disabled people.'
  },
  {
    id: 'bathroom-to-boardroom',
    title: 'Humanizing Workplaces from the Bathroom to the Boardroom',
    category: 'Most Popular',
    popular: true,
    audience: 'C-Suite Executives, HR, Facilities, Legal, IT & Employee Resource Groups',
    description:
      'Empowering Trans, Gender Variant and Intersex (TGI) and Gender Non-binary individuals in the workplace from the Bathroom to the Boardroom. Influencing the ecosystem to eradicate conscious and unconscious bias.'
  },
  {
    id: 'clinical-trials-diversity',
    title: 'Diversity in Clinical Research and Trials',
    category: 'AI & Clinical Equity',
    audience: 'Clinical Operations, Investigators, Protocol Writers & BioPharma Sponsors',
    description:
      'Best practices for Pharmaceuticals to include and retain Trans and Gender Diverse patients from various intersectionalities, ethnicities, and demographics to bring real meaning to diversity in clinical research.'
  },
  {
    id: 'meaningful-allies',
    title: 'Building Meaningful Allies Within Your Company',
    category: 'Workplace & Policy',
    audience: 'DEI Champions, People Managers, ERGs & Corporate Communications',
    description:
      'How to create a PRIDE 365 culture instead of pinkwashing — moving beyond optical DEI metrics to substantive executive sponsorship and psychological safety.'
  },
  {
    id: 'hr-recruiting-policy',
    title: 'Policy Changes in HR, Recruiting, Training, and Development',
    category: 'Workplace & Policy',
    audience: 'Talent Acquisition, Recruiting Agencies, HR Operations & Legal',
    description:
      'Why it is paramount for HR, recruiters, and staffing agencies to modernize Self-ID, background check workflows, and inclusive interviewing for TGI job seekers.'
  },
  {
    id: 'transcending-patriarchy',
    title: 'TRANScending Patriarchy & Intersectional Mental Health',
    category: 'Workplace & Policy',
    audience: 'Executive Leadership, Wellbeing Programs & Millennial/Gen-Z Teams',
    description:
      'Why the future is intersectional, how generational expectations shape belonging, and why mental health protections matter deeply for transgender professionals.'
  },
  {
    id: 'neurodiversity-gender',
    title: 'At the Intersection of Neurodiversity and Gender Diversity',
    category: 'AI & Clinical Equity',
    audience: 'Healthcare Providers, Employers & Inclusion Strategists',
    description:
      'Understanding how neurodiverse individuals experience gender identity and how employers and clinicians can deliver holistic, affirming support.'
  },
  {
    id: 'five-pieces-puzzle',
    title: 'Five Pieces of My Puzzle: Dream · Doubt · Denial · Discovery · Destiny',
    category: 'Personal & Motivational',
    audience: 'Global Conferences, Universities, Pride Summits & Executive Offsites',
    description:
      'Celia Sandhya Daniels’ deeply personal keynote tracing her journey from Southern India to Fortune 100 boardrooms — shifting the lens from advocacy to universal human dignity.'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'California Public Utilities Commission', code: 'VON: 24000841', issuer: 'CPUC Supplier Diversity', logoUrl: '/images/real/cert_cpuc.png' },
  { name: 'CA/LA SBE (Proprietary)', code: '2034333', issuer: 'Small Business Enterprise', logoUrl: '/images/real/cert_sbe.png' },
  { name: 'EBE Certification', code: '203433', issuer: 'Emerging Business Enterprise', logoUrl: '/images/real/cert_ebe.png' },
  { name: 'VSBE (Harbor)', code: '2034333', issuer: 'Very Small Business Enterprise', logoUrl: '/images/real/cert_sbe.png' },
  { name: 'D&B D-U-N-S Registered', code: '010274745', issuer: 'Dun & Bradstreet', logoUrl: '/images/logos/dnb.svg' }
];

export const ESTABLISHED_STATS = [
  { value: '30+', label: 'Years Experience', subtext: 'Fortune 100 Tech & Life Sciences' },
  { value: 'Top 20', label: 'Biopharma Leader', subtext: 'Endpoints News LGBTQ+ Leaders' },
  { value: 'Top 10', label: 'LinkedIn Voices', subtext: 'LGBTQ+ Leaders in US & Canada' },
  { value: '2018', label: 'Year Founded', subtext: 'CPUC Certified (VON: 24000841)' }
];

export const NAICS_CODES = [
  { code: '611430', name: 'Professional and Management Development Training' },
  { code: '541612', name: 'Human Resource Consulting Services' },
  { code: '541512', name: 'Computer Software Consulting Services or Consultants' },
  { code: '541611', name: 'Administrative Management and General Management Consulting Services' }
];

export interface ClientPartner {
  name: string;
  category: string;
  logoUrl: string;
}

export const CLIENT_PARTNERS: ClientPartner[] = [
  { name: 'Amgen', category: 'Biopharma', logoUrl: '/images/logos/amgen.svg' },
  { name: 'Genentech', category: 'Biotechnology', logoUrl: '/images/logos/genentech.svg' },
  { name: 'UnitedHealth Group', category: 'Healthcare', logoUrl: '/images/logos/unitedhealth.svg' },
  { name: 'BlueCross BlueShield', category: 'Health Insurance', logoUrl: '/images/logos/bcbs.svg' },
  { name: 'IQVIA', category: 'Life Sciences & Data', logoUrl: '/images/logos/iqvia.svg' },
  { name: 'Capgemini', category: 'Management Consulting', logoUrl: '/images/logos/capgemini.svg' },
  { name: 'Cognizant', category: 'Enterprise IT', logoUrl: '/images/logos/cognizant.svg' },
  { name: 'Syneos Health', category: 'Clinical Research', logoUrl: '/images/logos/syneos.svg' },
  { name: 'Dun & Bradstreet', category: 'Enterprise Data', logoUrl: '/images/logos/dnb.svg' },
  { name: 'Microsoft', category: 'Enterprise Tech', logoUrl: '/images/logos/microsoft.svg' },
  { name: 'Amazon', category: 'Cloud & Tech', logoUrl: '/images/logos/amazon.svg' }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Endpoints News's Top 20 LGBTQ+ Leaders in the Biopharma Industry",
    badge: 'Biopharma Recognition'
  },
  {
    title: 'Top 100 trailblazing LGBTQ+ women making a difference in the diversity, equity, and inclusion space around the world',
    badge: 'Global DEI Recognition'
  },
  {
    title: 'Serving in the Syneos "DEI and Health Equity Advisory Council" advancing the rights of under-recognized communities',
    badge: 'Health Equity Council'
  },
  {
    title: "LinkedIn's Top 10 LGBTQ+ Voices in the U.S. and Canada",
    badge: 'Top Voice'
  },
  {
    title: 'DEI Advisor for Commission on Peace Officer Standards and Training (POST), California',
    badge: 'Public Policy'
  },
  {
    title: 'Serving as a Board member in the Workforce Development Board of Ventura County, California',
    badge: 'Board Leadership'
  },
  {
    title: 'Serving as the Vice President of PFLAG and Stonewall Democrats of Ventura County',
    badge: 'Community Leadership'
  },
  {
    title: "Listed in Marquis Who's Who in Publications Board",
    badge: 'National Honors'
  },
  {
    year: '2024',
    title: 'Received the "2024 Diversity Spotlight Award" from Diversity Collective, presented by a Member of Congress for uplifting the LGBTQ+ community',
    badge: 'Congressional Honors'
  },
  {
    year: '2022',
    title: 'Received the "Social Justice Award" during the progressive awards event for 2022 from the Ventura County Democratic Party',
    badge: 'Social Justice'
  },
  {
    year: '2021',
    title: 'Received the "Certificate of Recognition as Friend of the Port" in honor of the 2021 Women\'s History Month from the Oxnard Board of Harbor Commissioners, Ventura County, California',
    badge: 'Civic Award'
  },
  {
    year: '2019',
    title: 'Received the 2019 Human Rights Campaign\'s Equality Award for "Outstanding commitment and service to our community"',
    badge: 'HRC Equality Award'
  },
  {
    year: '2017',
    title: 'Received the "2017 Visionary Award" from Satrang, a Southern California South Asian LGBTQ+ community, honoring vision, bravery, and speaking against injustice facing the Transgender community',
    badge: 'Visionary Award'
  },
  {
    title: 'Served on the Executive Board for Trans Can Work, an organization focused on Economic Empowerment for the Transgender and Gender Non-Binary community in North America',
    badge: 'Economic Empowerment'
  },
  {
    title: 'Served on the community advisory board for Fordham\'s HIV and Drug Abuse Prevention Research Ethics Training Institute (RETI), funded through the National Institute on Drug Abuse',
    badge: 'Research Ethics'
  },
  {
    year: '2018–2019',
    title: 'Served as the International Ambassador for Sahodari Foundation in 2018–2019, an India-based transgender organization empowering the transgender and gender non-binary community through education and training in creative arts',
    badge: 'International Ambassador'
  },
  {
    year: '2019',
    title: 'Contributed to policy changes in 2019 alongside the TransLatina Coalition in LA to make recommendations to the State for the trans and gender non-binary community in California',
    badge: 'State Policy Impact'
  }
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'media-1',
    title: 'Bathroom to Boardroom: A Conversation with Trans Activist Celia Sandhya Daniels',
    source: 'The Inclusive Screenwriter',
    type: 'Keynote',
    embedUrl: 'https://www.youtube.com/embed/HqiyBdBoM-Y',
    thumbnailUrl: '/images/real/yt_thumb_bathroom_boardroom.jpg',
    duration: '41:12',
    description: 'Celia Sandhya Daniels explores actionable pathways for transitioning organizational culture from entry-level restroom dignity to executive C-suite accountability.'
  },
  {
    id: 'media-2',
    title: '#45: The Challenge of Being Trans, with Celia Daniels',
    source: 'FUTRtv Video Podcast',
    type: 'Podcast',
    embedUrl: 'https://www.youtube.com/embed/Cn_qpgK6DTc',
    thumbnailUrl: '/images/real/yt_thumb_futrtv_trans.jpg',
    duration: '48:30',
    description: 'Hosts Chris Brandt and Sandesh Patel interview Celia Daniels on her journey growing up in Southern India and executive leadership across Fortune 500 enterprises.'
  },
  {
    id: 'media-3',
    title: 'See It to Be It: Trans Activist (w/ Celia Daniels)',
    source: 'Living Corporate',
    type: 'Podcast',
    embedUrl: 'https://www.youtube.com/embed/3SGXKKllDew',
    thumbnailUrl: '/images/real/yt_thumb_living_corporate.jpg',
    duration: '32:15',
    description: 'A deep discussion on corporate authenticity, minority representation in executive boardrooms, and championing the next generation of diverse talent.'
  },
  {
    id: 'media-4',
    title: 'Celia Daniels - LGBT Professional, Entrepreneur & Trans Activist',
    source: 'OutBüro LGBTQ+ Community',
    type: 'Webcast',
    embedUrl: 'https://www.youtube.com/embed/j2ZebtrPsz4',
    thumbnailUrl: '/images/real/yt_thumb_outburo.jpg',
    duration: '28:45',
    description: 'An executive dialogue on building inclusive business ecosystems and empowering LGBTQ+ founders and entrepreneurs.'
  },
  {
    id: 'media-5',
    title: 'Celia Sandhya Daniels on Gender & Workplace Safety',
    source: 'POSH at Work',
    type: 'Webcast',
    embedUrl: 'https://www.youtube.com/embed/TdMkgvetsgY',
    thumbnailUrl: 'https://i.ytimg.com/vi/TdMkgvetsgY/hqdefault.jpg',
    duration: '25:10',
    description: 'Practical guidance for HR, compliance leaders, and business heads on preventing discrimination and establishing gender-affirming workplace protections.'
  },
  {
    id: 'media-6',
    title: 'Proud Possibilities, Ep 5 with Celia and Sasha',
    source: 'Desi Rainbow Parents',
    type: 'Podcast',
    embedUrl: 'https://www.youtube.com/embed/rsUMN--gZvM',
    thumbnailUrl: '/images/real/yt_thumb_desi_rainbow.jpg',
    duration: '55:20',
    description: 'A heartfelt conversation exploring intersectional South Asian identity, family acceptance, and cultural advocacy across generations.'
  },
  {
    id: 'media-7',
    title: '#EquityMatters: D&I Policy Which Really Work',
    source: 'Inclusify.io',
    type: 'Keynote',
    embedUrl: 'https://www.youtube.com/embed/4CZzt2KrYjE',
    thumbnailUrl: '/images/real/yt_thumb_equity_matters.jpg',
    duration: '35:40',
    description: 'Moving beyond performative statements into structural policy overhaul, metrics tracking, and cultural retention.'
  },
  {
    id: 'media-8',
    title: 'Workplace Pride: Leading with Empathy and Rigor',
    source: 'Amplify DEI Summit',
    type: 'Keynote',
    embedUrl: 'https://www.youtube.com/embed/bTuePMKUGi8',
    thumbnailUrl: '/images/real/yt_thumb_workplace_pride.jpg',
    duration: '44:05',
    description: 'Celia shares insights from decades inside Fortune 100 IT and healthcare consulting environments on how true allyship drives business performance.'
  },
  {
    id: 'media-9',
    title: 'How to Make the Workplace a Safe Place',
    source: 'Ivan Kaye Leadership Series',
    type: 'Podcast',
    embedUrl: 'https://www.youtube.com/embed/aQY9iVG9k_M',
    thumbnailUrl: '/images/real/yt_thumb_safe_workplace.jpg',
    duration: '30:18',
    description: 'A practical framework for corporate leaders to identify blind spots, dismantle microaggressions, and design supportive employee pipelines.'
  },
  {
    id: 'media-10',
    title: 'Life Is Fading Away - Composed & Performed by Celia Sandhya Daniels',
    source: 'Celia Daniels Original Music',
    type: 'Keynote',
    embedUrl: 'https://www.youtube.com/embed/UZjt2I2pixk',
    thumbnailUrl: '/images/real/yt_thumb_music_composition.jpg',
    duration: '04:15',
    description: 'Original musical composition and vocal performance by Celia Sandhya Daniels, expressing the deeply personal journey of authenticity and courage.'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'DEI Consulting: Global Self-ID & Pronouns Transformation',
    category: 'Workplace DEI',
    clientType: 'Large Biotech in Southern California (SoCal)',
    challenge: 'Underutilized Self-ID workflows across LGBTQ+, Disabilities, and Veteran ERGs alongside inconsistent global pronoun practices across IT and HR systems.',
    solution: 'Improved Self-ID architecture for LGBTQ+, Disabilities, and Veteran ERGs, implemented standardized pronoun fields globally across enterprise platforms, and strengthened executive leadership trust.',
    outcomeSummary: 'Improved Self-ID for LGBTQ+, Disabilities and Veteran ERGs. Implemented Pronouns Globally and Improved Leadership Trust.',
    metrics: [
      { label: 'ERGs Transformed', value: '3+ Groups' },
      { label: 'Pronoun Rollout', value: 'Global' },
      { label: 'Impact Area', value: 'People & IT' }
    ],
    imageUrl: '/images/real/corporate_training.jpeg'
  },
  {
    id: 'cs-2',
    title: 'Inclusive Clinical Trials R&D Advisory',
    category: 'Healthcare',
    clientType: 'Large Biotech in Southern California (SoCal)',
    challenge: 'R&D clinical development protocols lacked affirming patient pathways, inclusive consent terminology, and SOGI alignment for diverse populations.',
    solution: 'Delivered comprehensive recommendations on inclusive clinical development in R&D, spanning trial site readiness, decentralized access, and intersectional patient engagement.',
    outcomeSummary: 'Delivered strategic recommendations on Inclusive clinical development in R&D across protocol design and clinical execution.',
    metrics: [
      { label: 'Focus', value: 'Clinical R&D' },
      { label: 'Region', value: 'SoCal' },
      { label: 'Scope', value: 'Protocol Equity' }
    ],
    imageUrl: '/images/real/healthcare_workshop.jpeg'
  },
  {
    id: 'cs-3',
    title: 'Inclusive Restroom Strategy Across North America',
    category: 'Policy & Guidelines',
    clientType: 'National Law Firm in the U.S.',
    challenge: 'Multi-office legal practice needed standardized, dignified inclusive restroom facilities and compliant signage policies across North American offices.',
    solution: 'Successfully designed and implemented the inclusive restroom strategy from policy auditing to facilities rollout across all North American locations.',
    outcomeSummary: 'Successfully implemented the inclusive restroom strategy across all the locations in North America.',
    metrics: [
      { label: 'Rollout Scope', value: 'North America' },
      { label: 'Sector', value: 'National Law' },
      { label: 'Standard', value: '100% Sites' }
    ],
    imageUrl: '/images/real/panel_discussion.jpg'
  },
  {
    id: 'cs-4',
    title: 'TGI Workplace Transition Toolkit & Guidelines',
    category: 'Policy & Guidelines',
    clientType: 'Large Energy and Power Company, California',
    challenge: 'Needed an actionable, empathetic workplace transition framework supporting managers, HR, and transitioning TGI employees.',
    solution: 'Authored a comprehensive Transgender Transition Toolkit and Guidelines for Trans, Gender Diverse, and Intersex individuals covering legal, social, and medical transitions.',
    outcomeSummary: 'Delivered Transgender Transition Toolkit and Guidelines for Trans, Gender Diverse and Intersex individuals across California operations.',
    metrics: [
      { label: 'Deliverable', value: 'TGI Toolkit' },
      { label: 'Location', value: 'California' },
      { label: 'Coverage', value: 'Enterprise' }
    ],
    imageUrl: '/images/real/celia_studio.jpg'
  },
  {
    id: 'cs-5',
    title: 'Inclusive Clinical Care Recommendations',
    category: 'Healthcare',
    clientType: 'Clinical Facility in Ventura, California',
    challenge: 'Regional clinical facility sought trauma-informed, gender-affirming front-desk and provider care protocols for TGI and intersectional patients.',
    solution: 'Assessed clinical patient touchpoints and delivered tailored recommendations on Inclusive Clinical Care and affirming intake standards.',
    outcomeSummary: 'Gave actionable clinical workflow and patient-intake recommendations on Inclusive Clinical Care.',
    metrics: [
      { label: 'Setting', value: 'Clinical Care' },
      { label: 'Location', value: 'Ventura, CA' },
      { label: 'Focus', value: 'Patient Dignity' }
    ],
    imageUrl: '/images/real/healthcare_workshop.jpeg'
  },
  {
    id: 'cs-6',
    title: 'California TGI Health Equity State Policy Recommendations',
    category: 'Media & Public Policy',
    clientType: 'California Endowment & TransLatina Coalition',
    challenge: 'Systemic gaps in California healthcare access for Trans, Gender Diverse, and Intersex individuals required coordinated statewide policy recommendations.',
    solution: 'Delivered strategic recommendations to TransLatina Coalition on Health Equity policy for TGI communities, directly informing statewide transgender healthcare policy.',
    outcomeSummary: 'Gave recommendations to TransLatina Coalition on Health Equity policy for TGI, used in creating California transgender healthcare policy.',
    metrics: [
      { label: 'Partner', value: 'CA Endowment' },
      { label: 'Scope', value: 'State Policy' },
      { label: 'Community', value: 'TGI Equity' }
    ],
    imageUrl: '/images/real/award_congressional.png'
  },
  {
    id: 'cs-7',
    title: 'Racial & Identity Profiling Inclusive Training (POST)',
    category: 'Media & Public Policy',
    clientType: 'Commission on Peace Officer Standards & Training (POST), CA',
    challenge: 'Required subject-matter consulting to build equitable, accurate curriculum addressing racial and gender identity profiling across California law enforcement.',
    solution: 'Served in an expert consulting capacity creating inclusive Peace Officers Training curricula for the State of California.',
    outcomeSummary: 'Expert consulting role in creating inclusive Peace Officers Training for the State of California.',
    metrics: [
      { label: 'Agency', value: 'CA POST' },
      { label: 'Focus', value: 'Public Safety' },
      { label: 'Reach', value: 'Statewide CA' }
    ],
    imageUrl: '/images/real/community_empowerment.jpg'
  },
  {
    id: 'cs-8',
    title: 'LGBTQ+ Representation in Streaming Media (PRIDE)',
    category: 'Media & Public Policy',
    clientType: 'HULU, Los Angeles, CA',
    challenge: 'Ensuring authentic, non-performative LGBTQ+ representation across flagship PRIDE programming and talent engagement.',
    solution: 'Provided editorial and cultural advisory recommendations for PRIDE segments featuring LGBTQ+ actors and stories.',
    outcomeSummary: 'Provided authentic editorial recommendations for Hulu PRIDE segments featuring LGBTQ+ actors.',
    metrics: [
      { label: 'Partner', value: 'Hulu LA' },
      { label: 'Domain', value: 'Media & Film' },
      { label: 'Campaign', value: 'PRIDE Equity' }
    ],
    imageUrl: '/images/real/celia_official_speaker.jpg'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'sogi-erasure',
    title: 'SOGI Data Erasure: Why LGBTQ+ Data & Protections Matter More Than Ever',
    category: 'Health Equity',
    date: 'January 31, 2025',
    readTime: '4 min read',
    excerpt: 'The dangerous erasure of LGBTQ+ Sexual Orientation and Gender Identity (SOGI) data and protections across healthcare systems and public agencies — and what ethical leaders must do.',
    content: [
      'When Sexual Orientation and Gender Identity (SOGI) metrics are removed from health surveys, clinical trials, and federal registries, entire communities become statistically invisible — and what goes unmeasured goes unfunded and untreated.',
      'In healthcare and biomedical AI, omitting SOGI and intersectional demographic variables compromises Real World Data (RWD) accuracy, creating dangerous blind spots in diagnostics, drug safety, and mental health intervention.',
      'At Rebekon Consulting LLC, we advise healthcare providers, payors, biopharma R&D teams, and enterprise IT architects on preserving ethical, privacy-first SOGI data governance so every patient is counted with dignity.'
    ],
    tags: ['SOGI Data', 'Health Equity', 'Clinical Trials', 'AI Data Integrity'],
    sourceUrl: 'https://www.rebekon.com/post/sogi-erasure'
  },
  {
    id: 'blog-2',
    slug: 'ai-diversity-health-equity-intersections',
    title: 'Transforming AI/ML for Equity: Eliminating Algorithmic Bias & Hallucinations',
    category: 'AI & Technology',
    date: 'February 12, 2026',
    readTime: '6 min read',
    excerpt: 'How to integrate Artificial Intelligence and Machine Learning in ways that respect human diversity, eliminate bias toward marginalized communities, and minimize costly clinical and HR hallucinations.',
    content: [
      'Artificial intelligence is reshaping healthcare diagnostics, clinical trial patient matching, and enterprise talent acquisition. Yet models trained on skewed historical datasets inevitably inherit and amplify exclusion.',
      'Strategic AI Planning and Execution means uniting engineering rigor with lived human context — auditing training pipelines for intersectional blind spots, evaluating clinical terminology, and embedding human-in-the-loop accountability.',
      'Helping organizations thrive in the age of AI with diverse teams means regaining lasting business value by focusing on human value.'
    ],
    tags: ['Strategic AI Planning', 'AI/ML Bias', 'Healthcare Ecosystem', 'Enterprise IT']
  },
  {
    id: 'blog-3',
    slug: 'bathroom-to-boardroom',
    title: 'From the Bathroom to the Boardroom: True Inclusion Across People, Processes & IT',
    category: 'DEI',
    date: 'November 17, 2024',
    readTime: '5 min read',
    excerpt: 'Why genuine organizational inclusion must bridge everyday physical safety, chosen-name HR/IT architecture, and executive boardroom accountability.',
    content: [
      '"From the Bathroom to the Boardroom" is born out of 25+ years inside Fortune 100 environments and lived experience as an Asian-Indian transgender woman.',
      'If an employee or job seeker navigates broken background check workflows, deadnaming HRIS databases, or unsafe facility access, surface-level Pride branding cannot sustain trust.',
      'Using Rebekon’s Behavioral, Structural, and Operational assessment framework, organizations build resilient environments where every employee can innovate authentically.'
    ],
    tags: ['Bathroom to Boardroom', 'TGI Guidelines', 'Workplace DEIB', 'Leadership'],
    sourceUrl: 'https://www.rebekon.com/post/bathroom-to-boardroom'
  },
  {
    id: 'blog-4',
    slug: 'transgender-misunderstanding',
    title: 'Navigating Misunderstandings & Advancing Trans-Affirming Healthcare Ecosystems',
    category: 'Trans Advocacy',
    date: 'January 31, 2025',
    readTime: '7 min read',
    excerpt: 'Addressing societal, cultural, and systemic misconceptions facing transgender and gender-expansive individuals across the 4Ps of Healthcare.',
    content: [
      'Transgender and gender-diverse people are frequently misunderstood due to converging cultural, clinical, and institutional gaps.',
      'Across the 4Ps of Healthcare — Providers, Payors, Pharmaceuticals, and Policymakers — factual education grounded in science and lived humanity dismantles fear and saves lives.',
      'Through keynotes, clinical workshops, and transition policy consulting, Rebekon Consulting turns misunderstanding into actionable institutional allyship.'
    ],
    tags: ['4Ps of Healthcare', 'Transgender Care', 'Cultural Competency', 'Advisory'],
    sourceUrl: 'https://www.rebekon.com/post/transgender-misunderstanding'
  }
];
