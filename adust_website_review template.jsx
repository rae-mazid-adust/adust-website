// ADUST Website IA & Menu Template (v1)
// Tech: React + TypeScript + Tailwind + shadcn/ui
// Notes:
// - Data-driven menus using a single JSON config (menuConfig.ts)
// - Accessible keyboard navigation (Tab/Arrow), ARIA roles
// - Mobile drawer with accordions; desktop mega menu
// - Department micro-sites share a common layout with department-scoped nav
// - URL schema mirrors IA slugs for SEO & clarity

// =============================
// 0) TYPES (types.ts)
// =============================
export type NavLink = {
  label: string;
  href?: string; // optional for headings
  external?: boolean;
  children?: NavLink[]; // nested submenu
  description?: string; // for mega menu column captions
  icon?: React.ReactNode;
};

export type MenuConfig = {
  topBar: NavLink[]; // Students, Prospective Student, etc.
  primary: NavLink[]; // About, Admission, Academics, Admin, Research, Campus Life
  quickLinks: NavLink[]; // Footer quick links
  footer: {
    important: NavLink[];
    social: NavLink[];
  };
};

// =============================
// 1) MENU CONFIG (menuConfig.ts)
// =============================
export const menuConfig: MenuConfig = {
  topBar: [
    { label: "Students", href: "/students" },
    { label: "Prospective Student", href: "/prospective" },
    { label: "Faculty & Staff", href: "/faculty-staff" },
    { label: "IQAC", href: "/iqac" },
    { label: "SDGs", href: "/sdgs" },
    { label: "Library", href: "/library" },
    { label: "Alumni", href: "/alumni" },
    { label: "News", href: "/news" },
    { label: "Notice", href: "/notice" },
    { label: "Search", href: "/search" },
    { label: "Apply Now", href: "/admission/apply", description: "Start your application" },
  ],
  primary: [
    {
      label: "About Us",
      href: "/about",
      children: [
        {
          label: "General",
          children: [
            { label: "History", href: "/about/history" },
            { label: "Vision & Mission", href: "/about/vision-mission" },
            { label: "Awards & Achievements", href: "/about/awards" },
            { label: "Ranking", href: "/about/ranking" },
            { label: "Accreditation & Collaboration", href: "/about/accreditation-collaboration" },
          ],
        },
        {
          label: "Activities",
          children: [
            { label: "News", href: "/news" },
            { label: "Notice", href: "/notice" },
            { label: "Campus Events", href: "/events/campus" },
            { label: "Research Events", href: "/events/research" },
            { label: "Upcoming Events", href: "/events/upcoming" },
          ],
        },
        { label: "Official Forms", href: "/about/forms" },
        {
          label: "Faculty Members",
          children: [
            { label: "EEE", href: "/departments/eee/people" },
            { label: "CSE", href: "/departments/cse/people" },
            { label: "TE", href: "/departments/te/people" },
            { label: "Fashion Design & Technology", href: "/departments/fdt/people" },
            { label: "Business Administration", href: "/departments/ba/people" },
            { label: "English", href: "/departments/eng/people" },
            { label: "Economics", href: "/departments/eco/people" },
            { label: "Law", href: "/departments/law/people" },
          ],
        },
      ],
    },
    {
      label: "Admission",
      href: "/admission",
      children: [
        {
          label: "Information",
          children: [
            { label: "Why Study at ADUST?", href: "/admission/why-adust" },
            { label: "FAQ", href: "/admission/faq" },
            { label: "Undergraduate Programs", href: "/programs/undergraduate" },
            { label: "Graduate Programs", href: "/programs/graduate" },
            { label: "Life at ADUST", href: "/campus-life/overview" },
            { label: "Office of Admission", href: "/admission/office" },
            { label: "Admission Test Result", href: "/admission/results" },
            { label: "Accommodation Facilities", href: "/campus-life/facilities/hostel" },
            { label: "Transport Facilities", href: "/campus-life/facilities/transportation" },
          ],
        },
        {
          label: "Guidelines",
          children: [
            { label: "Requirements for Local Students", href: "/admission/guidelines/local" },
            { label: "Requirements for International Students", href: "/admission/guidelines/international" },
            { label: "Admission Flowchart", href: "/admission/flowchart" },
            { label: "Online Admission Procedure", href: "/admission/online-procedure" },
            { label: "Offline Admission Procedure", href: "/admission/offline-procedure" },
          ],
        },
        {
          label: "Tuition Fees",
          children: [
            { label: "Local Students", href: "/admission/tuition/local" },
            { label: "International Students", href: "/admission/tuition/international" },
            { label: "Payment Procedure", href: "/admission/tuition/payment" },
          ],
        },
        {
          label: "Scholarship & Waiver",
          children: [
            { label: "Scholarship (Local)", href: "/admission/scholarship/local" },
            { label: "Scholarship (International)", href: "/admission/scholarship/international" },
          ],
        },
      ],
    },
    {
      label: "Academics",
      href: "/academics",
      children: [
        {
          label: "Programs",
          children: [
            { label: "Undergraduate Programs", href: "/programs/undergraduate" },
            { label: "Graduate Programs", href: "/programs/graduate" },
          ],
        },
        {
          label: "Faculties",
          children: [
            { label: "FASS", href: "/faculties/fass" },
            { label: "FB", href: "/faculties/fb" },
            { label: "FOL", href: "/faculties/fol" },
            { label: "FET", href: "/faculties/fet" },
            { label: "Faculty of Health Science", href: "/faculties/fhs" },
          ],
        },
        {
          label: "Departments",
          children: [
            { label: "EEE", href: "/departments/eee" },
            { label: "CSE", href: "/departments/cse" },
            { label: "TE", href: "/departments/te" },
            { label: "Fashion Design & Technology", href: "/departments/fdt" },
            { label: "Business Administration", href: "/departments/ba" },
            { label: "English", href: "/departments/eng" },
            { label: "Economics", href: "/departments/eco" },
            { label: "Law", href: "/departments/law" },
          ],
        },
        {
          label: "Centers",
          children: [
            { label: "CCD", href: "/centers/ccd" },
            { label: "CLCS", href: "/centers/clcs" },
            { label: "CRIT", href: "/centers/crit" },
            { label: "GCIA", href: "/centers/gcia" },
            { label: "CETL", href: "/centers/cetl" },
          ],
        },
        {
          label: "Rules & Regulations",
          children: [
            { label: "Academic Rules & Regulations", href: "/academics/rules" },
            { label: "Transportation Rules", href: "/academics/transport-rules" },
            { label: "Hostel", href: "/academics/hostel-rules" },
            { label: "Canteen Rules", href: "/academics/canteen-rules" },
          ],
        },
        { label: "Academic Calendar", href: "/academics/calendar" },
      ],
    },
    {
      label: "Administration",
      href: "/administration",
      children: [
        {
          label: "Leadership",
          children: [
            { label: "Message of the BoT Chairman", href: "/administration/leadership/bot-chairman" },
            { label: "Vice Chancellor", href: "/administration/leadership/vc" },
            { label: "Pro Vice Chancellor", href: "/administration/leadership/pvc" },
            { label: "Treasurer", href: "/administration/leadership/treasurer" },
            { label: "Registrar", href: "/administration/leadership/registrar" },
          ],
        },
        {
          label: "Management",
          children: [
            { label: "Board of Trustees", href: "/administration/management/bot" },
            { label: "Syndicate", href: "/administration/management/syndicate" },
            { label: "Academic Council", href: "/administration/management/academic-council" },
            { label: "Offices", href: "/administration/management/offices" },
          ],
        },
        {
          label: "Offices",
          children: [
            { label: "Vice Chancellor", href: "/offices/vc" },
            { label: "Pro Vice Chancellor", href: "/offices/pvc" },
            { label: "Treasurer", href: "/offices/treasurer" },
            { label: "Registrar", href: "/offices/registrar" },
            { label: "Exam Controller", href: "/offices/exam-controller" },
            { label: "Admission", href: "/offices/admission" },
            { label: "Accounts", href: "/offices/accounts" },
            { label: "IT", href: "/offices/it" },
            { label: "Proctor", href: "/offices/proctor" },
            { label: "Library", href: "/offices/library" },
            { label: "Coordination Office", href: "/offices/coordination" },
            { label: "Public Relations", href: "/offices/pr" },
            { label: "Student Affairs", href: "/offices/student-affairs" },
            { label: "Medical Center", href: "/offices/medical" },
            { label: "Logistics", href: "/offices/logistics" },
            { label: "Other Offices", href: "/offices/others" },
          ],
        },
        {
          label: "Committee",
          children: [
            { label: "Sexual Harassment Complaint Committee", href: "/administration/committee/shcc" },
          ],
        },
      ],
    },
    {
      label: "Research",
      href: "/research",
      children: [
        {
          label: "Research Information",
          children: [
            { label: "Research Activities", href: "/research/activities" },
            { label: "Research Areas", href: "/research/areas" },
            { label: "Research Policy", href: "/research/policy" },
          ],
        },
        { label: "CRIT (Center)", href: "/centers/crit" },
        { label: "Conferences / Events", href: "/research/events" },
        { label: "International Conference", href: "/research/international-conference" },
        {
          label: "Journals",
          children: [
            { label: "Review of Science & Engineering", href: "/journals/rse" },
            { label: "Review of Social Sciences", href: "/journals/rss" },
          ],
        },
      ],
    },
    {
      label: "Campus Life",
      href: "/campus-life",
      children: [
        {
          label: "Overview",
          children: [
            { label: "Campus Map", href: "/campus-life/map" },
            { label: "Guided Tour", href: "/campus-life/tour" },
            { label: "Community Engagements", href: "/campus-life/community" },
          ],
        },
        {
          label: "Career",
          children: [
            { label: "CCD", href: "/centers/ccd" },
            { label: "Current Circular", href: "/career/circulars" },
          ],
        },
        {
          label: "Facilities",
          children: [
            { label: "Transportation", href: "/campus-life/facilities/transportation" },
            { label: "Hostel", href: "/campus-life/facilities/hostel" },
            { label: "Medical", href: "/campus-life/facilities/medical" },
            { label: "Library", href: "/library" },
            { label: "IT Service", href: "/campus-life/facilities/it" },
            { label: "Labs", href: "/campus-life/facilities/labs" },
            { label: "Certificate & Transcript", href: "/campus-life/certificates" },
          ],
        },
        {
          label: "Departmental Clubs",
          children: [
            { label: "Business Club", href: "/clubs/business" },
            { label: "Computer Club", href: "/clubs/computer" },
            { label: "EEE Club", href: "/clubs/eee" },
            { label: "English Club", href: "/clubs/english" },
            { label: "Law Club", href: "/clubs/law" },
            { label: "Textile Club", href: "/clubs/textile" },
          ],
        },
        {
          label: "Central Clubs",
          children: [
            { label: "Debating Club", href: "/clubs/debating" },
            { label: "Eco-Warrior Club", href: "/clubs/eco-warrior" },
            { label: "ADUST Theater", href: "/clubs/theater" },
            { label: "Photography Club", href: "/clubs/photography" },
            { label: "Reading Society", href: "/clubs/reading-society" },
            { label: "Cultural Club", href: "/clubs/cultural" },
            { label: "Sports Club", href: "/clubs/sports" },
            { label: "Robotics Club", href: "/clubs/robotics" },
            { label: "Social Bonding Club", href: "/clubs/social-bonding" },
          ],
        },
        {
          label: "Others",
          children: [
            { label: "Students", href: "/students" },
            { label: "Prospective Students", href: "/prospective" },
            { label: "Faculty & Staff", href: "/faculty-staff" },
            { label: "Visitor", href: "/visitor" },
            { label: "Alumni", href: "/alumni" },
          ],
        },
      ],
    },
  ],
  quickLinks: [
    // Activities
    { label: "News", href: "/news" },
    { label: "Notice", href: "/notice" },
    { label: "Campus Events", href: "/events/campus" },
    { label: "Research Events", href: "/events/research" },
    { label: "Upcoming Events", href: "/events/upcoming" },
    // Students
    { label: "Student Portal", href: "/portal/student" },
    { label: "Certificate Portal", href: "/portal/certificate" },
    { label: "Convocation Portal", href: "/portal/convocation" },
    // IT Services
    { label: "ADUST eHelpDesk", href: "/it/helpdesk" },
    { label: "ADUST eFile", href: "/it/efile" },
    // Library
    { label: "E-Library", href: "/library/elib" },
    { label: "OPAC Library Login", href: "/library/opac" },
    { label: "Turnitin", href: "/library/turnitin" },
    // Departmental Sites
    { label: "EEE", href: "/departments/eee" },
    { label: "CSE", href: "/departments/cse" },
    { label: "TE", href: "/departments/te" },
    { label: "Fashion Design & Technology", href: "/departments/fdt" },
    { label: "Business Administration", href: "/departments/ba" },
    { label: "English", href: "/departments/eng" },
    { label: "Economics", href: "/departments/eco" },
    { label: "Law", href: "/departments/law" },
    // Useful Links
    { label: "Convocation", href: "/convocation" },
    { label: "Archived Website", href: "/archive" },
    { label: "FAQ", href: "/faq" },
    { label: "Forms", href: "/forms" },
    // Get in touch
    { label: "Contact Us", href: "/contact" },
    { label: "Campus Map", href: "/campus-life/map" },
    { label: "Photo Gallery", href: "/gallery" },
  ],
  footer: {
    important: [
      { label: "University Address", href: "/contact#address" },
      { label: "University Contact", href: "/contact#phone" },
      { label: "Privacy & Policy", href: "/privacy" },
      { label: "Important Links", href: "/important-links" },
    ],
    social: [
      { label: "Facebook", href: "https://facebook.com/adust", external: true },
      { label: "YouTube", href: "https://youtube.com/@adust", external: true },
      { label: "LinkedIn", href: "https://linkedin.com/school/adust", external: true },
      { label: "X (Twitter)", href: "https://x.com/adust", external: true },
    ],
  },
};

