export const services = [
  {
    id: 1,
    icon: 'Globe',
    slug: 'developpement-web',
    title: { fr: 'Développement Web & Mobile', en: 'Web & Mobile Development' },
    description: {
      fr: 'Applications web et mobiles sur mesure, plateformes e-commerce, ERP, CRM. Stack moderne React, Node.js, React Native.',
      en: 'Custom web and mobile applications, e-commerce platforms, ERP, CRM. Modern stack React, Node.js, React Native.',
    },
    features: {
      fr: ['Applications React/Next.js', 'APIs REST & GraphQL', 'Applications mobiles', 'E-commerce & MarketPlace', 'Intégration ERP/CRM'],
      en: ['React/Next.js Applications', 'REST & GraphQL APIs', 'Mobile Applications', 'E-commerce & MarketPlace', 'ERP/CRM Integration'],
    },
    color: 'blue',
  },
  {
    id: 2,
    icon: 'Shield',
    slug: 'cybersecurite',
    title: { fr: 'Cybersécurité', en: 'Cybersecurity' },
    description: {
      fr: 'Audit de sécurité, SOC managé, tests de pénétration, protection des données et conformité RGPD.',
      en: 'Security audit, managed SOC, penetration testing, data protection and GDPR compliance.',
    },
    features: {
      fr: ['Audit & Pentest', 'SOC as a Service', 'Protection DDoS', 'Conformité RGPD', 'Formation Sécurité'],
      en: ['Audit & Pentest', 'SOC as a Service', 'DDoS Protection', 'GDPR Compliance', 'Security Training'],
    },
    color: 'green',
  },
  {
    id: 3,
    icon: 'Cloud',
    slug: 'cloud',
    title: { fr: 'Cloud & Infrastructure', en: 'Cloud & Infrastructure' },
    description: {
      fr: 'Migration cloud, architecture AWS/Azure/GCP, DevOps, CI/CD, containerisation Docker et Kubernetes.',
      en: 'Cloud migration, AWS/Azure/GCP architecture, DevOps, CI/CD, Docker and Kubernetes containerization.',
    },
    features: {
      fr: ['Migration AWS/Azure/GCP', 'Architecture Cloud-Native', 'DevOps & CI/CD', 'Kubernetes & Docker', 'Backup & Disaster Recovery'],
      en: ['AWS/Azure/GCP Migration', 'Cloud-Native Architecture', 'DevOps & CI/CD', 'Kubernetes & Docker', 'Backup & Disaster Recovery'],
    },
    color: 'orange',
  },
  {
    id: 4,
    icon: 'Network',
    slug: 'reseaux',
    title: { fr: 'Réseaux & Télécom', en: 'Networks & Telecom' },
    description: {
      fr: 'Conception et déploiement d\'infrastructures réseau, SD-WAN, VPN, VOIP et solutions de connectivité.',
      en: 'Design and deployment of network infrastructures, SD-WAN, VPN, VOIP and connectivity solutions.',
    },
    features: {
      fr: ['Infrastructure LAN/WAN', 'SD-WAN & MPLS', 'VoIP & Visioconférence', 'Monitoring réseau', 'Support N2/N3'],
      en: ['LAN/WAN Infrastructure', 'SD-WAN & MPLS', 'VoIP & Video Conferencing', 'Network Monitoring', 'N2/N3 Support'],
    },
    color: 'purple',
  },
  {
    id: 5,
    icon: 'Database',
    slug: 'data-ia',
    title: { fr: 'Data & Intelligence Artificielle', en: 'Data & Artificial Intelligence' },
    description: {
      fr: 'Business Intelligence, Data Warehouse, Machine Learning, chatbots IA et analyses prédictives.',
      en: 'Business Intelligence, Data Warehouse, Machine Learning, AI chatbots and predictive analytics.',
    },
    features: {
      fr: ['Data Warehouse & BI', 'Machine Learning', 'Chatbots IA', 'Analyse Prédictive', 'ETL & Pipelines Data'],
      en: ['Data Warehouse & BI', 'Machine Learning', 'AI Chatbots', 'Predictive Analytics', 'ETL & Data Pipelines'],
    },
    color: 'teal',
  },
  {
    id: 6,
    icon: 'Headphones',
    slug: 'support-it',
    title: { fr: 'Support IT Managé', en: 'Managed IT Support' },
    description: {
      fr: 'Service desk 24/7, maintenance préventive, gestion de parc informatique et supervision proactive.',
      en: '24/7 service desk, preventive maintenance, IT asset management and proactive monitoring.',
    },
    features: {
      fr: ['Service Desk 24/7', 'Maintenance Préventive', 'Gestion de Parc', 'Supervision Proactive', 'SLA Garanti'],
      en: ['24/7 Service Desk', 'Preventive Maintenance', 'Asset Management', 'Proactive Monitoring', 'Guaranteed SLA'],
    },
    color: 'red',
  },
];

