import type { StaticImageData } from 'next/image';
import coverStudioImg from '@/assets/images/portfolio_cover_studio_1795924452106.jpg';
import avatarStudentImg from '@/assets/images/portfolio_avatar_student_1795924452588.jpg';
import projectDataImg from '@/assets/images/portfolio_project_data_1795924452891.jpg';
import type { PortfolioProfile } from './types';

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  architecture: string;
  metrics: string;
  stack: string[];
  image?: StaticImageData | string;
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface PortfolioExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  impact: string;
}

export interface PortfolioCertificate {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  credentialCode: string;
  track: string;
  verificationUrl?: string;
}

export interface PortfolioSkillGroup {
  category: string;
  items: string[];
}

export interface ExtendedPortfolioData {
  profile: PortfolioProfile;
  cohort: string;
  specialty: string;
  availability: string;
  projects: PortfolioProject[];
  experiences: PortfolioExperience[];
  certificates: PortfolioCertificate[];
  skills: PortfolioSkillGroup[];
}

export const PORTFOLIO_ASSETS = {
  coverStudio: coverStudioImg,
  avatarStudent: avatarStudentImg,
  projectData: projectDataImg,
};

export const SAMPLE_PORTFOLIOS: ExtendedPortfolioData[] = [
  {
    profile: {
      id: 'sample-camila',
      user_uid: 'sample-uid-1',
      slug: 'camila-mendoza',
      full_name: 'Camila Mendoza',
      headline: 'Ingeniera de Datos & Arquitecta PostgreSQL',
      bio: 'Diseño modelos relacionales de alto rendimiento, pipelines ETL reproducibles y APIs analíticas orientadas a producto. Egresada con distinción de DB Academy en arquitectura de bases de datos distribuidas y optimización de consultas.',
      location: 'Santo Domingo, RD',
      email_public: 'camila.mendoza@dbacademy.dev',
      phone_public: '+1 (809) 555-0142',
      website_url: 'https://camilamendoza.dev',
      profile_image_url: null,
      profile_image_source: 'none',
      cover_image_url: null,
      is_public: true,
      status: 'active',
      created_at: '2026-03-10T10:00:00Z',
      updated_at: '2026-11-18T14:30:00Z',
    },
    cohort: 'Grupo 2026-II · Matrícula DBA-408',
    specialty: 'Data Engineering & SQL',
    availability: 'Disponible para roles Senior / Mid',
    projects: [
      {
        id: 'proj-odyssey',
        title: 'Odyssey Ledger — Motor Analítico Multitenant',
        category: 'Arquitectura de Datos',
        year: '2026',
        summary:
          'Plataforma de telemetría financiera particionada por rango temporal sobre PostgreSQL 17, con vistas materializadas incrementales y auditoría por RLS.',
        architecture:
          'Particionamiento declarativo mensual, índices BRIN para series temporales de eventos y réplica de lectura dedicada para tableros ejecutivos.',
        metrics: 'Reducción de p95 de 1.8s a 42ms en 48M de registros',
        stack: ['PostgreSQL 17', 'TypeScript', 'Next.js', 'Row-Level Security'],
        image: projectDataImg,
        featured: true,
        repoUrl: 'https://github.com/dbacademy-rd/odyssey-ledger',
        liveUrl: 'https://odyssey.dbacademy.dev',
      },
      {
        id: 'proj-sync',
        title: 'CDC Streamer para Inventarios Retail',
        category: 'Ingeniería ETL',
        year: '2026',
        summary:
          'Captura de cambios en tiempo casi real desde Postgres hacia almacenamiento columnar con deduplicación idempotente y alertas de latencia.',
        architecture:
          'Publicación lógica WAL con worker en Node.js y compactación horaria a Parquet.',
        metrics: '99.98% de entregas consistentes bajo picos de 4,200 tx/min',
        stack: ['Logical Replication', 'Node.js', 'Parquet', 'Docker'],
        repoUrl: 'https://github.com/dbacademy-rd/cdc-retail',
      },
      {
        id: 'proj-migrator',
        title: 'Zero-Downtime Schema Guard',
        category: 'DevOps & DBRE',
        year: '2025',
        summary:
          'Validador automático de migraciones SQL en CI/CD que detecta bloqueos ACCESS EXCLUSIVE y sugiere patrones expand-and-contract.',
        architecture:
          'Parser AST en TypeScript integrado con GitHub Actions y entorno efímero de pruebas.',
        metrics: 'Adoptado en 14 microservicios internos sin caídas en producción',
        stack: ['SQL AST', 'GitHub Actions', 'PostgreSQL', 'Vitest'],
      },
    ],
    experiences: [
      {
        id: 'exp-1',
        role: 'Data Engineer II',
        company: 'CaribePay Fintech',
        period: '2024 — Presente',
        location: 'Remoto / Santo Domingo',
        impact:
          'Lideré la normalización del libro contable central y la estrategia de particionado, reduciendo en 64% el costo mensual de cómputo analítico.',
      },
      {
        id: 'exp-2',
        role: 'Backend & Database Developer',
        company: 'Nexo Logística',
        period: '2022 — 2024',
        location: 'Santo Domingo, RD',
        impact:
          'Implementé trazabilidad de despachos en tiempo real con consultas geoespaciales PostGIS para una flota de 320 vehículos.',
      },
    ],
    certificates: [
      {
        id: 'cert-1',
        title: 'Arquitectura Avanzada en PostgreSQL & Tuning',
        issuer: 'DB Academy',
        issuedAt: 'Oct 2026',
        credentialCode: 'DBA-PG-2026-0891',
        track: 'Especialización DBRE',
        verificationUrl: 'https://dbacademy.dev/certificados/DBA-PG-2026-0891',
      },
      {
        id: 'cert-2',
        title: 'Modelado Dimensional y Pipelines Analíticos',
        issuer: 'DB Academy',
        issuedAt: 'Jun 2026',
        credentialCode: 'DBA-DE-2026-0412',
        track: 'Data Engineering',
        verificationUrl: 'https://dbacademy.dev/certificados/DBA-DE-2026-0412',
      },
      {
        id: 'cert-3',
        title: 'Seguridad Multitenant con Supabase & RLS',
        issuer: 'DB Academy',
        issuedAt: 'Feb 2026',
        credentialCode: 'DBA-SEC-2026-0194',
        track: 'Cloud Security',
        verificationUrl: 'https://dbacademy.dev/certificados/DBA-SEC-2026-0194',
      },
    ],
    skills: [
      {
        category: 'Bases de Datos',
        items: ['PostgreSQL', 'PostGIS', 'Supabase', 'Redis', 'SQLite'],
      },
      {
        category: 'Lenguajes & Backend',
        items: ['SQL (PL/pgSQL)', 'TypeScript', 'Python', 'Next.js', 'Node.js'],
      },
      {
        category: 'Observabilidad & Cloud',
        items: ['EXPLAIN ANALYZE', 'pg_stat_statements', 'Docker', 'Terraform', 'CI/CD'],
      },
    ],
  },
  {
    profile: {
      id: 'sample-mateo',
      user_uid: 'sample-uid-2',
      slug: 'mateo-guzman',
      full_name: 'Mateo Guzmán',
      headline: 'Full-Stack Developer & Especialista en APIs',
      bio: 'Construyo aplicaciones web resilientes con TypeScript, Next.js y modelado relacional estricto. Apasionado por interfaces rápidas, accesibles y contratos de datos verificables de extremo a extremo.',
      location: 'Santiago, RD',
      email_public: 'mateo@guzman.codes',
      phone_public: null,
      website_url: 'https://guzman.codes',
      profile_image_url: null,
      profile_image_source: 'none',
      cover_image_url: null,
      is_public: true,
      status: 'active',
      created_at: '2026-04-02T10:00:00Z',
      updated_at: '2026-11-10T11:20:00Z',
    },
    cohort: 'Grupo 2026-I · Matrícula DBA-317',
    specialty: 'Full-Stack & Backend Systems',
    availability: 'Abierto a proyectos de producto',
    projects: [
      {
        id: 'proj-billing',
        title: 'FacturFlow — Motor de Facturación Electrónica',
        category: 'Full-Stack SaaS',
        year: '2026',
        summary:
          'Sistema de emisión y validación de comprobantes fiscales con cola transaccional garantizada mediante SKIP LOCKED.',
        architecture:
          'Next.js App Router, workers idempotentes sobre PostgreSQL y firma criptográfica en servidor.',
        metrics: '18,500 comprobantes procesados mensualmente con cero duplicados',
        stack: ['Next.js 16', 'PostgreSQL', 'Firebase Auth', 'Tailwind CSS'],
        image: coverStudioImg,
        featured: true,
      },
      {
        id: 'proj-docs',
        title: 'API Contract Explorer',
        category: 'Developer Tooling',
        year: '2025',
        summary:
          'Generador visual de esquemas OpenAPI y pruebas de regresión automáticas contra entornos staging.',
        architecture: 'CLI en Node.js + interfaz de inspección en React.',
        metrics: 'Ahorro de 6 horas semanales por escuadrón en QA de contratos',
        stack: ['TypeScript', 'OpenAPI', 'React 19', 'PostgreSQL'],
      },
    ],
    experiences: [
      {
        id: 'exp-m1',
        role: 'Software Engineer',
        company: 'Studio Norte Digital',
        period: '2023 — Presente',
        location: 'Santiago, RD',
        impact:
          'Arquitecté la plataforma de clientes y pagos recurrentes con autenticación federada y control de acceso por roles.',
      },
    ],
    certificates: [
      {
        id: 'cert-m1',
        title: 'Diseño de APIs Escalables & Transacciones ACID',
        issuer: 'DB Academy',
        issuedAt: 'Sep 2026',
        credentialCode: 'DBA-API-2026-0731',
        track: 'Backend Architecture',
        verificationUrl: 'https://dbacademy.dev/certificados/DBA-API-2026-0731',
      },
      {
        id: 'cert-m2',
        title: 'PostgreSQL para Aplicaciones Modernas',
        issuer: 'DB Academy',
        issuedAt: 'May 2026',
        credentialCode: 'DBA-PG-2026-0308',
        track: 'Core Databases',
        verificationUrl: 'https://dbacademy.dev/certificados/DBA-PG-2026-0308',
      },
    ],
    skills: [
      {
        category: 'Frontend & UI',
        items: ['React 19', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Accesibilidad WCAG'],
      },
      {
        category: 'Backend & Datos',
        items: ['PostgreSQL', 'Supabase', 'Node.js', 'REST / JSON-RPC', 'Firebase Auth'],
      },
    ],
  },
  {
    profile: {
      id: 'sample-valeria',
      user_uid: 'sample-uid-3',
      slug: 'valeria-ramirez',
      full_name: 'Valeria Ramírez',
      headline: 'Analytics Engineer & BI Architect',
      bio: 'Transformo datos crudos de negocio en modelos confiables y métricas auditables. Especializada en SQL analítico, dbt, gobernanza de datos y visualización ejecutiva.',
      location: 'Madrid / Remoto',
      email_public: 'valeria.ramirez@dbacademy.dev',
      phone_public: null,
      website_url: 'https://valeriaramirez.io',
      profile_image_url: null,
      profile_image_source: 'none',
      cover_image_url: null,
      is_public: true,
      status: 'active',
      created_at: '2026-02-15T10:00:00Z',
      updated_at: '2026-11-22T09:15:00Z',
    },
    cohort: 'Grupo 2025-IV · Matrícula DBA-204',
    specialty: 'Analytics Engineering',
    availability: 'Consultoría & Roles Lead',
    projects: [
      {
        id: 'proj-metrics',
        title: 'Semantic Layer para Métricas de Retención',
        category: 'Analytics Engineering',
        year: '2026',
        summary:
          'Capa semántica unificada de cohortes, LTV y churn sobre modelo estrella en PostgreSQL y dbt Core.',
        architecture:
          '38 modelos testeados automáticamente con pruebas de unicidad, frescura e integridad referencial.',
        metrics: '100% de consistencia entre Finanzas, Producto y Dirección',
        stack: ['dbt Core', 'PostgreSQL', 'Window Functions', 'Python'],
        image: projectDataImg,
        featured: true,
      },
    ],
    experiences: [
      {
        id: 'exp-v1',
        role: 'Lead Analytics Engineer',
        company: 'Aurea Commerce',
        period: '2023 — Presente',
        location: 'Remoto',
        impact:
          'Consolidé 11 fuentes operativas en un almacén único auditado diariamente.',
      },
    ],
    certificates: [
      {
        id: 'cert-v1',
        title: 'SQL Analítico Avanzado & Window Functions',
        issuer: 'DB Academy',
        issuedAt: 'Ago 2026',
        credentialCode: 'DBA-SQL-2026-0552',
        track: 'Analytics',
        verificationUrl: 'https://dbacademy.dev/certificados/DBA-SQL-2026-0552',
      },
    ],
    skills: [
      {
        category: 'Analítica & Modelado',
        items: ['SQL Analítico', 'dbt Core', 'Modelado Estrella', 'Data Quality'],
      },
      {
        category: 'Plataforma',
        items: ['PostgreSQL', 'BigQuery', 'Python', 'Git'],
      },
    ],
  },
];
