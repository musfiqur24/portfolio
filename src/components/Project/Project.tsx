import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  BarChart2,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Image as ImageIcon,
  KeyRound,
  Pause,
  Play,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  siDocker,
  siExpress,
  siGithubactions,
  siJavascript,
  siMongodb,
  siNginx,
  siNodedotjs,
  siNextdotjs,
  siPostgresql,
  siPrisma,
  siRedis,
  siReact,
  siSpringboot,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/dist/lenis-react";
import { Container, ImageModal } from "./styles";
import { Reveal } from "../motion/Reveal";
import LaptopStudio from "../../assets/mockups/laptop-studio.png";
import CloudMentor1 from "../../assets/Cloudmentor/1.webp";
import CloudMentor2 from "../../assets/Cloudmentor/2.webp";
import CloudMentor3 from "../../assets/Cloudmentor/3.webp";
import CloudMentor4 from "../../assets/Cloudmentor/4.webp";
import Deena1 from "../../assets/Deena/1.webp";
import Deena2 from "../../assets/Deena/2.webp";
import Deena3 from "../../assets/Deena/3.webp";
import Deena4 from "../../assets/Deena/4.webp";
import Deena5 from "../../assets/Deena/5.webp";
import Microfinance1 from "../../assets/Microfinance/1 (1).webp";
import Microfinance2 from "../../assets/Microfinance/1 (2).webp";
import Microfinance3 from "../../assets/Microfinance/1 (3).webp";
import Microfinance4 from "../../assets/Microfinance/1 (4).webp";
import BudgetBuddy1 from "../../assets/Budget_buddy/1 (1).webp";
import BudgetBuddy2 from "../../assets/Budget_buddy/1 (2).webp";
import BudgetBuddy3 from "../../assets/Budget_buddy/1 (3).webp";
import BudgetBuddy4 from "../../assets/Budget_buddy/1 (4).webp";
import BudgetBuddy5 from "../../assets/Budget_buddy/1 (5).webp";
import BudgetBuddy6 from "../../assets/Budget_buddy/1 (6).webp";
import ResolveOps1 from "../../assets/resolveops/1.webp";
import ResolveOps2 from "../../assets/resolveops/2.webp";
import ResolveOps3 from "../../assets/resolveops/3.webp";
import ResolveOps4 from "../../assets/resolveops/4.webp";
import ResolveOps5 from "../../assets/resolveops/5.webp";

type TechIconConfig =
  | { type: "simple"; icon: SimpleIcon }
  | { type: "lucide"; icon: LucideIcon; color: string };

const techIconMap: Record<string, TechIconConfig> = {
  React: { type: "simple", icon: siReact },
  ReactJS: { type: "simple", icon: siReact },
  TypeScript: { type: "simple", icon: siTypescript },
  JavaScript: { type: "simple", icon: siJavascript },
  "Node.js": { type: "simple", icon: siNodedotjs },
  "Express.js": { type: "simple", icon: siExpress },
  "OpenRouter API": { type: "lucide", icon: Sparkles, color: "#8B5CF6" },
  MongoDB: { type: "simple", icon: siMongodb },
  Docker: { type: "simple", icon: siDocker },
  Nginx: { type: "simple", icon: siNginx },
  "AWS Lambda": { type: "lucide", icon: Zap, color: "#FF9900" },
  AWS: { type: "lucide", icon: Cloud, color: "#FF9900" },
  "GitHub Actions CI/CD": { type: "simple", icon: siGithubactions },
  "Java Spring Boot": { type: "simple", icon: siSpringboot },
  "Spring Boot": { type: "simple", icon: siSpringboot },
  Oracle: { type: "lucide", icon: Database, color: "#F80000" },
  "Oracle Database": { type: "lucide", icon: Database, color: "#F80000" },
  "Jaspersoft Studio": { type: "lucide", icon: BarChart2, color: "#00A3E0" },
  "Passport.js OAuth": { type: "lucide", icon: KeyRound, color: "#34E27A" },
  "Next.js": { type: "simple", icon: siNextdotjs },
  PostgreSQL: { type: "simple", icon: siPostgresql },
  Prisma: { type: "simple", icon: siPrisma },
  Redis: { type: "simple", icon: siRedis },
};

