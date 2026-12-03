import { useState } from "react";
import { CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Container, Card } from "./styles";
import { Reveal } from "../motion/Reveal";

const roles = [
  {
    id: "hubxpert-backend-engineer",
    title: "Junior Backend Engineer",
    company: "Hubxpert",
    period: "Feb 2026 - Present",
    location: "UK & Bangladesh",
    highlights: [
      "Contribute to Get Protocol, a patient portal built with Next.js, TypeScript, Medusa, and PostgreSQL, covering treatment intake, bloodwork uploads, consultations, prescriptions, and medication orders.",
      "Connect Get Protocol with HubSpot, Clerk, Google Calendar, and eWAY to coordinate patient accounts, clinical workflows, appointment scheduling, and payments.",
      "Build CRM migration tools that import spreadsheet records and Monday.com attachments into HubSpot, with field mapping, validation, dry runs, private file uploads, and association management.",
      "Develop Ontraport-to-HubSpot migrations for contacts and activity history, using PostgreSQL and Prisma to track progress, coordinate workers, retry failures, and resume interrupted runs.",
      "Integrate QuickBooks Online with HubSpot and build business automations using HubSpot APIs, Zapier, and n8n.",
      "Work on DevOps for Get Protocol using Docker, GitHub Actions, and Google Artifact Registry to build and deploy application services to Google Cloud Platform.",
    ],
  },
  {
    id: "benchmark-junior-developer",
    title: "Junior Software Developer",
    company: "Benchmark Software Bangladesh Ltd",
    period: "Apr 2025 - Jan 2026",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Worked on DEENA, an English/Bangla education platform covering student admissions, academic records, attendance, fee collection, and institutional accounting, using React, TypeScript, Spring Boot, and Oracle.",
      "Developed financial modules including chart of accounts, vouchers, trial balance, income statements, and account configuration, with reports generated using JasperReports and Jaspersoft Studio.",
      "Contributed to Microfinance Monitor for PKSF partner NGOs including RIC, SNF, NDP, and SKS, supporting member registration, loan proposals, repayments, savings collections, and branch dashboards.",
      "Built Spring Boot REST APIs and worked on collection validation, service-charge and rebate calculations, branch-based access, and Redis caching for microfinance workflows.",
      "Worked on FeedTrack for NDP using React, TypeScript, Express.js, PostgreSQL, and Prisma, connecting procurement approvals and weighbridge verification with warehouse stock, feed recipes, production, dispatch, and lot traceability.",
    ],
  },
  {
    id: "benchmark-intern",
    title: "Software Developer Intern",
    company: "Benchmark Software Bangladesh Ltd",
    period: "Sep 2024 - Mar 2025",
    location: "Dhaka, Bangladesh",
    highlights: [
      "Developed the Admin Module for AIMS, including user management and report generation, using agile methodology.",
      "Built the frontend with ReactJS and TypeScript and managed backend CRUD with Java Spring Boot.",
      "Prepared SRS, SDD, and ERD documentation for the MFI Collector app used by several NGOs.",
    ],
  },
];

export default function Experience() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [openRoleId, setOpenRoleId] = useState(null);

  const drawerTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

  const listVariants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { delayChildren: 0.08, staggerChildren: 0.055 },
    },
  };

  const highlightVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 9 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.24, ease: "easeOut" },
    },
  };

  return (
    <Container id="experience">
      <Reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / Shipping history</span>
            <h2>Experience in the real world</h2>
          </div>
        </div>
      </Reveal>

      <div className="experience-list">
        {roles.map((role, index) => {
          const isOpen = openRoleId === role.id;
          const drawerId = `experience-drawer-${role.id}`;
          const titleId = `experience-title-${role.id}`;

          return (
            <Reveal key={role.id} delay={index * 0.12}>
              <m.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
              >
                <Card data-open={isOpen ? "true" : "false"} data-current={index === 0 ? "true" : "false"}>
                  <div className="role-content">
                    <div className="role-summary">
                      <button
                        aria-controls={drawerId}
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? "Hide" : "Show"} highlights for ${role.title} at ${role.company}`}
                        className="drawer-trigger"
                        onClick={() =>
                          setOpenRoleId((currentRoleId) =>
                            currentRoleId === role.id ? null : role.id,
                          )
                        }
                        type="button"
                      >
                        <span className="sr-only">
                          {isOpen ? "Hide highlights" : "Show highlights"}
                        </span>
                      </button>
                      <div className="role-heading">
                        <div className="role-company-row">
                          <h4>{role.company}</h4>
                          {index === 0 && <span className="role-label">Current role</span>}
                        </div>
                        <h3 id={titleId}>{role.title}</h3>
                        <div className="role-meta" aria-label="Role details">
                          <span><CalendarDays size={14} aria-hidden="true" />{role.period}</span>
                          {role.location ? <span><MapPin size={14} aria-hidden="true" />{role.location}</span> : null}
                        </div>
                      </div>
                      <div className="role-actions">
                        <span className="drawer-indicator" aria-hidden="true">
                          <span>
                            {isOpen ? "Close details" : "View details"}
                          </span>
                          <ChevronDown size={18} strokeWidth={2.15} />
                        </span>
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <m.div
                          animate={{ height: "auto", opacity: 1 }}
                          aria-labelledby={titleId}
                          className="role-drawer"
                          exit={{ height: 0, opacity: 0 }}
                          id={drawerId}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          key={drawerId}
                          role="region"
                          transition={drawerTransition}
                        >
                          <div className="drawer-inner">
                            <div className="drawer-heading">
                              <span>Key contributions</span>
                              <span>{String(role.highlights.length).padStart(2, "0")} highlights</span>
                            </div>
                            <m.ul
                              animate="visible"
                              initial={prefersReducedMotion ? false : "hidden"}
                              variants={listVariants}
                            >
                              {role.highlights.map((highlight) => (
                                <m.li key={highlight} variants={highlightVariants}>
                                  {highlight}
                                </m.li>
                              ))}
                            </m.ul>
                          </div>
                        </m.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </Card>
              </m.div>
            </Reveal>
          );
        })}
      </div>
    </Container>
  );
}