// =====================================
// 2) URL SCHEMA (for routing & SEO)
// =====================================
// - /               (Landing)
// - /about/*       (Institutional info)
// - /admission/*   (Apply, guidelines, fees, scholarships)
// - /academics/*   (Programs, faculties, rules, calendar)
// - /faculties/:slug
// - /departments/:deptSlug/* (Department micro-site)
// - /programs/:level/:programSlug
// - /centers/:slug
// - /research/*    (activities, areas, policy, events, journals)
// - /campus-life/* (map, tour, facilities, clubs)
// - /news, /notice, /events/:type
// - /offices/:slug (VC, Registrar, IT, etc.)
// - /journals/:slug (RSE/RSS)
// - /portal/*      (student/certificate/convocation)
// - /contact, /privacy, /faq, /forms, /archive

// =================================================
// 3) NAVBAR with MEGA MENU (NavBar.tsx)
// =================================================
import React from "react";
import { menuConfig } from "./menuConfig";
import { ChevronDown, Menu, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils"; // optional helper

export default function NavBar() {
  return (
    <header className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      {/* Top bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10 text-sm">
        <nav aria-label="Utility" className="hidden md:flex gap-4">
          {menuConfig.topBar.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:underline"
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener" : undefined}
            >
              {item.label}
              {item.external && <ExternalLink className="inline-block ml-1 h-3 w-3" />}
            </a>
          ))}
        </nav>
        <a
          href="/admission/apply"
          className="ml-auto inline-flex rounded-full border px-3 py-1 hover:bg-gray-50"
        >
          Apply Now
        </a>
      </div>

      {/* Primary nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <a href="/" className="font-semibold text-lg">ADUST</a>
          <button className="md:hidden inline-flex items-center gap-2 p-2" aria-label="Open menu">
            <Menu />
          </button>
          <nav aria-label="Primary" className="hidden md:flex gap-6">
            {menuConfig.primary.map((item) => (
              <div key={item.label} className="group relative">
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 py-2"
                  aria-haspopup={item.children ? "true" : undefined}
                  aria-expanded={false}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4 opacity-70 group-hover:opacity-100" />}
                </a>
                {item.children && (
                  <div
                    role="menu"
                    className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-[800px] bg-white shadow-xl border rounded-2xl p-6 grid grid-cols-3 gap-6"
                  >
                    {item.children.map((col) => (
                      <div key={col.label}>
                        <p className="font-medium mb-2">{col.label}</p>
                        <ul className="space-y-1">
                          {col.children?.map((link) => (
                            <li key={link.label}>
                              <a className="hover:underline" href={link.href}>{link.label}</a>
                            </li>
                          ))}
                          {!col.children && col.href && (
                            <li>
                              <a className="hover:underline" href={col.href}>{col.label}</a>
                            </li>
                          )}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}

// =================================================
// 4) DEPARTMENT NAV (DepartmentNav.tsx)
// =================================================
// Re-usable nav for department micro-sites: Home, Academics, About, Program, People, Research, Resources, Alumni, News & Events, Contacts, MOU, Activities

export function DepartmentNav({ deptSlug }: { deptSlug: string }) {
  const base = `/departments/${deptSlug}`;
  const items: { label: string; href: string }[] = [
    { label: "Home", href: `${base}` },
    { label: "Academics", href: `${base}/academics` },
    { label: "About", href: `${base}/about` },
    { label: "Program", href: `${base}/programs` },
    { label: "Faculty & Staff", href: `${base}/people` },
    { label: "Research", href: `${base}/research` },
    { label: "Resources", href: `${base}/resources` },
    { label: "Alumni", href: `${base}/alumni` },
    { label: "News & Events", href: `${base}/news-events"` },
    { label: "Contacts", href: `${base}/contact` },
    { label: "MOU", href: `${base}/mou` },
    { label: "Activities", href: `${base}/activities` },
  ];

  return (
    <div className="w-full border-b bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
        <nav className="flex gap-4 py-3 whitespace-nowrap" aria-label="Department">
          {items.map((i) => (
            <a key={i.label} href={i.href} className="px-3 py-1.5 rounded-full hover:bg-white hover:shadow">
              {i.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

// =================================================
// 5) FOOTER (Footer.tsx)
// =================================================
export function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 py-10">
        <div>
          <h3 className="font-semibold mb-3">Get in touch</h3>
          <ul className="space-y-1 text-sm">
            <li><a href="/contact#address" className="hover:underline">University Address</a></li>
            <li><a href="/contact#phone" className="hover:underline">University Contact</a></li>
            <li><a href="/campus-life/map" className="hover:underline">Campus Map</a></li>
            <li><a href="/gallery" className="hover:underline">Photo Gallery</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="columns-2 gap-6 text-sm [column-fill:_balance]"><li>
            {menuConfig.quickLinks.map((l) => (
              <li key={l.label} className="break-inside-avoid"><a href={l.href} className="hover:underline">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Important</h3>
          <ul className="space-y-1 text-sm">
            {menuConfig.footer.important.map((l) => (
              <li key={l.label}><a href={l.href} className="hover:underline">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Follow us</h3>
          <ul className="space-y-1 text-sm">
            {menuConfig.footer.social.map((l) => (
              <li key={l.label}><a href={l.href} target="_blank" rel="noopener" className="hover:underline">{l.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-xs text-gray-500 flex flex-wrap items-center justify-between">
          <p>© {new Date().getFullYear()} ADUST. All rights reserved.</p>
          <a href="/privacy" className="hover:underline">Privacy & Policy</a>
        </div>
      </div>
    </footer>
  );
}

// =================================================
// 6) BREADCRUMBS (Breadcrumbs.tsx)
// =================================================
export function Breadcrumbs({ segments }: { segments: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
      <ol className="flex items-center gap-2">
        <li><a href="/" className="hover:underline">Home</a></li>
        {segments.map((s, idx) => (
          <li key={idx} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {s.href ? <a className="hover:underline" href={s.href}>{s.label}</a> : <span aria-current="page">{s.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// =================================================
// 7) DEPARTMENT LAYOUT TEMPLATE (DepartmentLayout.tsx)
// =================================================
export function DepartmentLayout({ deptSlug, children }: { deptSlug: string; children: React.ReactNode }) {
  return (
    <div>
      <section className="bg-gradient-to-r from-sky-50 to-indigo-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs segments={[{ label: "Departments", href: "/departments" }, { label: deptSlug.toUpperCase() }]} />
          <h1 className="text-3xl font-bold mt-2">Department of {deptSlug.toUpperCase()}</h1>
          <p className="mt-2 max-w-2xl text-gray-600">Overview • Labs • Research Areas • Events • Notices</p>
        </div>
      </section>
      <DepartmentNav deptSlug={deptSlug} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  );
}

// =================================================
// 8) LANDING PAGE SECTIONS (Home.tsx)
// =================================================
export function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-8 py-16">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">Advancing Science & Technology for Bangladesh and Beyond</h1>
            <p className="mt-4 text-gray-600 max-w-2xl">Explore world‑class programs, cutting‑edge research, and a vibrant campus life at ADUST.</p>
            <div className="mt-6 flex gap-3">
              <a href="/admission/apply" className="rounded-xl px-5 py-3 border hover:shadow">Apply Now</a>
              <a href="/programs/undergraduate" className="rounded-xl px-5 py-3 border hover:shadow">Explore Programs</a>
            </div>
          </div>
          <div className="flex-1 bg-gray-100 aspect-video rounded-2xl shadow-inner" aria-label="Hero Image Placeholder" />
        </div>
      </section>

      <section className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-xl font-semibold">News</h2>
            <ul className="mt-3 space-y-2">
              <li><a href="/news" className="hover:underline">Latest updates & announcements</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Events</h2>
            <ul className="mt-3 space-y-2">
              <li><a href="/events/upcoming" className="hover:underline">Upcoming campus & research events</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Notices</h2>
            <ul className="mt-3 space-y-2">
              <li><a href="/notice" className="hover:underline">Official notices & circulars</a></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

// =================================================
// 9) ACCESSIBILITY & RESPONSIVE NOTES (docs)
// =================================================
// - Use semantic <nav>, role="menu", aria-haspopup, aria-expanded for dropdowns.
// - Keyboard support: Tab to focus, ArrowDown/Up to traverse submenu, Esc to close.
// - High contrast & focus-visible rings for WCAG 2.1 AA.
// - Mobile: convert mega menu columns to accordion lists; persistent Apply Now CTA.

// =================================================
// 10) CMS CONTENT TYPES (reference)
// =================================================
// Content types (suggested):
// - Page (title, slug, hero, body, sidebar)
// - Menu (items[] as NavLink)
// - Department (name, slug, overview, contacts, committees[], advisoryPanels[], labs[], programs[], people[])
// - Program (title, level UG/PG, dept, curriculum, outcomes, admissionReqs)
// - Person (name, role, dept, photo, email, profile)
// - Event (title, type campus/research, start, end, venue, registerLink)
// - News/Notice (title, summary, body, files[], tags[], publishedAt)
// - Center (title, description, contact, activities)
// - Journal (title, scope, editorialBoard, submissionLink)

// =================================================
// 11) SAMPLE DEPARTMENT PAGE SECTIONS (docs)
// =================================================
// /departments/eee (Home):
//  - Overview hero
//  - Quick stats (faculty count, labs, research groups)
//  - Featured labs/research areas
//  - Recent news/notices/events scoped to EEE
//  - CTA: Download Curriculum, Contact Office
// About: head message, mission & vision, history, labs, clubs, programs, overview, committees, academic/industry advisory panels, calendar
// Academics: offerings, curriculum PDFs, lab list with safety rules
// Programs: UG, PG detail pages
// People: faculty, lab assistants, executives with filters
// Research: groups, projects, centers, collaborations, publications, skill enhancement
// Resources: lab booking, forms, student & faculty resources, alumni section (list, testimonials)
// News & Events, Contacts, MOU, Activities

// =================================================
// 12) HOW TO USE
// =================================================
// - Plug NavBar and Footer into your root layout.
// - Render DepartmentLayout for any /departments/:slug route.
// - Fetch menuConfig from CMS or keep as code until CMS is ready.
// - Extend menuConfig.primary to modify mega menu columns without changing components.
