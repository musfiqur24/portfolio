import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Code2, ExternalLink, X } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/dist/lenis-react";
import { Container, ImageModal } from "./styles";
import { Reveal } from "../motion/Reveal";
import Deena from "../../assets/Deena.png";
import MicrofinanceMonitor from "../../assets/MicroFinance_Monitor.png";
import BudgetBuddy from "../../assets/budgetbuddy.png";
import ResolveOps from "../../assets/resolveops.png";
import Utmgo from "../../assets/Utmgo.jpg";

type ProjectLink = {
  href: string;
  label: string;
  type: "source" | "preview";
};

type ProjectDetails = {
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
};

const projects: ProjectDetails[] = [
  {
    title: "Digital Education Enclave For All (DEENA)",
    image: Deena,
    imageAlt: "DEENA project screenshot",
    description:
      "A comprehensive academic information and management system that streamlines admission, registration, fee collection, financial services, and reporting in one secure platform.",
    technologies: ["ReactJS", "TypeScript", "Java Spring Boot", "Oracle", "Jaspersoft Studio"],
    links: [
      { href: "https://api.benchmarksoftwarebd.com:9443/deena/user/login", label: "View DEENA", type: "preview" },
    ],
  },
  {
    title: "Microfinance Monitor",
    image: MicrofinanceMonitor,
    imageAlt: "Microfinance Monitor lending and collections dashboard",
    description:
      "Microfinance Monitor helps NGOs manage complete lending and collection operations—from member registration and loan proposals to loan creation, regular and irregular collections, and repayment tracking. Built for field teams and Credit Officers, it shows who to collect from, when to collect, how much is due, and the progress of every loan across communities throughout Bangladesh.",
    technologies: ["React", "Spring Boot", "Oracle Database"],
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
    image: BudgetBuddy,
    imageAlt: "Budget Buddy personal finance dashboard",
    description:
      "Budget Buddy is a personal-finance web app that brings daily income, expenses, budgets, lending, and borrowing into one dashboard. Users can record transactions, organize spending by category, set budget limits, and receive alerts before a category overspends. A financial overview and transaction history make it easier to understand cash flow, monitor commitments, and keep a clear record of money moving between people.",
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
    image: ResolveOps,
    imageAlt: "ResolveOps incident operations dashboard",
    description:
      "ResolveOps is an incident operations platform designed to help teams respond to operational issues with clarity and speed. It centralizes incident tracking, on-call coordination, team management, and real-time status monitoring in one workspace. Teams can log and prioritize incidents, assign responders, track resolution progress, manage on-call roles, and review critical operational data from a unified dashboard to reduce response time, improve accountability, and keep incident communication organized.",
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
    title: "UTMGo - A Ride Sharing App",
    image: Utmgo,
    imageAlt: "UTMGo ride sharing app screenshot",
    description:
      "A ride-sharing mobile app for booking rides with GPS navigation, ride requests, accept-or-reject flows, and efficient queue management for daily commuters.",
    technologies: ["Flutter", "Firebase"],
    links: [
      {
        href: "https://github.com/musfiqur24/UTM_Go_backbenchers-",
        label: "View UTMGo source on GitHub",
        type: "source",
      },
    ],
  },
];

export function Project() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const lenis = useLenis();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedImageProject, setSelectedImageProject] = useState<ProjectDetails | null>(null);
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeImageButtonRef = useRef<HTMLButtonElement | null>(null);
  const activeProject = projects[activeIndex];
  const projectProgressStyle = {
    gridTemplateColumns: `repeat(${projects.length}, minmax(0, 1fr))`,
  };

  useEffect(() => {
    if (!selectedImageProject) return;

    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeImageButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedImageProject(null);
      }

      // The close button is the dialog's only interactive element.
      if (event.key === "Tab") {
        event.preventDefault();
        closeImageButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    lenis?.stop();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      document.removeEventListener("keydown", handleKeyDown);
      imageTriggerRef.current?.focus();
    };
  }, [lenis, selectedImageProject]);

  const showPrevious = () => {
    setDirection(-1);
    setActiveIndex((index) => (index - 1 + projects.length) % projects.length);
  };

  const showNext = () => {
    setDirection(1);
    setActiveIndex((index) => (index + 1) % projects.length);
  };

  const selectProject = (index: number) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const openFullImage = (project: ProjectDetails, trigger: HTMLButtonElement) => {
    imageTriggerRef.current = trigger;
    setSelectedImageProject(project);
  };

  const closeFullImage = () => setSelectedImageProject(null);

  return (
    <Container id="project">
      <Reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / Build log</span>
            <h2>Projects shipped with purpose</h2>
          </div>
          <p>
            Production-minded builds shaped around clear workflows, reliable data,
            and interfaces people can use without a manual.
          </p>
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
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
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
                <button
                  type="button"
                  className="project-image"
                  onClick={(event) => openFullImage(project, event.currentTarget)}
                  aria-label={`Open full image for ${project.title}`}
                >
                  <img src={project.image} alt={project.imageAlt} loading={index === 0 ? "eager" : "lazy"} />
                </button>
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

          <AnimatePresence initial={false} mode="wait">
            <m.article
              key={activeProject.title}
              id="project-carousel-panel"
              role="tabpanel"
              className="project-slide"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: direction * 36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -28 }
              }
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.38, ease: "easeOut" }}
              drag={prefersReducedMotion ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) < 60) return;
                if (info.offset.x < 0) showNext();
                else showPrevious();
              }}
            >
              <div className="project-copy">
                <div className="project-topline">
                  <span className="project-label">Featured build // in production</span>
                  <span className="project-count" aria-live="polite">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>

                <h3>{activeProject.title}</h3>
                <p className="project-description">{activeProject.description}</p>

                <div className="project-stack">
                  <span className="stack-label">Built with</span>
                  <ul className="tech-list">
                    {activeProject.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-links">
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
                </div>
              </div>

              <div className="project-preview">
                <div className="browser-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <button
                  type="button"
                  className="project-image"
                  onClick={(event) => openFullImage(activeProject, event.currentTarget)}
                  aria-label={`Open full image for ${activeProject.title}`}
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    loading={activeIndex === 0 ? "eager" : "lazy"}
                  />
                </button>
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
                if (event.key === "ArrowRight") {
                  event.preventDefault();
                  showNext();
                }
                if (event.key === "ArrowLeft") {
                  event.preventDefault();
                  showPrevious();
                }
              }}
            >
              {projects.map((project, index) => (
                <button
                  type="button"
                  key={project.title}
                  role="tab"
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

            <div className="carousel-controls">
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
        selectedImageProject ? (
          <ImageModal
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeFullImage();
            }}
          >
            <div
              className="image-modal__dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="image-modal-title"
            >
              <h3 id="image-modal-title" className="sr-only">
                Full image for {selectedImageProject.title}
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
              <img
                className="image-modal__image"
                src={selectedImageProject.image}
                alt={selectedImageProject.imageAlt}
              />
            </div>
          </ImageModal>
        ) : null,
        document.body
      )}
    </Container>
  );
}