export const projects = [
  {
    id: 1,
    slug: 'ecommerce-dakar-market',
    title: { fr: 'Plateforme E-commerce Dakar Market', en: 'Dakar Market E-commerce Platform' },
    client: 'Dakar Market SA',
    category: { fr: 'Développement Web', en: 'Web Development' },
    date: '2023-09',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
    description: {
      fr: 'Développement d\'une marketplace B2C complète avec système de paiement mobile money intégré, gestion des stocks en temps réel et tableau de bord vendeur. La plateforme gère plus de 500 marchands et 50 000 produits.',
      en: 'Development of a complete B2C marketplace with integrated mobile money payment system, real-time inventory management and seller dashboard. The platform manages over 500 merchants and 50,000 products.',
    },
    results: {
      fr: ['500+ marchands actifs', '50K+ produits listés', '99.9% uptime', 'Paiement mobile intégré'],
      en: ['500+ active merchants', '50K+ products listed', '99.9% uptime', 'Integrated mobile payment'],
    },
  },
  {
    id: 2,
    slug: 'banking-core-system',
    title: { fr: 'Système Core Banking Modernisé', en: 'Modernized Core Banking System' },
    client: 'BankAfrica Group',
    category: { fr: 'Fintech & Sécurité', en: 'Fintech & Security' },
    date: '2023-06',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
    technologies: ['Java Spring Boot', 'Oracle DB', 'Apache Kafka', 'Docker', 'Kubernetes'],
    description: {
      fr: 'Migration et modernisation complète du système bancaire central d\'un groupe bancaire régional couvrant 5 pays africains. Intégration de l\'Open Banking, API PSD2 et digitalisation complète des processus.',
      en: 'Complete migration and modernization of the core banking system of a regional banking group covering 5 African countries. Open Banking integration, PSD2 API and complete process digitalization.',
    },
    results: {
      fr: ['5 pays couverts', '2M+ transactions/jour', 'Conformité PSD2', '40% réduction des coûts'],
      en: ['5 countries covered', '2M+ transactions/day', 'PSD2 compliance', '40% cost reduction'],
    },
  },
  {
    id: 3,
    slug: 'cloud-migration-telecom',
    title: { fr: 'Migration Cloud Opérateur Télécom', en: 'Telecom Operator Cloud Migration' },
    client: 'AfriTel Networks',
    category: { fr: 'Cloud & Infrastructure', en: 'Cloud & Infrastructure' },
    date: '2023-03',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
    technologies: ['AWS', 'Terraform', 'Ansible', 'Kubernetes', 'Prometheus'],
    description: {
      fr: 'Migration de l\'infrastructure complète d\'un opérateur télécom (datacenter on-premise → AWS multi-région). Mise en place d\'une architecture haute disponibilité, auto-scaling et monitoring avancé.',
      en: 'Complete infrastructure migration of a telecom operator (on-premise datacenter → multi-region AWS). Implementation of high availability architecture, auto-scaling and advanced monitoring.',
    },
    results: {
      fr: ['60% réduction des coûts infra', '99.99% SLA', 'Auto-scaling activé', '3 régions AWS'],
      en: ['60% infra cost reduction', '99.99% SLA', 'Auto-scaling enabled', '3 AWS regions'],
    },
  },
  {
    id: 4,
    slug: 'soc-securite-gouvernement',
    title: { fr: 'SOC Gouvernemental & SIEM', en: 'Governmental SOC & SIEM' },
    client: 'Ministère du Numérique',
    category: { fr: 'Cybersécurité', en: 'Cybersecurity' },
    date: '2022-11',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    technologies: ['Splunk', 'CrowdStrike', 'Palo Alto', 'Python', 'ELK Stack'],
    description: {
      fr: 'Conception et déploiement d\'un Security Operations Center (SOC) pour un ministère gouvernemental. Intégration SIEM Splunk, détection des menaces en temps réel et réponse aux incidents automatisée.',
      en: 'Design and deployment of a Security Operations Center (SOC) for a government ministry. Splunk SIEM integration, real-time threat detection and automated incident response.',
    },
    results: {
      fr: ['24/7 surveillance active', '95% détection des menaces', 'MTTR < 15 minutes', '0 incident majeur'],
      en: ['24/7 active monitoring', '95% threat detection', 'MTTR < 15 minutes', '0 major incident'],
    },
  },
  {
    id: 5,
    slug: 'telemedecine-sante',
    title: { fr: 'Plateforme Télémédecine AfriSanté', en: 'AfriSanté Telemedicine Platform' },
    client: 'AfriSanté Clinics',
    category: { fr: 'Santé & IA', en: 'Health & AI' },
    date: '2023-12',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
    technologies: ['React Native', 'Node.js', 'WebRTC', 'TensorFlow', 'PostgreSQL'],
    description: {
      fr: 'Application mobile de télémédecine avec consultation vidéo HD, dossier médical électronique, IA de triage symptomatique et prescription numérique. Couvre 8 pays d\'Afrique subsaharienne.',
      en: 'Mobile telemedicine application with HD video consultation, electronic medical records, AI symptom triage and digital prescriptions. Covers 8 sub-Saharan African countries.',
    },
    results: {
      fr: ['100K+ patients', '8 pays couverts', '< 5min temps d\'attente', 'IA triage 89% précision'],
      en: ['100K+ patients', '8 countries covered', '< 5min wait time', 'AI triage 89% accuracy'],
    },
  },
  {
    id: 6,
    slug: 'erp-industriel',
    title: { fr: 'ERP Industriel Cimenterie', en: 'Industrial ERP Cement Factory' },
    client: 'CimAfrica Industries',
    category: { fr: 'ERP & Industrie', en: 'ERP & Industry' },
    date: '2022-08',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    technologies: ['SAP S/4HANA', 'Python', 'IoT MQTT', 'Power BI', 'Azure'],
    description: {
      fr: 'Déploiement d\'un ERP industriel complet pour une cimenterie (production, maintenance, RH, finance, logistique). Intégration IoT pour monitoring des équipements et tableaux de bord BI en temps réel.',
      en: 'Complete industrial ERP deployment for a cement factory (production, maintenance, HR, finance, logistics). IoT integration for equipment monitoring and real-time BI dashboards.',
    },
    results: {
      fr: ['30% gain productivité', 'IoT 200+ capteurs', 'ROI en 18 mois', 'Zéro paperasse'],
      en: ['30% productivity gain', 'IoT 200+ sensors', 'ROI in 18 months', 'Paperless operations'],
    },
  },
];

