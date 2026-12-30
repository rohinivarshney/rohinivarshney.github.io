import { useSyncExternalStore } from "react";

export type Stat = { v: string; l: string };
export type Expertise = { icon: string; title: string; desc: string };
export type Skill = { name: string; level: number };
export type SkillGroup = { title: string; skills: Skill[] };
export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  tools: string[];
};
export type EducationItem = {
  title: string;
  school: string;
  score?: string;
  scoreLabel?: string;
};
export type ServiceItem = { icon: string; title: string; desc: string; cta: string; href: string };
export type Testimonial = { quote: string; name: string; role: string; company: string };
export type BookingCategory = { label: string; duration: string };

export type SiteContent = {
  hero: {
    badge: string;
    name: string;
    tagline: string;
    roleTitle: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    cvUrl: string;
    stats: Stat[];
    currentlyAt: string;
    yearsBadge: string;
  };
  about: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    intro: string;
    expertise: Expertise[];
    skillGroups: SkillGroup[];
  };
  experience: {
    items: ExperienceItem[];
    education: EducationItem[];
  };
  services: { items: ServiceItem[] };
  booking: { calendlyUrl: string; categories: BookingCategory[] };
  testimonials: { items: Testimonial[] };
  contact: {
    email: string;
    topmate: string;
    topmateLabel: string;
    linkedin: string;
    linkedinLabel: string;
    location: string;
  };
  footer: { copyright: string };
};

