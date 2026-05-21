import { db, resourcesTable, newsTable, researchTable, trainingTable, modulesTable, lessonsTable } from "@workspace/db";

async function seed() {
  console.log("Seeding database...");

  // Resources
  await db.insert(resourcesTable).values([
    {
      title: "Universal Design for Learning in African Classrooms",
      description: "A comprehensive guide for educators on applying UDL principles in diverse African classroom settings, including multi-grade and resource-constrained environments.",
      category: "Teaching Guide",
      language: "English",
      country: "Kenya",
      featured: true,
      downloadCount: 342,
      tags: ["UDL", "classroom", "disability"],
    },
    {
      title: "Guide de l'Éducation Inclusive en Afrique Subsaharienne",
      description: "Un guide pratique pour les enseignants et les responsables pédagogiques sur la mise en œuvre de l'éducation inclusive dans les pays francophones d'Afrique.",
      category: "Teaching Guide",
      language: "French",
      country: "DRC",
      featured: true,
      downloadCount: 189,
      tags: ["francophone", "inclusive", "pratique"],
    },
    {
      title: "National Policy Framework for Inclusive Education",
      description: "A model policy brief for governments and ministries of education seeking to develop or reform their inclusive education policies in line with the CRPD and SDG 4.",
      category: "Policy Brief",
      language: "English",
      country: "Uganda",
      featured: true,
      downloadCount: 521,
      tags: ["policy", "CRPD", "SDG4"],
    },
    {
      title: "Assessment Tools for Children with Visual Impairments",
      description: "Standardized assessment instruments adapted for children with visual impairments, including braille and tactile formats.",
      category: "Assessment Tool",
      language: "English",
      country: "Ethiopia",
      featured: false,
      downloadCount: 98,
      tags: ["visual impairment", "assessment", "braille"],
    },
    {
      title: "Curriculum Framework for Deaf and Hard of Hearing Learners",
      description: "A curriculum adaptation framework for learners who are deaf or hard of hearing, incorporating sign language as a medium of instruction.",
      category: "Curriculum Framework",
      language: "English",
      country: "Tanzania",
      featured: false,
      downloadCount: 276,
      tags: ["deaf", "sign language", "curriculum"],
    },
    {
      title: "Cadre de formation des enseignants pour l'éducation inclusive",
      description: "Un cadre complet de formation initiale et continue des enseignants sur l'éducation inclusive au Rwanda.",
      category: "Training Material",
      language: "French",
      country: "Rwanda",
      featured: false,
      downloadCount: 143,
      tags: ["formation", "enseignants", "Rwanda"],
    },
    {
      title: "دليل التعليم الشامل للمعلمين في السودان",
      description: "دليل عملي شامل للمعلمين حول تطبيق مبادئ التعليم الجامع في الفصول الدراسية السودانية.",
      category: "Teaching Guide",
      language: "Arabic",
      country: "Sudan",
      featured: false,
      downloadCount: 67,
      tags: ["arabic", "sudan", "inclusive"],
    },
    {
      title: "Makala ya Elimu Jumuishi kwa Walimu",
      description: "Mwongozo wa vitendo kwa walimu kuhusu jinsi ya kujumuisha wanafunzi wenye ulemavu katika darasa la kawaida.",
      category: "Teaching Guide",
      language: "Swahili",
      country: "Kenya",
      featured: false,
      downloadCount: 112,
      tags: ["swahili", "walimu", "ulemavu"],
    },
  ]).onConflictDoNothing();

  // News
  await db.insert(newsTable).values([
    {
      title: "IE Hub Africa Launches on Day of the African Child 2026",
      type: "news",
      summary: "LM International's Regional Hub Africa announces the official launch of the Inclusive Education Hub for Africa, a continental digital platform serving educators, policymakers and OPDs across 11 countries.",
      featured: true,
      publishedAt: new Date("2026-06-16T08:00:00Z"),
    },
    {
      title: "New Research: Barriers to Inclusive Education in East Africa",
      type: "news",
      summary: "A new multi-country study identifies key barriers preventing children with disabilities from accessing quality education in Kenya, Uganda and Tanzania, and recommends evidence-based solutions.",
      featured: false,
      publishedAt: new Date("2026-05-20T10:00:00Z"),
    },
    {
      title: "Kenya Ministry of Education Signs MOU with LM International",
      type: "news",
      summary: "The Ministry of Education in Kenya has signed a memorandum of understanding with LM International to advance inclusive education policy implementation across the country.",
      featured: false,
      publishedAt: new Date("2026-04-15T09:00:00Z"),
    },
    {
      title: "Continental Workshop on Inclusive Education Policy",
      type: "event",
      summary: "A two-day workshop bringing together policymakers from 11 African countries to discuss the implementation of disability-inclusive education policies aligned with the CRPD.",
      location: "Nairobi, Kenya",
      eventDate: "2026-07-14",
      featured: true,
      publishedAt: new Date("2026-06-01T08:00:00Z"),
    },
    {
      title: "Regional Training of Trainers Program",
      type: "event",
      summary: "An intensive 5-day training program for master trainers who will cascade inclusive education training to educators across East and Central Africa.",
      location: "Kigali, Rwanda",
      eventDate: "2026-08-10",
      featured: false,
      publishedAt: new Date("2026-06-10T08:00:00Z"),
    },
    {
      title: "International Day of Persons with Disabilities Symposium",
      type: "event",
      summary: "A hybrid symposium marking International Day of Persons with Disabilities, focusing on the theme 'Inclusive Education as a Human Right in Africa'.",
      location: "Addis Ababa, Ethiopia (Hybrid)",
      eventDate: "2026-12-03",
      featured: false,
      publishedAt: new Date("2026-09-01T08:00:00Z"),
    },
  ]).onConflictDoNothing();

  // Research
  await db.insert(researchTable).values([
    {
      title: "Mapping Inclusive Education Policy Frameworks in Sub-Saharan Africa",
      type: "research",
      abstract: "This research provides a comprehensive mapping of national inclusive education policy frameworks across 30 Sub-Saharan African countries, analyzing alignment with the CRPD, SDG 4, and the African Union's Agenda 2063.",
      authors: "Dr. Amina Hassan, Prof. James Ochieng, Dr. Marie Dupont",
      country: "Multi-country",
      publishedAt: new Date("2026-03-15T00:00:00Z"),
    },
    {
      title: "School Enrollment Rates for Children with Disabilities in East Africa: A Longitudinal Study",
      type: "research",
      abstract: "A five-year longitudinal study tracking school enrollment, retention and learning outcomes for children with disabilities across Kenya, Uganda, Tanzania and Rwanda.",
      authors: "LM International Research Unit",
      country: "East Africa",
      publishedAt: new Date("2025-11-30T00:00:00Z"),
    },
    {
      title: "Policy Brief: Financing Inclusive Education in Low-Income African Countries",
      type: "policy",
      abstract: "This policy brief examines funding mechanisms, international aid flows and domestic resource mobilization strategies for inclusive education in low-income African countries.",
      authors: "IE Hub Policy Working Group",
      country: "Africa",
      publishedAt: new Date("2026-01-20T00:00:00Z"),
    },
    {
      title: "Annual Report on Disability-Inclusive Education in the LM International Region",
      type: "report",
      abstract: "The annual report documenting progress, challenges and key achievements in advancing disability-inclusive education across LM International's 11 country offices in Africa during 2025.",
      authors: "LM International Regional Hub Africa",
      country: "Multi-country",
      publishedAt: new Date("2026-02-28T00:00:00Z"),
    },
  ]).onConflictDoNothing();

  // Training
  const trainingPrograms = await db.insert(trainingTable).values([
    {
      title: "Introduction to Inclusive Education: Foundations and Principles",
      description: "A self-paced foundational course on inclusive education for educators, community workers and parents. Covers the CRPD framework, UDL principles, and practical classroom strategies for welcoming all learners.",
      level: "Beginner",
      duration: "4 weeks",
      language: "English",
      enrollmentOpen: true,
      topics: ["CRPD", "UDL", "Classroom Strategies", "Disability Awareness"],
    },
    {
      title: "Formation des Enseignants à l'Éducation Inclusive",
      description: "Un programme de formation complet pour les enseignants francophones sur l'adaptation pédagogique, les aménagements raisonnables et la gestion de classes inclusives.",
      level: "Intermediate",
      duration: "6 weeks",
      language: "French",
      enrollmentOpen: true,
      topics: ["Pédagogie adaptée", "Aménagements", "Classe inclusive"],
    },
    {
      title: "Inclusive Education Policy Design and Implementation",
      description: "An advanced course for policymakers, ministry officials and senior educators on designing, implementing and monitoring inclusive education policies aligned with international frameworks.",
      level: "Advanced",
      duration: "8 weeks",
      language: "English",
      enrollmentOpen: false,
      topics: ["Policy Design", "CRPD", "SDG 4", "Monitoring & Evaluation"],
    },
    {
      title: "Supporting Learners with Visual Impairments",
      description: "Specialized training for educators and support staff working with learners who are blind or have low vision. Covers braille literacy, orientation and mobility, and assistive technology.",
      level: "Intermediate",
      duration: "5 weeks",
      language: "English",
      enrollmentOpen: true,
      topics: ["Visual Impairment", "Braille", "Assistive Technology", "Orientation & Mobility"],
    },
    {
      title: "تعليم الأطفال ذوي الإعاقة في البيئات العربية",
      description: "برنامج تدريبي مخصص للمعلمين والممارسين العاملين مع الأطفال ذوي الإعاقة في البيئات الناطقة بالعربية.",
      level: "Beginner",
      duration: "4 weeks",
      language: "Arabic",
      enrollmentOpen: true,
      topics: ["الإعاقة", "التعليم الجامع", "البيئة العربية"],
    },
  ]).returning();

  const introTrainingId = trainingPrograms[0].id;

  const modules = await db.insert(modulesTable).values([
    {
      trainingId: introTrainingId,
      title: "Module 1: Understanding Inclusive Education",
      description: "Core concepts and the transition from integration to inclusion.",
      order: 1,
    },
    {
      trainingId: introTrainingId,
      title: "Module 2: The CRPD and Legal Frameworks",
      description: "International and regional human rights instruments.",
      order: 2,
    },
    {
      trainingId: introTrainingId,
      title: "Module 3: Universal Design for Learning (UDL)",
      description: "Practical application of UDL in classroom settings.",
      order: 3,
    },
  ]).returning();

  await db.insert(lessonsTable).values([
    // Module 1
    {
      moduleId: modules[0].id,
      title: "Introduction to Inclusion",
      content: "Welcome to the first lesson...",
      videoUrl: "https://example.com/v1",
      order: 1,
    },
    {
      moduleId: modules[0].id,
      title: "Integration vs. Inclusion",
      content: "Understanding the key differences...",
      videoUrl: "https://example.com/v2",
      order: 2,
    },
    // Module 2
    {
      moduleId: modules[1].id,
      title: "Article 24 of the CRPD",
      content: "Deep dive into the right to education...",
      videoUrl: "https://example.com/v3",
      order: 1,
    },
    // Module 3
    {
      moduleId: modules[2].id,
      title: "Multiple Means of Representation",
      content: "How to present information in different ways...",
      videoUrl: "https://example.com/v4",
      order: 1,
    },
  ]);

  console.log("Seeding complete.");
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});
