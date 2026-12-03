import { useLayoutEffect, useRef } from "react";
import { m, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Code2 } from "lucide-react";
import { Container } from "./styles";
import { Reveal } from "../motion/Reveal";
import Musfiqur from "../../assets/Musfiqur.png";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const heroRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const scope = heroRef.current;

    if (!scope || prefersReducedMotion) {
      return;
    }

    const context = gsap.context(() => {
      const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });

      entrance
        .from(".visual-parallax", {
          autoAlpha: 0,
          y: 34,
          scale: 0.96,
          duration: 0.82,
        })
        .from(
          ".visual-note",
          {
            autoAlpha: 0,
            y: 18,
            scale: 0.92,
            duration: 0.46,
            stagger: 0.12,
          },
          "-=0.36"
        );

      gsap.to(".orbit-one", {
        rotation: 360,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".orbit-two", {
        rotation: -360,
        duration: 38,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".portrait-frame", {
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: scope,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, scope);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <Container id="home" ref={heroRef}>
      <div className="hero-copy">
        <Reveal delay={0.04}>
          <div className="engineer-signature" aria-label="Engineering focus">
            <div className="signature-bar" aria-hidden="true"><i /><i /><i /><span>engineer.ts</span></div>
            <p className="hero-kicker">Software Engineer</p>
            <p className="code-twist">
              <span>const</span> engineer = &#123; stack: [
              <strong>&quot;Java&quot;, &quot;Node.js&quot;, &quot;React&quot;</strong>], ships: <strong>&quot;reliable systems&quot;</strong> &#125;;
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <h1>
            Engineering scalable systems. <span>Delivering real impact.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="hero-description">
            I&apos;m Musfiqur Rahman, a software engineer specializing in backend
            development, enterprise applications, system integrations and DevOps.
            I turn complex business challenges into reliable, scalable and
            production-ready solutions.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="hero-usp" aria-label="Profile highlights">
            <m.div className="usp-card" whileHover={prefersReducedMotion ? undefined : { y: -3 }}>
              <strong>Backend Engineering</strong>
              <span>Scalable APIs &amp; services</span>
            </m.div>
            <m.div className="usp-card" whileHover={prefersReducedMotion ? undefined : { y: -3 }}>
              <strong>System Integrations</strong>
              <span>Connected business platforms</span>
            </m.div>
            <m.div className="usp-card" whileHover={prefersReducedMotion ? undefined : { y: -3 }}>
              <strong>DevOps &amp; Cloud</strong>
              <span>From code to production</span>
            </m.div>
            <m.div className="usp-card" whileHover={prefersReducedMotion ? undefined : { y: -3 }}>
              <strong>Enterprise Solutions</strong>
              <span>Real-world business impact</span>
            </m.div>
          </div>
        </Reveal>

        <Reveal delay={0.28}>
          <div className="hero-actions">
            <m.a
              href="#project"
              className="button primary-action"
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            >
              View my work
            </m.a>
            <m.a
              href="https://github.com/musfiqur24"
              className="secondary-action"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub (opens in a new tab)"
              whileHover={prefersReducedMotion ? undefined : { x: 4 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            >
              <Code2 size={18} strokeWidth={2.1} aria-hidden="true" />
              GitHub <ArrowUpRight size={17} strokeWidth={2.1} aria-hidden="true" />
            </m.a>
          </div>
        </Reveal>
      </div>

      <div className="hero-visual">
        <div className="visual-parallax">
          <div className="visual-orbit orbit-one" aria-hidden="true" />
          <div className="visual-orbit orbit-two" aria-hidden="true" />
          <div className="portrait-frame">
            <div className="portrait-topbar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <m.img
              src={Musfiqur}
              alt="Musfiqur Rahman"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02, y: -4 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            />
          </div>
          <div className="visual-note availability-note">
            <span className="note-dot" aria-hidden="true" />
            <div>
              <strong>Open to collaborate</strong>
              <small>Web & enterprise systems</small>
            </div>
          </div>
          <div className="visual-note stack-note">
            <small>Core stack</small>
            <strong>Java Full Stack &middot; MERN</strong>
            <span>Java / React / SQL</span>
          </div>
        </div>
      </div>
    </Container>
  );
}