export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    badge: "Open to recruitment & staffing opportunities",
    name: "Rohini Varshney",
    tagline: "Hi, I'm",
    roleTitle: "Talent Acquisition Specialist | IT & Non-IT Recruitment | US/UK Staffing",
    description:
      "Talent Acquisition professional with 6+ years of experience across end-to-end IT and Non-IT recruitment, domestic and US/UK staffing, and contract and permanent hiring. Experienced in requirement intake, strategic sourcing, screening, stakeholder coordination, interview management, offer closure, and joining follow-up.",
    primaryCta: { label: "View Experience", href: "#experience" },
    secondaryCta: { label: "Contact Me", href: "#contact" },
    cvUrl: "/Rohini_Varshney.pdf",
    stats: [
      { v: "6+", l: "Years in TA" },
      { v: "10+", l: "Roles / Quarter" },
      { v: "US/UK", l: "Staffing" },
      { v: "3", l: "Key Employers" },
    ],
    currentlyAt: "Rohini Recruits",
    yearsBadge: "6+",
  },
  about: {
    eyebrow: "About Me",
    title: "People-first hiring,",
    titleAccent: "built for scale",
    intro:
      "I am the Founder of Rohini Recruits, an independent recruitment and staffing practice. My experience spans Tech Mahindra, Razorpay, and Dinzy Food, with a focus on end-to-end IT and Non-IT hiring, domestic and US/UK staffing, stakeholder management, high-volume recruitment, and recruitment reporting.",
    expertise: [
      { icon: "Users", title: "End-to-End Recruitment", desc: "Requirement intake through joining follow-up for IT & non-IT roles." },
      { icon: "Globe", title: "US/UK Staffing", desc: "Domestic and international hiring with time-zone coordination." },
      { icon: "Handshake", title: "Stakeholder Management", desc: "Role understanding, sourcing strategy, and market availability insights." },
      { icon: "Megaphone", title: "Employer Branding", desc: "Professional candidate engagement that represents company culture." },
      { icon: "Heart", title: "Candidate Experience", desc: "Personalized communication, structured follow-ups, and timely updates." },
      { icon: "BarChart3", title: "Recruitment Reporting", desc: "Hiring funnel reports, TAT tracking, and pipeline management." },
    ],
    skillGroups: [
      {
        title: "Sourcing & Recruitment Portals",
        skills: [
          { name: "LinkedIn Recruiter", level: 0 },
          { name: "Naukri", level: 0 },
          { name: "Indeed", level: 0 },
          { name: "Instahyre", level: 0 },
          { name: "Referrals & Talent Mapping", level: 0 },
          { name: "Boolean Search", level: 0 },
        ],
      },
      {
        title: "Recruitment Expertise",
        skills: [
          { name: "Full-Cycle IT & Non-IT Hiring", level: 0 },
          { name: "US/UK Staffing Support", level: 0 },
          { name: "Contract & Permanent Hiring", level: 0 },
          { name: "Executive Search", level: 0 },
          { name: "Lateral & Bulk Hiring", level: 0 },
          { name: "Candidate Onboarding & Documentation", level: 0 },
          { name: "Offer & CTC Negotiation", level: 0 },
          { name: "Work Authorisation Verification", level: 0 },
        ],
      },
      {
        title: "ATS & HRMS Platforms",
        skills: [
          { name: "Greenhouse", level: 0 },
          { name: "Workday", level: 0 },
          { name: "Darwinbox", level: 0 },
          { name: "Keka", level: 0 },
        ],
      },
      {
        title: "HR Operations, Analytics & Strategy",
        skills: [
          { name: "Google Workspace", level: 0 },
          { name: "Hiring Funnel Reporting", level: 0 },
          { name: "TAT & Time-to-Hire Tracking", level: 0 },
          { name: "Stakeholder Management", level: 0 },
          { name: "People Analytics", level: 0 },
          { name: "Exit Interviews", level: 0 },
          { name: "Employer Branding", level: 0 },
        ],
      },
    ],
  },
  experience: {
    items: [
      {
        company: "Rohini Recruits",
        role: "Founder",
        period: "Jul 2026 — Present",
        location: "Self Employed · IT & Non-IT · Domestic Staffing",
        points: [
            "Lead an independent recruitment and staffing practice, managing end-to-end contract and permanent hiring solutions for startups, growing businesses, and enterprise clients.",
            "Manage full-cycle talent acquisition for domestic and US/UK staffing mandates, spanning requirement intake, strategic sourcing, executive search, screening, interview coordination, and offer closure.",
            "Collaborate with client hiring teams to align candidate requirements, streamline recruitment coordination, and deliver a consistent candidate experience.",
        ],
        tools: ["Naukri", "LinkedIn Recruiter", "ATS", "HRMS", "MS Office"],
      },
      {
        company: "Tech Mahindra",
        role: "Talent Acquisition Specialist",
        period: "May 2023 — Sep 2026",
        location: "Enterprise · IT & Non-IT · US/UK Staffing",
        points: [
          "Managed end-to-end recruitment for IT and non-IT roles — requirement intake, sourcing, screening, interview coordination, offer negotiation, and joining follow-up.",
          "Supported domestic and US/UK staffing across multiple business units for lateral, bulk, contract, and permanent hiring.",
          "Partnered with 5+ teams on aggressive turnaround-time targets, aligning candidate profiles with hiring managers and reducing average time-to-fill by 10 days.",
          "Managed HR screenings across 15 active requisitions per month, assessing technical fit, compensation expectations, notice periods, and work authorisation.",
          "Built candidate pipelines through Naukri, LinkedIn Recruiter, referrals, and internal databases, and shared recruitment funnel and TAT reports with stakeholders.",
          "Closed 10+ positions per quarter across domestic and US/UK staffing mandates while maintaining an 86% offer-to-join ratio.",
        ],
        tools: ["Naukri", "LinkedIn Recruiter", "Workday", "ATS", "HRMS", "MS Office"],
      },
      {
        company: "Razorpay",
        role: "Recruitment Specialist",
        period: "Jan 2020 — May 2023",
        location: "Startup · Tech, Product, Business & Support",
        points: [
          "Led hiring for technology, product, business, and support roles in a fast-paced startup environment.",
          "Supported domestic and international staffing requirements across technology, product, business, and support hiring.",
          "Sourced and screened candidates through LinkedIn, job portals, referrals, and targeted outreach, improving candidate-to-interview conversion by 32%.",
          "Implemented data-driven pipeline tracking and structured recruitment reporting, reducing average time-to-hire by 7 days.",
          "Improved candidate engagement through personalized communication, structured follow-ups, and timely feedback coordination, maintaining a 78% offer acceptance rate.",
          "Contributed to employer branding through professional engagement and authentic representation of company culture.",
        ],
        tools: ["LinkedIn Recruiter", "Instahyre", "Greenhouse", "Slack", "Google Workspace"],
      },
      {
        company: "Dinzy Food",
        role: "Human Resources Business Partner",
        period: "May 2019 — Dec 2019",
        location: "Community · Work-from-Home Sales Network",
        points: [
          "Supported community-based hiring by identifying and onboarding 30+ women agents for local-network distribution.",
          "Managed onboarding documentation, role communication, and remote-work arrangements to support flexible work-from-home employment for recruited agents.",
        ],
        tools: ["Google Workspace", "MS Office"],
      },
    ],
    education: [
      {
        title: "Strategic Talent Management: Attracting, Growing, and Retaining Employees",
        school: "Stanford Continuing Studies · Jan 2026 — Apr 2026",
      },
      {
        title: "Master of Business Administration (MBA) – Human Resource Management",
        school: "Indira Gandhi National Open University (IGNOU) · Aug 2019 — Jun 2021",
      },
      {
        title: "Bachelor of Computer Applications (BCA)",
        school: "Teerthanker Mahaveer University · 2016 — 2019",
      },
    ],
  },
  services: {
    items: [
      { icon: "Users", title: "End-to-End Recruitment", desc: "Full-cycle hiring support from requirement intake and sourcing through screening, interviews, offer closure, and joining follow-up.", cta: "Discuss hiring needs", href: "#contact" },
      { icon: "Globe", title: "Domestic & US/UK Staffing", desc: "Recruitment support for domestic and international staffing mandates, including contract and permanent hiring.", cta: "Start a conversation", href: "#contact" },
      { icon: "Search", title: "Strategic Sourcing & Executive Search", desc: "Targeted sourcing, talent mapping, candidate screening, and pipeline development for IT and Non-IT roles.", cta: "Connect with me", href: "#contact" },
      { icon: "BarChart3", title: "Recruitment Reporting", desc: "Hiring funnel visibility, turnaround-time tracking, and stakeholder updates to support hiring decisions.", cta: "Discuss your process", href: "#contact" },
    ],
  },
  booking: {
    calendlyUrl: "https://calendly.com/rohini-varshney01/30min",
    categories: [
      { label: "Mentorship Session", duration: "30 min" },
      { label: "Career Guidance", duration: "45 min" },
      { label: "Recruitment Consultation", duration: "60 min" },
      { label: "Collaboration Discussion", duration: "30 min" },
    ],
  },
  testimonials: { items: [] },
  contact: {
    email: "rohini.varshney01@gmail.com",
    topmate: "https://topmate.io/rohini_varshney",
    topmateLabel: "topmate.io/rohini_varshney",
    linkedin: "https://linkedin.com/in/rohini-varshney",
    linkedinLabel: "/in/rohini-varshney",
    location: "Noida, Delhi NCR · Open to remote and on-site opportunities",
  },
  footer: { copyright: "Rohini Varshney · Crafted with care." },
};

