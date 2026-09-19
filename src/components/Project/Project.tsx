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
  KeyRound,
  Sparkles,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  siDocker,
  siExpress,
  siFirebase,
  siFlutter,
  siGithubactions,
  siJavascript,
  siMongodb,
  siNginx,
  siNodedotjs,
  siReact,
  siSpringboot,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/dist/lenis-react";
import { Container, ImageModal } from "./styles";
import { Reveal } from "../motion/Reveal";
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
import Utmgo from "../../assets/Utmgo.jpg";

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
  Flutter: { type: "simple", icon: siFlutter },
  Firebase: { type: "simple", icon: siFirebase },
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
      "CloudMentor is an AI-powered learning workspace that helps students understand difficult topics, turn uploaded study materials into interactive quizzes and flashcards, and build structured study plans. With secure accounts and private study history, learners can upload text files or searchable PDFs to generate level-based quizzes with answer auditing, active recall flashcards, and personalized study schedules.",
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
      "A comprehensive academic information and management system that streamlines admission, registration, fee collection, financial services, and reporting in one secure platform.",
    technologies: ["ReactJS", "TypeScript", "Java Spring Boot", "Oracle", "Jaspersoft Studio"],
    links: [
      { href: "https://api.benchmarksoftwarebd.com:9443/deena/user/login", label: "View DEENA", type: "preview" },
    ],
  },
  {
    title: "Microfinance Monitor",
    images: [Microfinance1, Microfinance2, Microfinance3, Microfinance4],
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
    images: [BudgetBuddy1, BudgetBuddy2, BudgetBuddy3, BudgetBuddy4, BudgetBuddy5, BudgetBuddy6],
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
    images: [ResolveOps1, ResolveOps2, ResolveOps3, ResolveOps4, ResolveOps5],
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
    images: [Utmgo],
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
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPreviewHovered, setIsPreviewHovered] = useState(false);
  const [direction, setDirection] = useState(1);
  const [selectedImage, setSelectedImage] = useState<{ project: ProjectDetails; index: number } | null>(null);
  const imageTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeImageButtonRef = useRef<HTMLButtonElement | null>(null);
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
    if (isPreviewHovered || activeProject.images.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveImageIndex((index) => (index + 1) % activeProject.images.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [activeProject, isPreviewHovered]);

  useEffect(() => {
    if (!selectedImageProject) return;

    const previousOverflow = document.body.style.overflow;
    const focusFrame = window.requestAnimationFrame(() => closeImageButtonRef.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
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
      lenis?.start();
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
                <button
                  type="button"
                  className="project-image"
                  onClick={(event) => openFullImage(project, event.currentTarget)}
                  aria-label={`Open ${project.title} image gallery`}
                >
                  <img src={project.images[0]} alt={project.imageAlt} loading={index === 0 ? "eager" : "lazy"} />
                  {project.images.length > 1 && <span className="image-count">1 / {project.images.length}</span>}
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
                      <li key={technology}>
                        {renderTechIcon(technology)}
                        <span>{technology}</span>
                      </li>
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
                <div
                  className="project-image-slider"
                  onMouseEnter={() => setIsPreviewHovered(true)}
                  onMouseLeave={() => setIsPreviewHovered(false)}
                >
                  <button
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
                        loading={activeIndex === 0 ? "eager" : "lazy"}
                        initial={prefersReducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0.01 : 0.35,
                          ease: "easeInOut",
                        }}
                      />
                    </AnimatePresence>
                  </button>

                  {activeProject.images.length > 1 && (
                    <div className="preview-dots" aria-label={`Choose a ${activeProject.title} image`}>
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
        selectedImage ? (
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
                <AnimatePresence initial={false} mode="wait">
                  <m.img
                    key={selectedImage.project.images[selectedImage.index]}
                    className="image-modal__image"
                    src={selectedImage.project.images[selectedImage.index]}
                    alt={`${selectedImage.project.imageAlt} (${selectedImage.index + 1} of ${selectedImage.project.images.length})`}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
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
