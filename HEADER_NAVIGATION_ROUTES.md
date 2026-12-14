# Header Navigation Content & Routes

This document lists the header navigation items from `src/components/navigation/Navbar.tsx` and `src/data/navigation.ts`, along with the application routes defined in `src/App.tsx`.

---

## 1. Header Bar (Top-Level)

| Element | Label / Text | Route |
| :--- | :--- | :--- |
| Brand Logo | CYGNUSA | `/` |
| Nav Item 1 | Why CYGNUSA | `/about` |
| Nav Item 2 | Services | `/services` |
| Nav Item 3 | Solutions | `/solutions` |
| Nav Item 4 | Industries | `/industries` |
| Nav Item 5 | Insights | `/insights` |
| Nav Item 6 | Partners | `/partners` |
| Header CTA | Contact Us | `/contact` |

---

## 2. MegaMenu Content & Routes

### Why CYGNUSA (`/about`)
- **Company Overview**
  - About CYGNUSA → `/about`
  - Our Core Values → `/about#values`
  - Client Testimonials → `/case-studies`
- **Leadership & Expertise**
  - Executive Advisory Team → `/about#leadership`
  - Virtual CTO Model → `/services/virtual-cto`
- **Our Approach**
  - Advise: Strategic IT Consulting → `/services/virtual-cto`
  - Build: Modern Engineering → `/services/software-engineering`
  - Run: 24/7 Managed IT & Cloud → `/services/managed-it-cloud`
- **Global Delivery Model**
  - Chennai Global Headquarters → `/contact`
  - IIT Guwahati Innovation Center → `/contact`
  - Global Advisory Hubs → `/about#global`
- **Certifications**
  - ISO/IEC 27001:2022 Certified → `/about#certifications`
  - ISO 20000-1:2018 Certified → `/about#certifications`
  - ISO 9001:2015 Certified → `/about#certifications`

### Services (`/services`)
- **Virtual CTO** → `/services/virtual-cto`
- **Software Engineering** → `/services/software-engineering`
- **Managed IT & Cloud** → `/services/managed-it-cloud`
- **Cybersecurity & Compliance** → `/services/cybersecurity-compliance` (and `/services/:slug`)
- **Software & Hardware Reseller** → `/services/software-hardware-reseller`

### Solutions (`/solutions`)
- **Solutions Overview** → `/solutions`
- **Case Studies** → `/case-studies`

### Industries (`/industries`)
- **Industries Overview** → `/industries`
- **Industry Detail Pages** → `/industries/:slug`

### Insights (`/insights`)
- **Thought Leadership / Articles** → `/insights`
  - Why Growing SMBs Need a Virtual CTO in 2026 → `/insights/why-growing-smbs-need-virtual-cto-2026`
  - The Zero-Trust Cybersecurity Roadmap → `/insights/zero-trust-cybersecurity-smb-roadmap`
- **Tools & Templates** → `/insights?category=Tools+%26+Templates`
  - Cloud FinOps & TCO Calculator → `/insights/cloud-finops-tco-calculator-template`
  - ISO 27001:2022 Audit Readiness Checklist → `/insights/iso-27001-audit-readiness-checklist`
  - Virtual CTO Strategic Roadmap Canvas → `/insights/virtual-cto-technology-roadmap-canvas`
  - Private Enterprise RAG Architecture Design → `/insights/practical-ai-integration-operations`
- **Case Studies** → `/case-studies`
- **Technology Updates** → `/insights/practical-ai-integration-operations`
- **Company News** → `/about#certifications` / `/insights`

### Partners (`/partners`)
- **Technology Partnerships** → `/partners` / `/contact`
- **Cloud Ecosystem** (AWS, Azure, GCP) → `/contact`
- **Strategic Alliances** → `/services/software-hardware-reseller`

---

## 3. Application Router (`src/App.tsx`)

| Path | Page Component |
| :--- | :--- |
| `/` | `Home` |
| `/about` | `About` |
| `/services` | `Services` |
| `/services/:slug` | `ServiceDetail` |
| `/solutions` | `Solutions` |
| `/industries` | `Industries` |
| `/industries/:slug` | `IndustryDetail` |
| `/case-studies` | `CaseStudies` |
| `/insights` | `Insights` |
| `/insights/:slug` | `InsightDetail` |
| `/partners` | `Partners` |
| `/contact` | `Contact` |
| `/privacy-policy` | `PrivacyPolicy` |
| `*` | `NotFound` |