function renderTechIcon(name: string) {
  const match = techIconMap[name];
  if (!match) return null;

  if (match.type === "simple") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill={`#${match.icon.hex}`}
        className="tech-icon"
        aria-hidden="true"
        style={{ color: `#${match.icon.hex}` }}
      >
        <path d={match.icon.path} />
      </svg>
    );
  }

  const LucideComp = match.icon;
  return <LucideComp size={13} strokeWidth={2.2} className="tech-icon" aria-hidden="true" style={{ color: match.color }} />;
}

type ProjectLink = {
  href: string;
  label: string;
  type: "source" | "preview";
};

type ProjectDetails = {
  title: string;
  images: string[];
  imageAlt: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
};

const projects: ProjectDetails[] = [
  {
    title: "CloudMentor",
    images: [CloudMentor1, CloudMentor2, CloudMentor3, CloudMentor4],
    imageAlt: "CloudMentor AI-powered study workspace and dashboard",
    description:
      "An AI-powered study workspace that turns uploaded notes and PDFs into quizzes, flashcards, and personalized study plans, with secure accounts and private study history.",
    technologies: [
      "React",
      "Node.js",
      "OpenRouter API",
      "MongoDB",
      "Docker",
      "Nginx",
      "AWS Lambda",
      "GitHub Actions CI/CD",
    ],
    links: [
      {
        href: "https://github.com/musfiqur24/cloud_mentor",
        label: "View CloudMentor source on GitHub",
        type: "source",
      },
    ],
  },
  {
    title: "Digital Education Enclave For All (DEENA)",
    images: [Deena1, Deena2, Deena3, Deena4, Deena5],
    imageAlt: "DEENA project screenshot",
    description:
      "An education management platform bringing admissions, academic records, attendance, and fee collection into one English/Bangla interface. Includes topic-level performance analysis, Excel marks import/export, institutional accounting, and financial reports.",
    technologies: ["React", "TypeScript", "Ant Design", "Spring Boot", "Oracle", "JasperReports", "Docker"],
    links: [
      { href: "https://api.benchmarksoftwarebd.com:9443/deena/user/login", label: "View DEENA", type: "preview" },
    ],
  },
  {
    title: "Microfinance Monitor",
    images: [Microfinance1, Microfinance2, Microfinance3, Microfinance4],
    imageAlt: "Microfinance Monitor lending and collections dashboard",
    description:
      "An English/Bangla microfinance platform for PKSF partner NGOs including RIC, SNF, NDP, and SKS. Helps branch staff manage members, loan proposals, repayments, and savings, with balance validation, service-charge and rebate calculations, and collection dashboards.",
    technologies: ["React", "TypeScript", "Spring Boot", "Oracle Database", "Redis", "Docker"],
    links: [
      {
        href: "https://jdev-test.benchmarksoftwarebd.com/",
        label: "View Microfinance Monitor",
        type: "preview",
      },
    ],
  },
  {
    title: "Budget Buddy",
    images: [BudgetBuddy1, BudgetBuddy2, BudgetBuddy3, BudgetBuddy4, BudgetBuddy5, BudgetBuddy6],
    imageAlt: "Budget Buddy personal finance dashboard",
    description:
      "A personal finance dashboard for tracking income, expenses, budgets, lending, and borrowing. Category-based spending limits, budget alerts, and transaction history help users understand cash flow and manage financial commitments.",
    technologies: [
      "React",
      "Express.js",
      "MongoDB",
      "AWS",
      "Nginx",
      "Docker",
      "GitHub Actions CI/CD",
      "Passport.js OAuth",
    ],
    links: [
      {
        href: "https://budget-buddy.mywire.org/",
        label: "View Budget Buddy",
        type: "preview",
      },
    ],
  },
  {
    title: "ResolveOps",
    images: [ResolveOps1, ResolveOps2, ResolveOps3, ResolveOps4, ResolveOps5],
    imageAlt: "ResolveOps incident operations dashboard",
    description:
      "An incident operations platform for tracking issues, coordinating on-call teams, and monitoring status in real time. Teams can prioritize incidents, assign responders, and follow resolution progress from one dashboard.",
    technologies: ["React", "Express.js", "MongoDB", "Docker"],
    links: [
      {
        href: "https://github.com/musfiqur24/ResolveOps",
        label: "View ResolveOps source on GitHub",
        type: "source",
      },
    ],
  },
  {
    title: "Feed Track",
    images: [],
    imageAlt: "Feed Track inventory and production dashboard",
    description:
      "An inventory and production management system built for NDP's feed manufacturing operations. Connects procurement and weighbridge verification with warehouse stock, versioned feed recipes, production costs and waste, and sales dispatch, with lot traceability and organization-specific permissions.",
    technologies: ["React", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Docker", "GitHub Actions CI/CD"],
    links: [],
  },
  {
    title: "Get Protocol",
    images: [],
    imageAlt: "Get Protocol patient portal",
    description:
      "A patient portal connecting treatment intake and bloodwork uploads with consultations, prescriptions, and medication purchases. Integrates patient progress, appointment scheduling, subscriptions, and support with HubSpot, Google Calendar, and eWAY payments.",
    technologies: ["Next.js", "TypeScript", "Medusa", "PostgreSQL", "Clerk", "HubSpot", "Docker", "GitHub Actions CI/CD"],
    links: [],
  },
];

function ScreenshotPlaceholder({ title }: { title: string }) {
  return (
    <div className="project-image-placeholder">
      <ImageIcon size={32} strokeWidth={1.5} aria-hidden="true" />
      <strong>{title}</strong>
      <span>Screenshots coming soon</span>
    </div>
  );
}

export function Project() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const lenis = useLenis();
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPreviewHovered, setIsPreviewHovered] = useState(false);
  const [isPreviewFocused, setIsPreviewFocused] = useState(false);
  const [isPreviewPaused, setIsPreviewPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const [selectedImage, setSelectedImage] = useState<{ project: ProjectDetails; index: number } | null>(null);
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeImageButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const projectTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeProject = projects[activeIndex];
  const selectedImageProject = selectedImage?.project ?? null;
  const projectProgressStyle = {
    gridTemplateColumns: `repeat(${projects.length}, minmax(0, 1fr))`,
  };

  useEffect(() => {
    activeProject.images.forEach((src) => {
      const image = new Image();
      image.src = src;
      image.decode?.().catch(() => undefined);
    });
  }, [activeProject]);

  useEffect(() => {
    if (prefersReducedMotion || isPreviewHovered || isPreviewFocused || isPreviewPaused || selectedImageProject) return;

    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveImageIndex(0);
      setActiveIndex((index) => (index + 1) % projects.length);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, prefersReducedMotion, isPreviewHovered, isPreviewFocused, isPreviewPaused, selectedImageProject]);

  useEffect(() => {
    if (prefersReducedMotion || isPreviewHovered || isPreviewFocused || isPreviewPaused || selectedImageProject || activeProject.images.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveImageIndex((index) => (index + 1) % activeProject.images.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [activeProject, activeImageIndex, prefersReducedMotion, isPreviewHovered, isPreviewFocused, isPreviewPaused, selectedImageProject]);

  useEffect(() => {
    if (!selectedImageProject) return;

    const previousOverflow = document.body.style.overflow;
    const wasLenisStopped = lenis?.isStopped;
    const background = document.getElementById("root");
    const wasBackgroundInert = background?.hasAttribute("inert") ?? false;
    background?.setAttribute("inert", "");
    const focusFrame = window.requestAnimationFrame(() => closeImageButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        const controls = modalRef.current?.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedImage(null);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedImage((current) => current && ({
          ...current,
          index: (current.index - 1 + current.project.images.length) % current.project.images.length,
        }));
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedImage((current) => current && ({
          ...current,
          index: (current.index + 1) % current.project.images.length,
        }));
      }
    };

    document.body.style.overflow = "hidden";
    lenis?.stop();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      if (!wasLenisStopped) lenis?.start();
      if (!wasBackgroundInert) background?.removeAttribute("inert");
      document.removeEventListener("keydown", handleKeyDown);
      imageTriggerRef.current?.focus();
    };
  }, [lenis, selectedImageProject]);

  const showPrevious = () => {
    setDirection(-1);
    setActiveImageIndex(0);
    setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  };

  const showNext = () => {
    setDirection(1);
    setActiveImageIndex(0);
    setActiveIndex((index) => (index + 1) % projects.length);
  };

  const selectProject = (index: number) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveImageIndex(0);
    setActiveIndex(index);
  };

  const openFullImage = (project: ProjectDetails, trigger: HTMLButtonElement, imageIndex = 0) => {
    if (!project.images.length) return;
    imageTriggerRef.current = trigger;
    setSelectedImage({ project, index: imageIndex });
  };

  const closeFullImage = () => setSelectedImage(null);

  const changeModalImage = (step: number) => {
    setSelectedImage((current) => current && ({
      ...current,
      index: (current.index + step + current.project.images.length) % current.project.images.length,
    }));
  };

  return (
    <Container id="project">
      <Reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / Build log</span>
            <h2>Projects shipped with purpose</h2>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <section className="project-deck" aria-label="All projects">
          {projects.map((project, index) => (
            <m.article
              className="project-deck-card"
              key={project.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.42, delay: index * 0.06 }}
            >
              <div className="project-deck-copy">
                <div className="project-topline">
                  <span className="project-label">{String(index + 1).padStart(2, "0")} / Build</span>
                  <span className="project-count">{project.technologies.length} technologies</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-stack">
                  <span className="stack-label">Built with</span>
                  <ul className="tech-list">
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        {renderTechIcon(technology)}
                        <span>{technology}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="project-links">
                  {project.links.map((link) => {
                    const LinkIcon = link.type === "source" ? Code2 : ExternalLink;
                    return <m.a href={link.href} key={link.href} target="_blank" rel="noreferrer" aria-label={link.label} whileHover={prefersReducedMotion ? undefined : { y: -2 }}><LinkIcon size={17} aria-hidden="true" />{link.type === "source" ? "View source" : "View project"}</m.a>;
                  })}
                </div>
              </div>
              <div className="project-preview">
                <div className="browser-bar" aria-hidden="true"><span /><span /><span /></div>
                {project.images.length ? (
                <button
                  type="button"
                  className="project-image"
                  onClick={(event) => openFullImage(project, event.currentTarget)}
                  aria-label={`Open ${project.title} image gallery`}
                >
                  <img src={project.images[0]} alt={project.imageAlt} loading={index === 0 ? "eager" : "lazy"} />
                  {project.images.length > 1 && <span className="image-count">1 / {project.images.length}</span>}
                </button>
                ) : <ScreenshotPlaceholder title={project.title} />}
              </div>
            </m.article>
          ))}
        </section>
      </Reveal>

      <Reveal delay={0.1}>
        <section
          className="project-carousel"
          aria-roledescription="carousel"
          aria-label="Featured projects"
        >
          <span className="project-carousel-page project-carousel-page--three" aria-hidden="true" />
          <span className="project-carousel-page project-carousel-page--four" aria-hidden="true" />

          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <m.article
              key={activeProject.title}
              id="project-carousel-panel"
              role="tabpanel"
              aria-labelledby={`project-tab-${activeIndex}`}
              className="project-slide"
              custom={direction}
              variants={{
                enter: (step: number) => ({ opacity: prefersReducedMotion ? 1 : 0, x: prefersReducedMotion ? 0 : step * 14 }),
                visible: { opacity: 1, x: 0, transition: { duration: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] } },
                leave: (step: number) => ({ opacity: 0, x: prefersReducedMotion ? 0 : step * -10, transition: { duration: prefersReducedMotion ? 0 : 0.18, ease: "easeInOut" } }),
              }}
              initial="enter"
              animate="visible"
              exit="leave"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) < 60) return;
                if (info.offset.x < 0) showNext();
                else showPrevious();
              }}
            >
              <header className="project-card-header">
                <div className="project-topline">
                  <span className="project-label">Featured build</span>
                  <div className="project-header-actions">
                    {activeProject.links.length > 0 && <div className="project-links">
                      {activeProject.links.map((link) => {
                        const LinkIcon = link.type === "source" ? Code2 : ExternalLink;

                        return (
                          <m.a
                            href={link.href}
                            key={link.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={link.label}
                            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                          >
                            <LinkIcon size={17} strokeWidth={2} aria-hidden="true" />
                            {link.type === "source" ? "View source" : "View project"}
                          </m.a>
                        );
                      })}
                    </div>}
                  <span className="project-count" aria-live="polite">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                  </div>
                </div>

                <h3>{activeProject.title}</h3>
              </header>

              <div className="project-copy">
                <div className="project-overview">
                  <span className="stack-label">Overview</span>
                  <p className="project-description">{activeProject.description}</p>
                </div>
                <div className="project-stack">
                  <span className="stack-label">Built with</span>
                  <ul className="tech-list">
                    {activeProject.technologies.map((technology) => (
                      <li key={technology}>
                        {renderTechIcon(technology)}
                        <span>{technology}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              <div
                className="project-preview laptop-mockup"
                onFocusCapture={() => setIsPreviewFocused(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPreviewFocused(false);
                }}
              >
                <div className="laptop-device">
                  <img className="laptop-device__frame" src={LaptopStudio} alt="" aria-hidden="true" width={1536} height={1024} />
                  <div className="laptop-screen">
                <div
                  className="project-image-slider"
                  onMouseEnter={() => setIsPreviewHovered(true)}
                  onMouseLeave={() => setIsPreviewHovered(false)}
                  onPointerDown={(event) => event.stopPropagation()}
                >
                  {activeProject.images.length ? <button
                    type="button"
                    className="project-image"
                    onClick={(event) => openFullImage(activeProject, event.currentTarget, activeImageIndex)}
                    aria-label={`Open image ${activeImageIndex + 1} of ${activeProject.images.length} for ${activeProject.title}`}
                  >
                    <AnimatePresence initial={false} mode="sync">
                      <m.img
                        key={activeProject.images[activeImageIndex]}
                        src={activeProject.images[activeImageIndex]}
                        alt={`${activeProject.imageAlt} (${activeImageIndex + 1} of ${activeProject.images.length})`}
                        loading="eager"
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 1 }}
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 1.2,
                          ease: "easeInOut",
                        }}
                      />
                    </AnimatePresence>
                  </button> : <ScreenshotPlaceholder title={activeProject.title} />}
                </div>
                </div>
                </div>

              </div>
            </m.article>
          </AnimatePresence>

          <div className="carousel-footer">
            <div
              className="slide-progress"
              role="tablist"
              aria-label="Choose a featured project"
              style={projectProgressStyle}
              onKeyDown={(event) => {
                const focusedIndex = projectTabRefs.current.indexOf(document.activeElement as HTMLButtonElement);
                let nextIndex = focusedIndex;
                if (event.key === "ArrowRight") nextIndex = (focusedIndex + 1) % projects.length;
                else if (event.key === "ArrowLeft") nextIndex = (focusedIndex - 1 + projects.length) % projects.length;
                else if (event.key === "Home") nextIndex = 0;
                else if (event.key === "End") nextIndex = projects.length - 1;
                else return;
                event.preventDefault();
                selectProject(nextIndex);
                projectTabRefs.current[nextIndex]?.focus();
              }}
            >
              {projects.map((project, index) => (
                <button
                  type="button"
                  key={project.title}
                  role="tab"
                  id={`project-tab-${index}`}
                  ref={(element) => { projectTabRefs.current[index] = element; }}
                  tabIndex={index === activeIndex ? 0 : -1}
                  aria-selected={index === activeIndex}
                  aria-controls="project-carousel-panel"
                  aria-label={`Show ${project.title}`}
                  className={index === activeIndex ? "is-active" : undefined}
                  onClick={() => selectProject(index)}
                >
                  <m.span
                    className="progress-fill"
                    animate={{ scaleX: index === activeIndex ? 1 : 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: "easeOut" }}
                  />
                </button>
              ))}
            </div>

                  {activeProject.images.length > 1 && (
                    <div
                      className="preview-dots project-image-dots"
                      role="group"
                      aria-label={`Choose a ${activeProject.title} image`}
                      onFocusCapture={() => setIsPreviewFocused(true)}
                      onBlurCapture={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPreviewFocused(false);
                      }}
                    >
                      {activeProject.images.map((image, index) => (
                        <button
                          type="button"
                          key={image}
                          className={index === activeImageIndex ? "is-active" : undefined}
                          onPointerDown={(event) => event.stopPropagation()}
                          onClick={() => setActiveImageIndex(index)}
                          aria-label={`Show image ${index + 1}`}
                          aria-current={index === activeImageIndex ? "true" : undefined}
                        />
                      ))}
                    </div>
                  )}

            <div className="carousel-controls">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPreviewPaused((paused) => !paused)}
                  aria-label={isPreviewPaused ? "Play project slideshow" : "Pause project slideshow"}
                  aria-pressed={isPreviewPaused}
                >
                  {isPreviewPaused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
                </button>
              )}
              <m.button
                type="button"
                aria-label="Show previous project"
                onClick={showPrevious}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.06, x: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              >
                <ArrowLeft size={22} strokeWidth={2.1} aria-hidden="true" />
              </m.button>
              <m.button
                type="button"
                aria-label="Show next project"
                onClick={showNext}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.06, x: 1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              >
                <ArrowRight size={22} strokeWidth={2.1} aria-hidden="true" />
              </m.button>
            </div>
          </div>
        </section>
      </Reveal>

      {typeof document !== "undefined" && createPortal(
        selectedImage ? (
          <ImageModal
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeFullImage();
            }}
          >
            <div
              ref={modalRef}
              className="image-modal__dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="image-modal-title"
            >
              <h3 id="image-modal-title" className="sr-only">
                {selectedImage.project.title} image gallery
              </h3>
              <button
                type="button"
                className="image-modal__close"
                onClick={closeFullImage}
                aria-label="Close full image"
                ref={closeImageButtonRef}
              >
                <X size={22} aria-hidden="true" />
              </button>
              <div className="image-modal__stage">
                <AnimatePresence initial={false} mode="sync">
                  <m.img
                    key={selectedImage.project.images[selectedImage.index]}
                    className="image-modal__image"
                    src={selectedImage.project.images[selectedImage.index]}
                    alt={`${selectedImage.project.imageAlt} (${selectedImage.index + 1} of ${selectedImage.project.images.length})`}
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 1 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: "easeOut" }}
                  />
                </AnimatePresence>
              </div>
              {selectedImage.project.images.length > 1 && (
                <>
                  <button type="button" className="image-modal__arrow image-modal__arrow--previous" onClick={() => changeModalImage(-1)} aria-label="Show previous image">
                    <ArrowLeft size={24} aria-hidden="true" />
                  </button>
                  <button type="button" className="image-modal__arrow image-modal__arrow--next" onClick={() => changeModalImage(1)} aria-label="Show next image">
                    <ArrowRight size={24} aria-hidden="true" />
                  </button>
                  <span className="image-modal__count" aria-live="polite">
                    {selectedImage.index + 1} / {selectedImage.project.images.length}
                  </span>
                </>
              )}
            </div>
          </ImageModal>
        ) : null,
        document.body
      )}
    </Container>
  );
}