const STORAGE_KEY = "rv_site_content_v2";
const EVENT = "rv_content_changed";

function deepMerge<T>(base: T, override: any): T {
  if (Array.isArray(base)) return (override ?? base) as T;
  if (base && typeof base === "object") {
    const out: any = { ...base };
    if (override && typeof override === "object") {
      for (const k of Object.keys(override)) {
        out[k] = deepMerge((base as any)[k], override[k]);
      }
    }
    return out;
  }
  return (override ?? base) as T;
}

function normalizeEducation(experience: SiteContent["experience"]): SiteContent["experience"] {
  const edu = experience.education as EducationItem[] | EducationItem | undefined;
  if (!edu) return { ...experience, education: DEFAULT_CONTENT.experience.education };
  if (Array.isArray(edu)) return experience;
  return { ...experience, education: [edu] };
}

function read(): SiteContent {
  if (typeof window === "undefined") return DEFAULT_CONTENT;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONTENT;
    const merged = deepMerge(DEFAULT_CONTENT, JSON.parse(raw)) as SiteContent;
    return { ...merged, experience: normalizeEducation(merged.experience) };
  } catch {
    return DEFAULT_CONTENT;
  }
}

let cache: SiteContent = read();

const listeners = new Set<() => void>();
function emit() {
  cache = read();
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) emit();
  });
  window.addEventListener(EVENT, () => emit());
}

export function getContent(): SiteContent {
  return cache;
}

export function saveContent(next: SiteContent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(EVENT));
}

export function resetContent() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function useContent(): SiteContent {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => cache,
    () => DEFAULT_CONTENT,
  );
}

const AUTH_KEY = import.meta.env.VITE_ADMIN_AUTH_KEY;
const PASS_KEY = import.meta.env.VITE_ADMIN_PASS_KEY;
const DEFAULT_PASS = import.meta.env.VITE_ADMIN_DEFAULT_PASS;

export function getAdminPassword(): string {
  return localStorage.getItem(PASS_KEY) || DEFAULT_PASS;
}
export function setAdminPassword(p: string) {
  localStorage.setItem(PASS_KEY, p);
}
export function isAdminAuthed(): boolean {
  return localStorage.getItem(AUTH_KEY) === "1";
}
export function setAdminAuthed(v: boolean) {
  if (v) localStorage.setItem(AUTH_KEY, "1");
  else localStorage.removeItem(AUTH_KEY);
}
