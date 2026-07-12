// This mirrors the content that used to be hardcoded inside each component.
// It is the local fallback when Supabase is not configured or a remote fetch fails.
export const defaultContent = {
  settings: {
    siteTitle: 'Silaparasetti Lohith | AI/ML Engineer & Published Researcher',
    metaDescription: 'Silaparasetti Lohith is an AI/ML Engineer specializing in agentic systems and multi-agent pipelines. ICPC Rank 71, published in Nature Portfolio (Scientific Reports) and IEEE.',
    ogTitle: 'Silaparasetti Lohith | AI/ML Engineer & Published Researcher',
    ogDescription: 'AI/ML Engineer specializing in agentic systems. ICPC Rank 71 · Published in Nature Portfolio & IEEE.',
    twitterTitle: 'Silaparasetti Lohith | AI/ML Engineer & Published Researcher',
    twitterDescription: 'AI/ML Engineer specializing in agentic systems. ICPC Rank 71 · Published in Nature Portfolio & IEEE.',
    logo: {
      text: 'SL',
      accent: '.',
    },
    navLinks: [
      { label: 'About', href: '#about' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Contact', href: '#contact' },
    ],
    socialLinks: [
      {
        label: 'GitHub',
        iconClass: 'fab fa-github',
        href: 'https://github.com/Techietal',
        showInHero: true,
        showInFooter: true,
      },
      {
        label: 'LinkedIn',
        iconClass: 'fab fa-linkedin',
        href: 'https://www.linkedin.com/in/lohith-silaparasetti-232166260/',
        showInHero: true,
        showInFooter: true,
      },
      {
        label: 'Email',
        iconClass: 'fas fa-envelope',
        href: 'mailto:lohith.its@gmail.com',
        showInHero: true,
        showInFooter: true,
      },
    ],
    sectionTitles: {
      about: 'About Me',
      experience: 'Experience',
      projects: 'Key Projects',
      publications: 'Publications',
      skills: 'Technical Skills',
      achievements: 'Achievements',
      contact: 'Get In Touch',
    },
    hero: {
      eyebrow: 'Silaparasetti Lohith',
      tagline: 'AI/ML Engineer · Published Researcher',
      badges: ['Nature Portfolio', 'IEEE Published', 'ICPC Rank 71', '10+ AI Agents'],
      rolePrefix: "I'm",
      useRoleArticle: true,
      roles: ['AI/ML Engineer', 'Agentic Systems Builder', 'Competitive Programmer'],
      description: 'Published researcher · ICPC Rank 71 · Agent Builder. Specializing in AI/ML and agentic systems with research in Nature Portfolio and IEEE.',
      primaryCta: { label: 'View Projects', href: '#projects' },
      secondaryCta: { label: 'Get in Touch', href: '#contact' },
    },
    about: {
      body: [
        {
          _type: 'block',
          style: 'normal',
          children: [
            {
              _type: 'span',
              text: 'I am an AI/ML Engineer specializing in agentic systems and multi-agent pipelines. With a strong foundation in competitive programming (ICPC Rank 71), I bridge the gap between algorithmic efficiency and cutting-edge artificial intelligence.',
              marks: [],
            },
          ],
        },
        {
          _type: 'block',
          style: 'normal',
          children: [
            { _type: 'span', text: 'My research, published in ', marks: [] },
            { _type: 'span', text: 'Scientific Reports (Nature Portfolio)', marks: ['strong'] },
            { _type: 'span', text: ' and ', marks: [] },
            { _type: 'span', text: 'IEEE', marks: ['strong'] },
            {
              _type: 'span',
              text: ', focuses on task scheduling and resource optimization in heterogeneous cloud environments. I have architected over 10 specialized AI agents using state-of-the-art frameworks like AutoGen and LangGraph.',
              marks: [],
            },
          ],
        },
      ],
    },
    publicationCard: {
      readMoreLabel: 'Read Paper',
      readMoreIconClass: 'fas fa-arrow-right',
    },
    contact: {
      headline: "Let's build something remarkable",
      subtitle: 'Currently open to new opportunities and collaborations in AI/ML.',
      items: [
        { iconClass: 'fas fa-envelope', label: 'Email', value: 'lohith.its@gmail.com', href: 'mailto:lohith.its@gmail.com' },
        { iconClass: 'fas fa-phone', label: 'Phone', value: '+91 7386344894', href: 'tel:+917386344894' },
        { iconClass: 'fab fa-linkedin', label: 'LinkedIn', value: 'Silaparasetti Lohith', href: 'https://www.linkedin.com/in/lohith-silaparasetti-232166260/' },
        { iconClass: 'fab fa-github', label: 'GitHub', value: 'Techietal', href: 'https://github.com/Techietal' },
      ],
      cta: {
        label: 'Say Hello',
        href: 'mailto:lohith.its@gmail.com',
        iconClass: 'fas fa-paper-plane',
      },
    },
    footer: {
      copyrightTemplate: '© {year} Silaparasetti Lohith. All rights reserved.',
    },
  },
  projects: [
    {
      title: 'Project Pulse',
      icon: 'fa-chart-line',
      description: 'AI-powered project monitoring system orchestrating specialized agents for health reporting.',
      highlights: [
        'Sequential agent pipeline with typed state management',
        'ChromaDB-backed historical storage for trend analysis',
        'Streamlit dashboard with per-project risk metrics'
      ],
      tags: ['LangGraph', 'Azure DevOps', 'ChromaDB', 'Streamlit', 'Ollama']
    },
    {
      title: 'Heart Disease Prediction',
      icon: 'fa-heart-pulse',
      description: 'Hybrid ensemble model using medical datasets to predict cardiovascular risk.',
      highlights: [
        '93.44% accuracy via voting classifier ensemble',
        '33% reduction in log loss over base models',
        'Systematic feature selection for clinical efficiency'
      ],
      tags: ['XGBoost', 'SVM', 'Random Forest', 'Scikit-Learn']
    }
  ],
  experiences: [
    {
      company: 'MAQ Software',
      role: 'Associate Software Engineer',
      period: 'Jan 2026 – Present',
      bullets: [
        'Completed structured AI/ML and Agentic AI training covering Python, RAG, and multi-agent orchestration.',
        'Built 10 AI agents using Microsoft Copilot Studio, Semantic Kernel, AutoGen, and ChromaDB.',
        'Delivered a capstone Intelligent Client Delivery Agent with hybrid RAG and health scoring.'
      ],
      tags: ['AutoGen', 'Semantic Kernel', 'ChromaDB', 'LlamaIndex', 'RAG']
    },
    {
      company: 'Accenture',
      role: 'Advanced Application Engineer Analyst Intern',
      period: 'Jun – Jul 2025',
      bullets: [
        'Designed and tested SAP ABAP programs, CDS Views, and CPI integrations.',
        'Authored Functional Design (FD) and Technical Unit Test (TUT) plans.',
        'Facilitated knowledge transfer sessions, reducing onboarding ambiguity.'
      ],
      tags: ['SAP ABAP', 'CDS Views', 'CPI', 'Adobe Forms']
    },
    {
      company: 'IIIT Sonepat',
      role: 'Research Intern',
      period: 'Aug 2024 – May 2025',
      bullets: [
        'Designed a novel task scheduling algorithm reducing makespan by 23.2%.',
        'Developed an energy-constrained workflow scheduling algorithm published in Nature Portfolio.',
        'Benchmarked state-of-the-art scheduling heuristics for cost efficiency.'
      ],
      tags: ['Cloud Computing', 'Scheduling', 'DVFS']
    }
  ],
  skillGroups: [
    {
      category: 'Programming Languages',
      icon: 'fa-code',
      items: ['C++', 'Java', 'Python', 'JavaScript']
    },
    {
      category: 'AI/ML Frameworks',
      icon: 'fa-brain',
      items: ['LangChain', 'LangGraph', 'Crew AI', 'AutoGen', 'Semantic Kernel', 'PyTorch', 'Scikit-Learn']
    },
    {
      category: 'Web & Backend',
      icon: 'fa-laptop-code',
      items: ['React.js', 'Node.js', 'Express', 'FastAPI']
    },
    {
      category: 'Databases',
      icon: 'fa-database',
      items: ['MySQL', 'MongoDB', 'ChromaDB', 'PostgreSQL']
    },
    {
      category: 'Tools & Platforms',
      icon: 'fa-toolbox',
      items: ['Git', 'Docker', 'AWS', 'Azure', 'Microsoft Copilot Studio', 'SAP', 'LlamaIndex']
    }
  ],
  achievements: [
    { title: 'ICPC Rank 71', subtitle: 'Kanpur Regionals 2025', icon: 'fa-trophy', color: 'var(--accent)' },
    { title: '4★ CodeChef', subtitle: 'Max Rating 1817', icon: 'fa-star', color: 'var(--ink)' },
    { title: 'Pupil Codeforces', subtitle: 'Max Rating 1325', icon: 'fa-bolt', color: 'var(--accent)' },
    { title: '500+ Problems', subtitle: 'Competitive Platforms', icon: 'fa-check-double', color: 'var(--ink)' }
  ],
  publications: [
    {
      title: 'Energy-constrained workflow scheduling for DVFS-enabled heterogeneous systems in cloud computing environments',
      venue: 'Scientific Reports, Springer Nature',
      year: '2026',
      badge: 'Nature Portfolio',
      badgeClass: 'nature',
      link: 'https://www.nature.com/articles/s41598-026-49785-5'
    },
    {
      title: 'Performance Evaluation of Scheduling Algorithms in Heterogeneous Cloud Systems',
      venue: 'IndiaCOM 2025 – IEEE',
      year: '2025',
      badge: 'IEEE',
      badgeClass: 'ieee',
      link: 'https://ieeexplore.ieee.org/abstract/document/11115677'
    }
  ],
  stats: [
    { value: '2', label: 'Publications' },
    { value: '500+', label: 'Problems Solved' },
    { value: '71', label: 'ICPC Rank' },
    { value: '10+', label: 'AI Agents' }
  ]
};