export const teamMembers = [
  {
    id: 1,
    name: 'Amadou Diallo',
    role: { fr: 'Directeur Général & Fondateur', en: 'CEO & Founder' },
    bio: {
      fr: '15 ans d\'expérience dans le secteur IT. Expert en transformation digitale et stratégie technologique pour les entreprises africaines.',
      en: '15 years of experience in the IT sector. Expert in digital transformation and technology strategy for African businesses.',
    },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['Leadership', 'Cloud Strategy', 'Digital Transformation'],
  },
  {
    id: 2,
    name: 'Fatou Sène',
    role: { fr: 'Directrice Technique (CTO)', en: 'Chief Technology Officer (CTO)' },
    bio: {
      fr: 'Architecte cloud certifiée AWS & Azure. Spécialiste en microservices et systèmes distribués haute disponibilité.',
      en: 'AWS & Azure certified cloud architect. Specialist in microservices and high-availability distributed systems.',
    },
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['Cloud Architecture', 'Kubernetes', 'Microservices'],
  },
  {
    id: 3,
    name: 'Kwame Asante',
    role: { fr: 'Responsable Cybersécurité', en: 'Head of Cybersecurity' },
    bio: {
      fr: 'CISSP, CEH et CISM certifié. Expert en threat intelligence, pentest et construction de SOC pour grandes organisations.',
      en: 'CISSP, CEH and CISM certified. Expert in threat intelligence, pentesting and SOC construction for large organizations.',
    },
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['CISSP', 'Pentest', 'SOC Management'],
  },
  {
    id: 4,
    name: 'Aminata Koné',
    role: { fr: 'Lead Developer Full-Stack', en: 'Lead Full-Stack Developer' },
    bio: {
      fr: 'Développeuse senior React/Node.js avec une passion pour l\'UX et les performances. Contributrice open-source active.',
      en: 'Senior React/Node.js developer with a passion for UX and performance. Active open-source contributor.',
    },
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['React', 'Node.js', 'TypeScript'],
  },
  {
    id: 5,
    name: 'Ibrahim Touré',
    role: { fr: 'Ingénieur Réseaux & Télécom', en: 'Network & Telecom Engineer' },
    bio: {
      fr: 'CCNP et CCIE certifié. Expert en conception d\'infrastructures réseau complexes et solutions SD-WAN pour opérateurs.',
      en: 'CCNP and CCIE certified. Expert in complex network infrastructure design and SD-WAN solutions for operators.',
    },
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['CCNP/CCIE', 'SD-WAN', 'Network Design'],
  },
  {
    id: 6,
    name: 'Marie-Claire Ngom',
    role: { fr: 'Data Scientist & IA', en: 'Data Scientist & AI' },
    bio: {
      fr: 'PhD en Machine Learning. Spécialiste en NLP, computer vision et déploiement de modèles IA en production à grande échelle.',
      en: 'PhD in Machine Learning. Specialist in NLP, computer vision and large-scale production AI model deployment.',
    },
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&q=80',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    skills: ['Machine Learning', 'NLP', 'TensorFlow'],
  },
];
