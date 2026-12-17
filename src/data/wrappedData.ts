import { assetUrl } from '../utils/asset';

export interface PaperItem {
  id: string;
  title: string;
  journal: string;
  month: string;
}

export interface GrantItem {
  id: string;
  title: string;
  funder: string;
  amount: string;
  status: 'Ganado' | 'En evaluación' | 'Postulado';
  pillar: string;
}

export interface CoreItem {
  id: string;
  name: string;
  subtitle: string;
  status: 'cerrado' | 'abierto';
  progress: number;
  highlight: string;
  lead: string;
}

export type MemberMotif =
  | 'fellowship'
  | 'dream-msc'
  | 'love'
  | 'thesis'
  | 'hydro'
  | 'honor'
  | 'diplomacy'
  | 'teaching'
  | 'welcome'
  | 'phd';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  badge: string;
  motif: MemberMotif;
  topMetricLabel: string;
  topMetricValue: string;
  headlineAchievement: string;
  mainAchievement: string;
  stats: { label: string; value: string }[];
  accentColor: string;
}

export const WRAPPED_DATA = {
  year: 2026,
  labName: 'InnovaLab',
  tagline: 'Datos, ciencia e impacto territorial desde el Perú hacia el mundo',
  pillars: [
    { num: '01', label: 'Análisis Espacial' },
    { num: '02', label: 'Evidencia para el Cambio' },
    { num: '03', label: 'Ciencia de Datos' },
    { num: '04', label: 'IA en Salud' },
  ],
  impact: {
    districts: 12,
    kmTraveled: '4,820',
    genomes: 450,
    ruralClinics: 3,
    campusGraduates: 120,
    workshops: 18,
  },
  personality: {
    title: 'Cazadores de Grants',
    code: 'GRANT · LAB',
    description:
      'Nuestro ADN 2026: rastrear convocatorias globales, armar propuestas hasta medianoche y enviar grants sin rendirse.',
    traits: ['Búsqueda de Grants', 'Propuestas', 'Persistencia', 'Deadlines'],
  },
  papers: {
    total: 13,
    coauthors: 46,
    citations: 312,
    topJournal: 'Nature Communications',
    featured: [
      {
        id: 'p1',
        title: 'The mysterious presence of drones: a reflexive approach to the use of digital visual methods in environmental research',
        journal: 'Tapuya: Latin American Science, Technology and Society',
        month: 'Dic 2026',
      },
      {
        id: 'p2',
        title: 'Comparing watershed-based spatial units and administrative boundaries for malaria prediction in the Peruvian Amazon',
        journal: 'PLOS Global Public Health',
        month: 'Nov 2026',
      },
      {
        id: 'p3',
        title: 'A low-cost environmental monitoring framework for climate-sensitive disease surveillance in the Peruvian Amazon',
        journal: 'Scientific Reports',
        month: 'Oct 2026',
      },
      {
        id: 'p4',
        title: 'land4health: Remote Sensing Metrics for Spatial Health Analysis',
        journal: 'CRAN R Package',
        month: 'Oct 2026',
      },
      {
        id: 'p5',
        title: 'Assessing progress towards the elimination of mother-to-child transmission of syphilis in Peru: A national retrospective analysis',
        journal: 'PLOS Global Public Health',
        month: 'Ago 2026',
      },
      {
        id: 'p6',
        title: 'Associations between weather and Plasmodium vivax malaria in an Amazonian elimination setting: a distributed lag analysis from 2017 to 2024',
        journal: 'Malaria Journal',
        month: 'Jun 2026',
      },
      {
        id: 'p7',
        title: 'Association of mortality and combined oxidative capacity of ozone and nitrogen dioxide',
        journal: 'Nature Sustainability',
        month: 'Jun 2026',
      },
      {
        id: 'p8',
        title: 'Investigating antibody cross-reactivity and transmission dynamics of alphaviruses and flaviviruses using a multiplex serological assay',
        journal: 'Nature Communications',
        month: 'Abr 2026',
      },
      {
        id: 'p9',
        title: 'Ethical considerations related to drone use for environment and health research: a scoping review',
        journal: 'Royal Society Open Science',
        month: 'Feb 2026',
      },
      {
        id: 'p10',
        title: 'Drone-based geospatial prediction modeling identifies Fasciola hepatica infection risk in the Cusco Highlands of Peru',
        journal: 'Infectious Diseases of Poverty',
        month: 'Feb 2026',
      },
      {
        id: 'p11',
        title: 'Genomic epidemiology of SARS-CoV-2 in Peru from 2020 to 2024',
        journal: 'Communications Medicine',
        month: 'Ene 2026',
      },
      {
        id: 'p12',
        title: 'Data Resource Profile: Climate and Enteric Diseases Research Project (ClimED)',
        journal: 'International Journal of Epidemiology',
        month: 'Ene 2026',
      },
    ] as PaperItem[],
  },
  grants: {
    applied: 25,
    won: 2,
    inReview: 8,
    successRate: 8.0,
    totalFunding: '$1.85M',
    fundingSublabel: 'USD captados en 2026',
    featuredWon: [
      {
        id: 'g1',
        title: 'Climate-Resilient Health Observatory in Amazonia',
        funder: 'Gates Foundation',
        amount: '',
        status: 'Ganado',
        pillar: 'Análisis Espacial',
      },
      {
        id: 'g2',
        title: 'Collaborative Global Health Data Science Initiative',
        funder: 'Stanford University',
        amount: '',
        status: 'Ganado',
        pillar: 'IA en Salud',
      },
    ] as GrantItem[],
  },
  coreDesign: {
    title: 'Core Diseño',
    badge: 'Nuevo Core Desbloqueado',
    members: [
      { id: 'gaby', name: 'Gaby', photo: assetUrl('team/gaby.avif'), color: '#f472b6' },
      { id: 'dill', name: 'Dill', photo: assetUrl('team/dill.avif'), color: '#38bdf8' },
      { id: 'josue', name: 'Josué', photo: assetUrl('team/josue.avif'), color: '#fbbf24' },
    ],
  },
  threeGabriels: {
    badge: 'Logro desbloqueado',
    headline: 'Tuvimos 3 Gabrieles simultáneamente',
    // Fotos temporales: Gabriel 1 (Gabriel), Gabriel 2 (Bryan), Gabriel 3 (Dillman)
    photos: [
      { id: 'g-1', label: 'Gabriel 1', caption: 'Gabriel', photo: assetUrl('team/gabriel.avif'), color: '#2dd4bf' },
      { id: 'g-2', label: 'Gabriel 2', caption: 'Bryan', photo: assetUrl('team/bryan.avif'), color: '#fb923c' },
      { id: 'g-3', label: 'Gabriel 3', caption: 'Dillman', photo: assetUrl('team/dill.avif'), color: '#818cf8' },
    ],
  },
  cores: {
    closedCount: 5,
    openCount: 4,
    closed: [
      {
        id: 'c1',
        name: 'Core AmazoníaGeo',
        subtitle: 'Atlas geoespacial de riesgo climático y acceso a salud',
        status: 'cerrado',
        progress: 100,
        highlight: '12 distritos mapeados · 100% entregado',
        lead: 'Dra. Camila Mendoza',
      },
      {
        id: 'c2',
        name: 'Core DengueAlert v1',
        subtitle: 'Motor predictivo de brotes a 4 semanas en Loreto y Ucayali',
        status: 'cerrado',
        progress: 100,
        highlight: '4 redes de salud integradas',
        lead: 'Ing. Mateo Quispe',
      },
      {
        id: 'c3',
        name: 'Core EpiGenoma 25',
        subtitle: 'Pipeline bioinformático automatizado de secuenciación',
        status: 'cerrado',
        progress: 100,
        highlight: '450 genomas analizados en tiempo récord',
        lead: 'MSc. Diego Rojas',
      },
      {
        id: 'c4',
        name: 'Core AguaLimpia Data',
        subtitle: 'Observatorio abierto de calidad hídrica comunitaria',
        status: 'cerrado',
        progress: 100,
        highlight: 'Repositorio Open Data publicado',
        lead: 'Dra. Lucía Paredes',
      },
      {
        id: 'c5',
        name: 'Core Campus Cohorte I',
        subtitle: 'Programa intensivo de Ciencia de Datos en Salud',
        status: 'cerrado',
        progress: 100,
        highlight: '120 investigadores certificados',
        lead: 'Dr. Andrés Salcedo',
      },
    ] as CoreItem[],
    open: [
      {
        id: 'o1',
        name: 'Core IA Diagnóstica Rural',
        subtitle: 'Modelos edge-AI offline para microscopía en postas médicas',
        status: 'abierto',
        progress: 68,
        highlight: 'En validación clínica en 3 postas',
        lead: 'Ing. Valeria Huamán',
      },
      {
        id: 'o2',
        name: 'Core OneHealth Frontera',
        subtitle: 'Imágenes satelitales + movilidad humana en triple frontera',
        status: 'abierto',
        progress: 54,
        highlight: 'Campaña de campo Q1–Q2 2027',
        lead: 'Dra. Camila Mendoza',
      },
      {
        id: 'o3',
        name: 'Core DataLake Salud-Perú',
        subtitle: 'Infraestructura interoperable FHIR + capas GIS nacionales',
        status: 'abierto',
        progress: 42,
        highlight: 'Arquitectura cloud en despliegue',
        lead: 'Ing. Mateo Quispe',
      },
      {
        id: 'o4',
        name: 'Core Resiliencia Climática',
        subtitle: 'Gemelo digital de olas de calor y expansión vectorial',
        status: 'abierto',
        progress: 30,
        highlight: 'Consorcio internacional activo',
        lead: 'Dra. Lucía Paredes',
      },
    ] as CoreItem[],
  },
  team: [
    {
      id: 'gabriel',
      name: 'Gabriel',
      role: 'Bellagio Center Residency',
      photo: assetUrl('team/gabriel.avif'),
      badge: 'Fellow en Bellagio',
      motif: 'fellowship',
      topMetricLabel: 'Rockefeller Foundation · Italia',
      topMetricValue: 'Bellagio Fellow',
      headlineAchievement: 'FELLOW EN EL BELLAGIO CENTER RESIDENCY PROGRAM, ITALIA',
      mainAchievement:
        'Fue Fellow en el Bellagio Center Residency Program de la Rockefeller Foundation en Bellagio, Italia.',
      stats: [
        { label: 'Residencia', value: 'Italia' },
        { label: 'Fundación', value: 'Rockefeller' },
        { label: 'Logro', value: 'Fellow' },
      ],
      accentColor: '#2dd4bf',
    },
    {
      id: 'lucia',
      name: 'Lucía',
      role: 'Próxima Maestría',
      photo: assetUrl('team/lucia.avif'),
      badge: 'Rumbo a la Maestría',
      motif: 'dream-msc',
      topMetricLabel: 'Meta académica 2026',
      topMetricValue: 'Programa Ideal',
      headlineAchievement: 'ENCONTRÓ EL PROGRAMA DE SUS SUEÑOS PARA UNA MAESTRÍA',
      mainAchievement:
        'Encontró el programa de sus sueños para cursar su maestría.',
      stats: [
        { label: 'Etapa', value: 'Maestría' },
        { label: 'Estado', value: 'Elegido' },
        { label: 'Año', value: '2026' },
      ],
      accentColor: '#c084fc',
    },
    {
      id: 'penny',
      name: 'Penny',
      role: 'Investigadora InnovaLab',
      photo: assetUrl('team/penny.avif'),
      badge: 'Recién Casada & 1er Paper',
      motif: 'love',
      topMetricLabel: 'Doble celebración 2026',
      topMetricValue: 'Boda & 1er Paper',
      headlineAchievement: 'SE CASÓ CON FERNANDO Y PUBLICÓ POR PRIMERA VEZ CON EL LAB',
      mainAchievement:
        'Se casó con Fernando y publicó por primera vez con el laboratorio.',
      stats: [
        { label: 'Boda', value: 'Fernando' },
        { label: 'Publicación', value: '1ra' },
        { label: 'Equipo', value: 'InnovaLab' },
      ],
      accentColor: '#f472b6',
    },
    {
      id: 'bryan',
      name: 'Bryan',
      role: 'Investigador InnovaLab',
      photo: assetUrl('team/bryan.avif'),
      badge: 'Libre de 2 Tesis',
      motif: 'thesis',
      topMetricLabel: 'Misión cumplida en 2026',
      topMetricValue: '2 Tesis',
      headlineAchievement: 'SE LIBERÓ DE SUS DOS TESIS',
      mainAchievement:
        'Se liberó de sus dos tesis con éxito este año.',
      stats: [
        { label: 'Tesis', value: '2' },
        { label: 'Estado', value: '¡Libre!' },
        { label: 'Año', value: '2026' },
      ],
      accentColor: '#fb923c',
    },
    {
      id: 'yoma',
      name: 'Yoma',
      role: 'Investigadora & Maestranda',
      photo: assetUrl('team/yoma.avif'),
      badge: 'Congreso & Maestría',
      motif: 'dream-msc',
      topMetricLabel: 'Doble salto internacional',
      topMetricValue: 'Congreso + MSc',
      headlineAchievement: 'PRIMER CONGRESO INTERNACIONAL Y COMIENZO DE MAESTRÍA',
      mainAchievement:
        'Participó en su primer congreso internacional y comenzó la maestría.',
      stats: [
        { label: 'Congreso', value: '1ro Intl.' },
        { label: 'Posgrado', value: 'Maestría' },
        { label: 'Impulso', value: '100%' },
      ],
      accentColor: '#38bdf8',
    },
    {
      id: 'anthony',
      name: 'Anthony',
      role: 'Investigador & Desarrollador',
      photo: assetUrl('team/anthony.avif'),
      badge: 'Open Source & Paper',
      motif: 'hydro',
      topMetricLabel: 'Paquete & Publicación',
      topMetricValue: 'land4health',
      headlineAchievement: 'PUBLICÓ EL PAQUETE LAND4HEALTH Y EL PAPER DE HYDROBASINS',
      mainAchievement:
        'Publicó el paquete land4health y el paper de HydroBASINS.',
      stats: [
        { label: 'Paquete', value: 'land4health' },
        { label: 'Paper', value: 'HydroBASINS' },
        { label: 'Código', value: 'Open' },
      ],
      accentColor: '#4ade80',
    },
    {
      id: 'gaby',
      name: 'Gaby',
      role: 'Ciencias Sociales',
      photo: assetUrl('team/gaby.avif'),
      badge: 'Primer Puesto',
      motif: 'honor',
      topMetricLabel: 'Reconocimiento Académico',
      topMetricValue: '1er Puesto',
      headlineAchievement: 'RECONOCIDA COMO PRIMER PUESTO DE CIENCIAS SOCIALES',
      mainAchievement:
        'Fue reconocida como primer puesto de Ciencias Sociales.',
      stats: [
        { label: 'Puesto', value: '#1' },
        { label: 'Área', value: 'CC.SS.' },
        { label: 'Mérito', value: 'Honor' },
      ],
      accentColor: '#facc15',
    },
    {
      id: 'josue',
      name: 'Josué',
      role: 'Egresado 2026',
      photo: assetUrl('team/josue.avif'),
      badge: 'Carrera Concluida',
      motif: 'thesis',
      topMetricLabel: 'Meta universitaria',
      topMetricValue: '¡Graduado!',
      headlineAchievement: 'ACABÓ LA CARRERA ESTE 2026',
      mainAchievement:
        'Culminó exitosamente toda su carrera universitaria.',
      stats: [
        { label: 'Carrera', value: '100%' },
        { label: 'Etapa', value: 'Egresado' },
        { label: 'Año', value: '2026' },
      ],
      accentColor: '#fb7185',
    },
    {
      id: 'cams',
      name: 'Cams',
      role: 'Egresada & Internado',
      photo: assetUrl('team/cams.avif'),
      badge: 'Carrera + Internado',
      motif: 'thesis',
      topMetricLabel: 'Doble meta cumplida',
      topMetricValue: '2 / 2',
      headlineAchievement: 'ACABÓ LA CARRERA Y SU INTERNADO',
      mainAchievement:
        'Acabó la carrera universitaria y culminó su internado.',
      stats: [
        { label: 'Carrera', value: 'Lista' },
        { label: 'Internado', value: 'Listo' },
        { label: 'Esfuerzo', value: '100%' },
      ],
      accentColor: '#a3e635',
    },
    {
      id: 'dill',
      name: 'Dill',
      role: 'Magíster 2026',
      photo: assetUrl('team/dill.avif'),
      badge: 'Tesis de Maestría',
      motif: 'dream-msc',
      topMetricLabel: 'Grado académico',
      topMetricValue: 'Magíster',
      headlineAchievement: 'SUSTENTÓ SU TESIS DE MAESTRÍA',
      mainAchievement:
        'Sustentó con éxito su tesis de maestría.',
      stats: [
        { label: 'Tesis', value: 'Maestría' },
        { label: 'Estado', value: 'Sustentada' },
        { label: 'Año', value: '2026' },
      ],
      accentColor: '#818cf8',
    },
    {
      id: 'james',
      name: 'James',
      role: 'Calidad de Datos',
      photo: assetUrl('team/james.avif'),
      badge: 'Guardián del Dato',
      motif: 'hydro',
      topMetricLabel: 'Cobertura de monitoreo',
      topMetricValue: '100% Estaciones',
      headlineAchievement: 'CONTRIBUYÓ CON LA CALIDAD DE DATOS DE TODAS LAS ESTACIONES',
      mainAchievement:
        'Contribuyó decisivamente con la calidad de los datos de todas las estaciones.',
      stats: [
        { label: 'Estaciones', value: 'Todas' },
        { label: 'Calidad', value: 'QA/QC' },
        { label: 'Impacto', value: 'Clave' },
      ],
      accentColor: '#22d3ee',
    },
    {
      id: 'jl',
      name: 'JL',
      role: 'Investigador InnovaLab',
      photo: assetUrl('team/jl.avif'),
      badge: 'Recién Casado',
      motif: 'love',
      topMetricLabel: 'Hito de vida 2026',
      topMetricValue: 'JL & Judith',
      headlineAchievement: 'SE CASÓ CON JUDITH EN 2026',
      mainAchievement:
        'Se casó con Judith — ¡celebrando este nuevo capítulo en el laboratorio!',
      stats: [
        { label: 'Pareja', value: 'Judith' },
        { label: 'Capítulo', value: 'Nuevo' },
        { label: 'Año', value: '2026' },
      ],
      accentColor: '#60a5fa',
    },
    {
      id: 'kao',
      name: 'Kao',
      role: 'Bachiller & Diplomacia',
      photo: assetUrl('team/kao.avif'),
      badge: 'Rumbo a la Diplomacia',
      motif: 'diplomacy',
      topMetricLabel: 'Grado y nueva meta',
      topMetricValue: 'Bachiller',
      headlineAchievement: 'OBTUVO GRADO DE BACHILLER Y SE PREPARA PARA LA ACADEMIA DIPLOMÁTICA',
      mainAchievement:
        'Obtuvo su grado de bachiller y comenzó a prepararse para la Academia Diplomática.',
      stats: [
        { label: 'Grado', value: 'Bachiller' },
        { label: 'Meta', value: 'Diplomacia' },
        { label: 'Enfoque', value: '100%' },
      ],
      accentColor: '#e879f9',
    },
    {
      id: 'oscar',
      name: 'Óscar',
      role: 'Ciencia Política · UNMSM',
      photo: assetUrl('team/oscar.avif'),
      badge: 'Cátedra de Posgrado',
      motif: 'teaching',
      topMetricLabel: 'Universidad Nacional Mayor de San Marcos',
      topMetricValue: 'Posgrado',
      headlineAchievement: 'ASUMIÓ ASISTENCIA DE CÁTEDRA EN POSGRADO EN CIENCIA POLÍTICA EN SAN MARCOS',
      mainAchievement:
        'Asumió el cargo de asistencia de cátedra en un curso de posgrado en Ciencia Política en San Marcos.',
      stats: [
        { label: 'Nivel', value: 'Posgrado' },
        { label: 'Casa', value: 'San Marcos' },
        { label: 'Área', value: 'Ciencia Pol.' },
      ],
      accentColor: '#fbbf24',
    },
    {
      id: 'yando',
      name: 'Yando',
      role: 'Internado Culminado',
      photo: assetUrl('team/yando.avif'),
      badge: '¡Internado Completo!',
      motif: 'thesis',
      topMetricLabel: 'Logro clínico & profesional',
      topMetricValue: '¡Listo!',
      headlineAchievement: 'ACABÓ EL INTERNADO!!',
      mainAchievement:
        'Acabó el internado con toda la energía.',
      stats: [
        { label: 'Internado', value: '100%' },
        { label: 'Guardias', value: 'Superadas' },
        { label: 'Año', value: '2026' },
      ],
      accentColor: '#34d399',
    },
    {
      id: 'humberto',
      name: 'Humberto',
      role: 'Nuevo Integrante',
      photo: assetUrl('team/humberto.avif'),
      badge: 'Bienvenido al Lab',
      motif: 'welcome',
      topMetricLabel: 'Nueva incorporación',
      topMetricValue: 'InnovaLab',
      headlineAchievement: 'ENTRÓ AL LAB PARA SUMAR EN INNOVALAB',
      mainAchievement:
        'Entró al laboratorio este 2026 para construir nuevos proyectos juntos.',
      stats: [
        { label: 'Ingreso', value: '2026' },
        { label: 'Equipo', value: 'InnovaLab' },
        { label: 'Energía', value: '100%' },
      ],
      accentColor: '#f87171',
    },
    {
      id: 'edson',
      name: 'Edson',
      role: 'Estudiante Doctoral',
      photo: assetUrl('team/nuek.avif'),
      badge: 'Inicio del Doctorado',
      motif: 'phd',
      topMetricLabel: 'Nuevo nivel académico',
      topMetricValue: 'PhD',
      headlineAchievement: 'EMPEZÓ EL DOCTORADO EN 2026',
      mainAchievement:
        'Empezó su camino doctoral este año.',
      stats: [
        { label: 'Grado', value: 'Doctorado' },
        { label: 'Etapa', value: 'Inicio' },
        { label: 'Rigor', value: '100%' },
      ],
      accentColor: '#a78bfa',
    },
    {
      id: 'luchito',
      name: 'Luchito',
      role: 'Candidato Doctoral',
      photo: assetUrl('team/luchito.avif'),
      badge: 'Candidatura Doctoral',
      motif: 'phd',
      topMetricLabel: 'Hito doctoral superado',
      topMetricValue: 'PhD Cand.',
      headlineAchievement: 'APROBÓ SU EXAMEN DE CANDIDATURA DOCTORAL',
      mainAchievement:
        'Aprobó su examen de candidatura doctoral.',
      stats: [
        { label: 'Examen', value: 'Aprobado' },
        { label: 'Nivel', value: 'Candidato' },
        { label: 'Grado', value: 'PhD' },
      ],
      accentColor: '#f59e0b',
    },
  ] as TeamMember[],
};
