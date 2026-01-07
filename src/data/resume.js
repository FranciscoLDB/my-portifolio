// src/data/resume.js
import { Code, Database, Cloud, Award, Globe, Server, Cpu } from 'lucide-react';

const icons = {
  Java: Server,
  React: Globe,
  AWS: Cloud,
  Azure: Database,
  Docker: Cpu,
  Security: Award
};

export const data = {
  // ================= PORTUGUÊS =================
  pt: {
    profile: {
      name: "Francisco Luis Dunaiski Bruginski",
      role: "Full Stack Developer | Software Engineer",
      location: "Curitiba, Brasil",
      email: "fluis905@gmail.com",
      summary: "Desenvolvedor Full Stack versátil com experiência na construção de APIs robustas e interfaces frontend usando Java, Node.js e React. Forte expertise em arquiteturas cloud-based (AWS/Azure), bancos SQL/NoSQL e pipelines CI/CD.",
      labels: {
        contact: "Contatar",
        linkedin: "LinkedIn",
        github: "GitHub",
        location: "Localização"
      },
      social: {
        linkedin: "https://www.linkedin.com/in/franciscobruginski",
        github: "https://github.com/franciscoldb",
      }
    },
    sectionTitles: {
      skills: "Habilidades Técnicas",
      projects: "Projetos em Destaque",
      experience: "Experiência Profissional",
      education: "Educação",
      certifications: "Certificações",
      languages: "Idiomas",
      repo: "Código",
      demo: "Live Demo",
      credential: "Ver Credencial"
    },
    skills: [
      { name: "Java / Spring Boot", icon: icons.Java },
      { name: "React / Node.js", icon: icons.React },
      { name: "AWS (ECS, Lambda)", icon: icons.AWS },
      { name: "Azure / Data Factory", icon: icons.Azure },
      { name: "Docker / Kubernetes", icon: icons.Docker },
      { name: "Security (Zero Trust)", icon: icons.Security },
    ],
    experience: [
      {
        company: "Banco Bradesco",
        role: "Software Engineer",
        period: "09/2023 - Atual",
        description: "Engenharia de APIs seguras (Zero Trust) e integração de sistemas distribuídos. Desenvolvimento de pipelines de dados (Azure Data Factory) e manutenção de saúde do sistema com observabilidade completa.",
        technologies: ["Java", "Spring Boot", "Azure ADF", "SQL/NoSQL", "OpenShift"]
      },
      {
        company: "Freelance",
        role: "Full Stack Developer",
        period: "01/2024 - Atual",
        description: "Desenvolvimento de aplicações web escaláveis utilizando React, TypeScript e Node.js. Foco em interfaces responsivas de alta performance alinhadas aos requisitos do cliente.",
        technologies: ["React", "TypeScript", "Node.js", "Tailwind", "REST APIs"]
      }
    ],
    projects: [
      {
        title: "Arquitetura Cloud-Native",
        description: "Arquitetura serverless na AWS utilizando Lambda e API Gateway para endpoints seguros e escaláveis.",
        tech: ["AWS Lambda", "API Gateway", "Terraform"],
        repoUrl: "https://github.com/franciscoldb/repo-1",
        liveUrl: "https://projeto-live.com"
      },
      {
        title: "SaaS Dashboard Full Stack",
        description: "Dashboard administrativo responsivo com autenticação JWT, gráficos em tempo real e backend em Node.js.",
        tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
        repoUrl: "https://github.com/franciscoldb/repo-2",
        liveUrl: "#"
      },
      {
        title: "Orquestrador de Dados",
        description: "Solução de engenharia de dados para processamento em batch integrando serviços REST e bancos relacionais.",
        tech: ["Python", "ETL", "SQL", "Docker"],
        repoUrl: "https://github.com/franciscoldb/repo-3",
        liveUrl: "#"
      }
    ],
    education: [
      {
        institution: "UTFPR - Universidade Tecnológica Federal do Paraná",
        degree: "Bacharelado em Sistemas de Informação",
        date: "Conclusão: 07/2025"
      }
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Avançado" }
    ],
    certifications: [
      { name: "AWS Certified Cloud Practitioner", url: "https://www.credly.com/badges/4de9670c-59c7-4c66-b25e-97d7dab04018/linked_in_profile" },
      { name: "GitHub Foundations", url: "https://www.credly.com/badges/7834bc92-fe03-443f-8a36-f49ed500d282/linked_in_profile" },
      { name: "Microsoft Certified: Azure Developer Associate", url: "https://learn.microsoft.com/api/credentials/share/pt-br/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/65351F074E55F9A5?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/pt-br/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/171D7B62AFD25290?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure AI Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/pt-br/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/C03FE0198D2BD2D?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure Data Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/pt-br/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/62C947E1DFC93319?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/pt-br/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/5583401F8C969D12?sharingId=B43A0759151E6E66" }
    ]
  },

  // ================= ENGLISH =================
  en: {
    profile: {
      name: "Francisco Luis Dunaiski Bruginski",
      role: "Full Stack Developer | Software Engineer",
      location: "Curitiba, Brazil",
      email: "fluis905@gmail.com",
      summary: "Versatile Full Stack Developer experienced in building robust APIs and frontend features using Java, Node.js, and React. Strong expertise in cloud-based architectures, managing SQL/NoSQL databases, and implementing CI/CD pipelines.",
      labels: {
        contact: "Contact",
        linkedin: "LinkedIn",
        github: "GitHub",
        location: "Location"
      },
      social: {
        linkedin: "https://www.linkedin.com/in/franciscobruginski",
        github: "https://github.com/franciscoldb",
      }
    },
    sectionTitles: {
      skills: "Technical Skills",
      projects: "Featured Projects",
      experience: "Professional Experience",
      education: "Education",
      certifications: "Certifications",
      languages: "Languages",
      repo: "Code",
      demo: "Live Demo",
      credential: "View Credential"
    },
    skills: [
      { name: "Java / Spring Boot", icon: icons.Java },
      { name: "React / Node.js", icon: icons.React },
      { name: "AWS (ECS, Lambda)", icon: icons.AWS },
      { name: "Azure / Data Factory", icon: icons.Azure },
      { name: "Docker / Kubernetes", icon: icons.Docker },
      { name: "Security (Zero Trust)", icon: icons.Security },
    ],
    experience: [
      {
        company: "Banco Bradesco",
        role: "Software Engineer",
        period: "09/2023 - Current",
        description: "Engineered robust Java APIs using layered architecture and Zero Trust principles. Designed batch processing pipelines using Azure Data Factory and integrated systems with SQL/NoSQL databases and Azure Service Bus.",
        technologies: ["Java", "Spring Boot", "Azure ADF", "SQL/NoSQL", "OpenShift"]
      },
      {
        company: "Freelance",
        role: "Full Stack Developer",
        period: "01/2024 - Current",
        description: "Designed and delivered scalable web applications using React, TypeScript, and Node.js, ensuring high performance and responsive user interfaces aligned with client requirements.",
        technologies: ["React", "TypeScript", "Node.js", "Tailwind", "REST APIs"]
      }
    ],
    projects: [
      {
        title: "Cloud-Native Architecture",
        description: "Serverless architecture on AWS using Lambda and API Gateway for secure and scalable endpoints.",
        tech: ["AWS Lambda", "API Gateway", "Terraform"],
        repoUrl: "https://github.com/franciscoldb/repo-1",
        liveUrl: "https://projeto-live.com"
      },
      {
        title: "SaaS Dashboard Full Stack",
        description: "Responsive admin dashboard with JWT authentication, real-time charts, and Node.js backend.",
        tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
        repoUrl: "https://github.com/franciscoldb/repo-2",
        liveUrl: "#"
      },
      {
        title: "Data Pipeline Orchestrator",
        description: "Data engineering solution for batch processing integrating REST services and relational databases.",
        tech: ["Python", "ETL", "SQL", "Docker"],
        repoUrl: "https://github.com/franciscoldb/repo-3",
        liveUrl: "#"
      }
    ],
    education: [
      {
        institution: "UTFPR - Federal University of Technology – Paraná",
        degree: "Bachelor's Degree: Information Systems",
        date: "Completion: 07/2025"
      }
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Advanced" }
    ],
    certifications: [
      { name: "AWS Certified Cloud Practitioner", url: "https://www.credly.com/badges/4de9670c-59c7-4c66-b25e-97d7dab04018/linked_in_profile" },
      { name: "GitHub Foundations", url: "https://www.credly.com/badges/7834bc92-fe03-443f-8a36-f49ed500d282/linked_in_profile" },
      { name: "Microsoft Certified: Azure Developer Associate", url: "https://learn.microsoft.com/api/credentials/share/en-us/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/65351F074E55F9A5?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/en-us/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/171D7B62AFD25290?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure AI Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/en-us/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/C03FE0198D2BD2D?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure Data Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/en-us/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/62C947E1DFC93319?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/en-us/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/5583401F8C969D12?sharingId=B43A0759151E6E66" }
    ]
  },

  // ================= FRANÇAIS =================
  fr: {
    profile: {
      name: "Francisco Luis Dunaiski Bruginski",
      role: "Développeur Full Stack | Ingénieur Logiciel",
      location: "Curitiba, Brésil",
      email: "fluis905@gmail.com",
      summary: "Développeur Full Stack polyvalent expérimenté dans la création d'API robustes et d'interfaces frontend utilisant Java, Node.js et React. Forte expertise dans les architectures cloud (AWS/Azure), la gestion de bases de données SQL/NoSQL et la mise en œuvre de pipelines CI/CD.",
      labels: {
        contact: "Contacter",
        linkedin: "LinkedIn",
        github: "GitHub",
        location: "Localisation"
      },
      social: {
        linkedin: "https://www.linkedin.com/in/franciscobruginski",
        github: "https://github.com/franciscoldb",
      }
    },
    sectionTitles: {
      skills: "Compétences Techniques",
      projects: "Projets Récents",
      experience: "Expérience Professionnelle",
      education: "Formation",
      certifications: "Certifications",
      languages: "Langues",
      repo: "Code",
      demo: "Démo Live",
      credential: "Voir Certificat"
    },
    skills: [
      { name: "Java / Spring Boot", icon: icons.Java },
      { name: "React / Node.js", icon: icons.React },
      { name: "AWS (ECS, Lambda)", icon: icons.AWS },
      { name: "Azure / Data Factory", icon: icons.Azure },
      { name: "Docker / Kubernetes", icon: icons.Docker },
      { name: "Sécurité (Zero Trust)", icon: icons.Security },
    ],
    experience: [
      {
        company: "Banco Bradesco",
        role: "Ingénieur Logiciel",
        period: "09/2023 - Actuel",
        description: "Conception d'API Java robustes utilisant une architecture en couches et les principes Zero Trust. Création de pipelines de données avec Azure Data Factory et intégration de systèmes avec bases SQL/NoSQL et Azure Service Bus.",
        technologies: ["Java", "Spring Boot", "Azure ADF", "SQL/NoSQL", "OpenShift"]
      },
      {
        company: "Freelance",
        role: "Développeur Full Stack",
        period: "01/2024 - Actuel",
        description: "Conception et livraison d'applications web évolutives utilisant React, TypeScript et Node.js, garantissant des interfaces utilisateur réactives et performantes alignées sur les exigences des clients.",
        technologies: ["React", "TypeScript", "Node.js", "Tailwind", "REST APIs"]
      }
    ],
    projects: [
      {
        title: "Architecture Cloud-Native",
        description: "Architecture serverless sur AWS utilisant Lambda et API Gateway pour des endpoints sécurisés et évolutifs.",
        tech: ["AWS Lambda", "API Gateway", "Terraform"],
        repoUrl: "https://github.com/franciscoldb/repo-1",
        liveUrl: "https://projeto-live.com"
      },
      {
        title: "Dashboard SaaS Full Stack",
        description: "Tableau de bord administratif réactif avec authentification JWT, graphiques en temps réel et backend Node.js.",
        tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
        repoUrl: "https://github.com/franciscoldb/repo-2",
        liveUrl: "#"
      },
      {
        title: "Orchestrateur de Données",
        description: "Solution d'ingénierie des données pour le traitement par lots intégrant des services REST et des bases de données relationnelles.",
        tech: ["Python", "ETL", "SQL", "Docker"],
        repoUrl: "https://github.com/franciscoldb/repo-3",
        liveUrl: "#"
      }
    ],
    education: [
      {
        institution: "UTFPR - Université Technologique Fédérale du Paraná",
        degree: "Licence en Systèmes d'Information",
        date: "Fin: 07/2025"
      }
    ],
    languages: [
      { name: "Portugais", level: "Langue Maternelle" },
      { name: "Anglais", level: "Avancé" }
    ],
    certifications: [
      { name: "AWS Certified Cloud Practitioner", url: "https://www.credly.com/badges/4de9670c-59c7-4c66-b25e-97d7dab04018/linked_in_profile" },
      { name: "GitHub Foundations", url: "https://www.credly.com/badges/7834bc92-fe03-443f-8a36-f49ed500d282/linked_in_profile" },
      { name: "Microsoft Certified: Azure Developer Associate", url: "https://learn.microsoft.com/api/credentials/share/fr-fr/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/65351F074E55F9A5?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/fr-fr/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/171D7B62AFD25290?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure AI Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/fr-fr/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/C03FE0198D2BD2D?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Azure Data Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/fr-fr/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/62C947E1DFC93319?sharingId=B43A0759151E6E66" },
      { name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals", url: "https://learn.microsoft.com/api/credentials/share/fr-fr/FRANCISCOLUISDUNAISKIBRUGINSKI-4462/5583401F8C969D12?sharingId=B43A0759151E6E66" }
    ]
  }
};