import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "mental-health-platform",
    title: "Mental Health Consultation Platform",
    tagline: "Secure care delivery across booking, messaging, and live sessions.",
    image: "/images/Therapy.png",
    gallery: ["/images/Therapy.png"],
    summary:
      "An end-to-end consultation platform connecting patients and therapists through booking, messaging, video sessions, and dual dashboards.",
    overview:
      "Built as a multi-role healthcare product, this platform enables patients to discover therapists, book sessions, communicate securely, and attend video consultations—while therapists manage schedules, notes, and patient interactions from a dedicated workspace.",
    problem:
      "Mental health services often fragment across phone calls, spreadsheets, and disconnected chat tools. Clinics needed a unified system that protected sensitive data, reduced no-shows, and gave both patients and therapists clear operational workflows.",
    solution:
      "Designed a role-aware web application with booking orchestration, real-time messaging, video session lifecycle management, notification pipelines, and separate patient/therapist dashboards—prioritizing privacy, reliability, and calm UX.",
    features: [
      {
        title: "Smart Booking",
        description:
          "Availability-aware scheduling with conflict prevention, reminders, and status transitions.",
      },
      {
        title: "Secure Messaging",
        description:
          "Threaded conversations between patients and therapists with delivery state and audit-friendly history.",
      },
      {
        title: "Video Sessions",
        description:
          "Session rooms tied to appointments with join windows, presence indicators, and completion tracking.",
      },
      {
        title: "Notification Layer",
        description:
          "Email and in-app alerts for bookings, reminders, cancellations, and session updates.",
      },
      {
        title: "Patient Dashboard",
        description:
          "Upcoming sessions, therapist profiles, message center, and history in one calm interface.",
      },
      {
        title: "Therapist Dashboard",
        description:
          "Schedule board, patient context, session notes workflow, and operational overview.",
      },
    ],
    architecture: [
      "Next.js / React client with role-based route guards",
      "Node.js API layer for appointments, messaging, and session lifecycle",
      "PostgreSQL for relational clinical and scheduling data",
      "Socket.IO channel for live messaging and presence",
      "Background jobs for reminder and notification delivery",
      "Object storage for optional session artifacts and profile media",
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Socket.IO",
      "Nodemailer",
      "REST APIs",
    ],
    challenges: [
      "Modeling appointment state transitions without double-booking therapists.",
      "Keeping messaging responsive while preserving privacy constraints.",
      "Designing dual dashboards that feel distinct but share a coherent design system.",
      "Ensuring notification reliability for time-sensitive session reminders.",
    ],
    contributions: [
      "Owned core booking and dashboard UX flows for both patient and therapist roles.",
      "Implemented API contracts for appointments, messaging, and notification triggers.",
      "Structured reusable UI primitives for clinical workflows under accessibility constraints.",
      "Drove architecture discussions around realtime channels and reminder scheduling.",
    ],
    results: [
      "Unified consultation workflows into a single product surface.",
      "Reduced operational friction between booking, communication, and session delivery.",
      "Established a scalable foundation for multi-therapist clinic operations.",
    ],
    accent: "#06B6D4",
    year: "2026",
    category: "Healthcare Platform",
  },
  {
    slug: "hrms",
    title: "HRMS",
    tagline: "People operations from onboarding to payroll in one system.",
    image: "/images/HRMS.png",
    gallery: ["/images/HRMS.png"],
    summary:
      "A human resource management system covering employee records, attendance, payroll inputs, reporting, and admin controls.",
    overview:
      "Designed for growing organizations that need a single source of truth for employee data and day-to-day HR operations—without drowning teams in spreadsheets or disconnected tools.",
    problem:
      "HR teams were stitching together attendance sheets, payroll exports, and employee documents manually. Errors compounded at month-end, and managers lacked timely visibility into workforce metrics.",
    solution:
      "Built a modular HRMS with employee lifecycle management, attendance capture, payroll-ready data pipelines, role-based admin dashboards, and exportable operational reports.",
    features: [
      {
        title: "Employee Management",
        description:
          "Profiles, roles, departments, and document metadata with clear access boundaries.",
      },
      {
        title: "Attendance",
        description:
          "Daily check-in flows, leave tracking, and exception handling for managers.",
      },
      {
        title: "Payroll Inputs",
        description:
          "Structured compensation and attendance-derived inputs ready for payroll processing.",
      },
      {
        title: "Reports",
        description:
          "Operational reports for headcount, attendance trends, and department summaries.",
      },
      {
        title: "Admin Dashboard",
        description:
          "Central command surface for approvals, configuration, and workforce overview.",
      },
    ],
    architecture: [
      "React admin SPA with modular domain pages",
      "Node.js REST services for employees, attendance, and payroll inputs",
      "PostgreSQL schemas separating HR master data from transactional attendance",
      "Role-based authorization middleware for admin vs manager access",
      "Export pipelines for CSV/PDF operational reports",
      "Audit logging for sensitive HR mutations",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "REST APIs",
      "Material UI",
      "AWS",
    ],
    challenges: [
      "Balancing flexible org structures with strict authorization rules.",
      "Keeping attendance ingestion accurate across edge cases and late corrections.",
      "Making payroll-adjacent data trustworthy without becoming a full payroll engine.",
      "Designing admin density that remains usable on laptop screens.",
    ],
    contributions: [
      "Implemented employee and attendance modules with reusable table/filter patterns.",
      "Designed API boundaries between HR master data and transactional records.",
      "Built admin dashboard views focused on actionable workforce signals.",
      "Improved reporting flows for month-end operational handoff.",
    ],
    results: [
      "Centralized employee and attendance data for faster operational decisions.",
      "Reduced spreadsheet dependency for recurring HR workflows.",
      "Created a maintainable module structure for future HR expansions.",
    ],
    accent: "#6366F1",
    year: "2026",
    category: "Enterprise SaaS",
  },
  {
    slug: "lms",
    title: "Learning Management System",
    tagline: "Course delivery, assessments, and reporting for modern learning teams.",
    image: "/images/LMS.png",
    gallery: ["/images/LMS.png"],
    summary:
      "A production LMS platform for course management, assignments, assessments, and learner reporting—aligned with multi-year product experience.",
    overview:
      "Extended and optimized a learning platform used by organizations to deliver structured training. Focus areas included responsive UI, reusable components, API integrations, and reliability under continuous product iteration.",
    problem:
      "Learning organizations needed a platform that could scale course catalogs, keep assessments trustworthy, and give admins clear reporting—while remaining fast and accessible across devices.",
    solution:
      "Delivered feature work across course management, assignment workflows, assessment experiences, and reporting surfaces, with strong attention to component reuse, API integrity, and performance.",
    features: [
      {
        title: "Course Management",
        description:
          "Structured course authoring, modules, and learner enrollment flows.",
      },
      {
        title: "Assignments",
        description:
          "Submission workflows with status tracking and instructor review paths.",
      },
      {
        title: "Assessments",
        description:
          "Quiz and evaluation experiences designed for clarity and reliability.",
      },
      {
        title: "Reporting",
        description:
          "Progress and completion insights for admins and learning stakeholders.",
      },
      {
        title: "Responsive UI",
        description:
          "Consistent learning experiences across desktop and mobile viewports.",
      },
    ],
    architecture: [
      "React frontend with shared design system components",
      "REST APIs bridging learner, instructor, and admin domains",
      "SQL-backed course, enrollment, and assessment persistence",
      "Stored procedures for performance-sensitive reporting queries",
      "Role-aware navigation for learners, instructors, and admins",
      "Continuous delivery through Agile sprint cycles",
    ],
    techStack: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "SQL",
      "Material UI",
      "REST APIs",
      "AWS",
    ],
    challenges: [
      "Maintaining UX consistency while shipping frequent product enhancements.",
      "Keeping assessment and reporting data performant as catalogs grew.",
      "Refactoring legacy UI into reusable components without regressions.",
      "Coordinating tightly with architects, QA, and product owners under sprint pressure.",
    ],
    contributions: [
      "Implemented and optimized UI components across core LMS learner and admin paths.",
      "Built and refined REST integrations and SQL-backed data flows.",
      "Refactored reusable components to improve maintainability and performance.",
      "Diagnosed production issues and shipped stability improvements.",
      "Participated in architectural discussions for scalability and reliability.",
    ],
    results: [
      "Improved responsiveness and accessibility of key learning workflows.",
      "Reduced downtime impact through faster diagnosis and targeted fixes.",
      "Strengthened the component foundation for ongoing LMS feature velocity.",
    ],
    accent: "#8B5CF6",
    year: "2021–2026",
    category: "EdTech Platform",
  },
  {
    slug: "realtime-notifications",
    title: "Real-time Notification System",
    tagline: "Socket-driven alerts with email, scheduling, and reminder orchestration.",
    image: "/images/Notification.png",
    gallery: ["/images/Notification.png"],
    summary:
      "A notification subsystem combining Socket.IO realtime events, email delivery, scheduling, and reminder workflows for product-critical moments.",
    overview:
      "Built to keep users informed across in-app and email channels. The system coordinates event producers, delivery preferences, scheduled reminders, and fan-out to connected clients with clear failure handling.",
    problem:
      "Product events were easy to miss when notifications were inconsistent, delayed, or siloed by channel. Teams needed a unified approach for realtime UI updates and reliable scheduled outreach.",
    solution:
      "Implemented a layered notification architecture: event ingestion, preference-aware routing, Socket.IO fan-out for online users, email fallback/out-of-band delivery, and a scheduler for reminders.",
    features: [
      {
        title: "Socket.IO Fan-out",
        description:
          "Low-latency in-app notifications for connected clients with room/user targeting.",
      },
      {
        title: "Email Delivery",
        description:
          "Transactional email paths for critical updates and offline users.",
      },
      {
        title: "Scheduling",
        description:
          "Time-based job orchestration for deferred notifications and digests.",
      },
      {
        title: "Reminder System",
        description:
          "Appointment and task reminders with cancellation and reschedule awareness.",
      },
    ],
    architecture: [
      "Event bus / service layer emitting typed notification intents",
      "Socket.IO gateway for authenticated realtime delivery",
      "Email provider integration via Nodemailer-style transport",
      "Scheduler workers for reminders and retry queues",
      "Preference store controlling channel and quiet-hour rules",
      "Observability hooks for delivery success and failure rates",
    ],
    techStack: [
      "Node.js",
      "Socket.IO",
      "Nodemailer",
      "TypeScript",
      "Redis-style queues",
      "REST APIs",
      "PostgreSQL",
    ],
    challenges: [
      "Avoiding duplicate notifications across realtime and email channels.",
      "Handling reconnect storms without flooding clients.",
      "Making reminder cancellation consistent when underlying events change.",
      "Designing clear retry semantics for transient email failures.",
    ],
    contributions: [
      "Designed notification intent models and delivery routing rules.",
      "Implemented Socket.IO channels for targeted user/room broadcasts.",
      "Built scheduling and reminder flows for time-sensitive product events.",
      "Added operational visibility into delivery outcomes for debugging.",
    ],
    results: [
      "Improved user responsiveness to time-critical product events.",
      "Unified realtime and email channels under one orchestration model.",
      "Created a reusable notification foundation for multiple product surfaces.",
    ],
    accent: "#22D3EE",
    year: "2026",
    category: "Infrastructure",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((p) => p.slug);
}
