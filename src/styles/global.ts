import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root {
    --black: #09111f;
    --background: #09111f;
    --surface: rgba(17, 29, 49, 0.76);
    --surface-solid: #111d31;
    --card-bg: #14223a;
    --card-bg-hover: #182a46;
    --card-surface: #14223a;
    --border: rgba(165, 190, 224, 0.16);
    --text-color: #f6f9ff;
    --text-secondary: #a8b7ce;
    --green: #42dca0;
    --green-strong: #24bd81;
    --pink: #8e7dff;
    --blue: #4aa3ff;
    --highlight-start: #2e9a73;
    --highlight-end: #14504a;
    --highlight-mid: #267a65;
    --section-start: #142b4a;
    --section-end: #0f1c33;
    --section-accent-start: #1c5260;
    --section-accent-end: #143746;
    --research-highlight-start: #244f78;
    --research-highlight-end: #152f4d;
    --research-highlight-mid: #1d4167;
    --shadow: 0 2.4rem 7rem rgba(0, 0, 0, 0.22);

    color-scheme: dark;
    scroll-padding-top: 7.2rem;

    &.light {
      --black: #18201b;
      --background: #f7f4ee;
      --surface: rgba(242, 236, 227, 0.88);
      --surface-solid: #ede5da;
      --card-bg: #f4efe6;
      --card-bg-hover: #e7dfd2;
      --card-surface: #fcfaf7;
      --border: rgba(36, 50, 41, 0.14);
      --text-color: #18201b;
      --text-secondary: #58655e;
      --green: #1b4332;
      --green-strong: #143527;
      --pink: #c86432;
      --blue: #275543;
      --highlight-start: #1b4332;
      --highlight-end: #122d22;
      --highlight-mid: #255943;
      --section-start: #ede5da;
      --section-end: #dfd6c7;
      --section-accent-start: #1b4332;
      --section-accent-end: #122d22;
      --research-highlight-start: #1b4332;
      --research-highlight-end: #122d22;
      --research-highlight-mid: #255943;
      --shadow: 0 1.8rem 4.8rem rgba(28, 38, 32, 0.08);

      color-scheme: light;

      body {
        background:
          radial-gradient(circle at 8% 2%, rgba(237, 230, 218, 0.95), transparent 32%),
          radial-gradient(circle at 86% 12%, rgba(27, 67, 50, 0.08), transparent 30%),
          radial-gradient(circle at 52% 88%, rgba(200, 100, 50, 0.06), transparent 34%),
          var(--background);
      }

      button,
      .button {
        color: #ffffff;
      }

      ::selection {
        background: #1b4332;
        color: #fcfaf7;
      }

      header.header-fixed {
        background: linear-gradient(
          108deg,
          #132e23 0%,
          #1b4332 50%,
          #255743 100%
        );
        border-bottom-color: rgba(255, 255, 255, 0.22);
        box-shadow: 0 0.9rem 2.4rem rgba(19, 46, 35, 0.22);

        .brand-mark {
          border-color: rgba(255, 255, 255, 0.42);
          background: rgba(255, 255, 255, 0.12);
          color: #f7fbf8;
        }

        .brand-copy,
        .theme-toggle {
          color: #f7fbf8;
        }

        .theme-toggle,
        .menu {
          border-color: rgba(255, 255, 255, 0.32);
          background: rgba(255, 255, 255, 0.12);
        }

        .menu::before,
        .menu::after,
        .menu span {
          background: #f7fbf8;
        }

        .theme-toggle:hover {
          border-color: rgba(255, 255, 255, 0.58);
          color: #ffffff;
        }

        @media (min-width: 961px) {
          nav a,
          nav .resume-link {
            color: rgba(255, 255, 255, 0.9);

            &::after {
              background: #d4e7dc;
            }

            &.resume-link {
              border-color: rgba(255, 255, 255, 0.38);
              background: rgba(255, 255, 255, 0.09);
              color: #ffffff;
            }

            &.resume-link:hover {
              border-color: rgba(255, 255, 255, 0.64);
              background: rgba(255, 255, 255, 0.16);
              color: #ffffff;
            }
          }
        }
      }

      main [id^="tsparticles"] {
        opacity: 0.5;
      }

      main .about-layout,
      main .education-panel,
      main .skills-panel,
      main .project,
      main .contact-panel,
      main form,
      .footer.footer {
        border-color: var(--border);
        box-shadow: var(--shadow);
      }

      main .about-layout,
      main .education-panel,
      main .project,
      main .contact-panel,
      main form {
        background: var(--card-surface);
      }

      main .education-panel {
        background: #fcfaf7;
      }

      main .about-layout {
        background:
          radial-gradient(circle at 0% 0%, rgba(27, 67, 50, 0.07), transparent 34rem),
          var(--surface-solid);
      }

      main .education-panel,
      main .skills-panel,
      main .project,
      main .contact-panel,
      main form {
        background: var(--surface-solid);
      }

      main .hability,
      main .project-links a,
      main .contact-card,
      main input,
      main textarea {
        border-color: var(--border);
        background: var(--card-bg-hover);
      }

      main .portrait-frame {
        border-color: var(--border);
        background:
          linear-gradient(145deg, #f4efe6, #ded5c5 55%, #ccc0ae),
          var(--card-bg);
        box-shadow: var(--shadow);
      }

      main .project-preview {
        border: 0;
        background: transparent;
        box-shadow: none;
      }

      main .carousel-controls button,
      main .certification-controls button {
        border-color: rgba(27, 67, 50, 0.28);
        background: #1b4332;
        color: #ffffff;
        box-shadow: 0 0.8rem 2rem rgba(27, 67, 50, 0.18);

        &:hover {
          border-color: #143527;
          background: #143527;
          color: #ffffff;
        }
      }

      main .visual-note {
        border-color: var(--border);
        background: #fcfaf7;
        box-shadow: var(--shadow);
      }

      footer.footer {
        background: rgba(247, 244, 238, 0.94);

        .social-media a[aria-label*="GitHub"] img {
          filter: none;
        }
      }
    }
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  #root {
    min-width: 0;
  }

  main section[id] {
    /* The root scroll-padding already clears the fixed navigation. */
    scroll-margin-top: 0;
  }

  main :where(div, article, section) {
    min-width: 0;
  }

  html {
    font-size: 62.5%;
    /* Lenis handles anchor and programmatic scrolling without competing with native CSS smooth-scroll. */
    scroll-behavior: auto;
  }

  body {
    min-width: 320px;
    font-size: 1.6rem;
    -webkit-font-smoothing: antialiased;
    background:
      radial-gradient(circle at 4% 4%, rgba(74, 163, 255, 0.12), transparent 30%),
      radial-gradient(circle at 88% 14%, rgba(66, 220, 160, 0.1), transparent 26%),
      var(--background);
    color: var(--text-color);
    overflow-x: hidden;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  body,
  input,
  textarea,
  button {
    font-family: "Red Hat Display", sans-serif;
    font-weight: 400;
  }

  ::selection {
    background: var(--green);
    color: #07120f;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul,
  li {
    list-style: none;
  }

  button,
  .button {
    border: 0;
    cursor: pointer;
    border-radius: 1.2rem;
    background: var(--green);
    color: #06130e;
    font-weight: 700;
    transition: transform 0.24s ease, filter 0.24s ease, box-shadow 0.24s ease,
      background-color 0.24s ease;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        filter: brightness(1.05);
        box-shadow: 0 1.2rem 2.8rem rgba(66, 220, 160, 0.2);
        transform: translateY(-2px);
      }
    }

    &:active {
      transform: translateY(0);
    }
  }

  button:disabled,
  .button:disabled {
    cursor: not-allowed;
    filter: grayscale(0.4) opacity(0.6);
  }

  a:focus-visible,
  button:focus-visible,
  input:focus-visible,
  textarea:focus-visible {
    outline: 0.3rem solid var(--green);
    outline-offset: 0.35rem;
  }

  .section-kicker {
    color: var(--green);
    font-size: 1.15rem;
    font-weight: 800;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 560px) {
    html {
      font-size: 62.5%;
    }

    body {
      width: 100%;
      min-width: 0;
      overflow-wrap: anywhere;
    }

    img,
    svg,
    video,
    canvas {
      max-width: 100%;
    }

    main > section,
    main .section-heading,
    main .project-carousel,
    main .certification-carousel,
    main .about-layout,
    main .education-panel,
    main .experience-list,
    main .technology-groups,
    main .research-card,
    main .contact-layout,
    main .contact-panel,
    main form {
      width: 100%;
      max-width: 100%;
      min-width: 0;
    }

    main h1 {
      font-size: clamp(3.4rem, 10.5vw, 4.4rem) !important;
      line-height: 1.02;
    }

    main .section-heading h2,
    main .contact-heading h2 {
      font-size: clamp(2.6rem, 8.5vw, 3.5rem) !important;
      line-height: 1.08;
    }

    main h3 {
      font-size: clamp(2rem, 7vw, 2.7rem);
      line-height: 1.12;
    }

    main .project-carousel,
    main .certification-carousel,
    main .about-layout,
    main .education-panel,
    main .technology-group,
    main .research-card,
    main .contact-panel,
    main form {
      border: 1px solid color-mix(in srgb, var(--green) 28%, var(--border));
      border-radius: 1.4rem;
    }

    main p,
    main a,
    main span {
      max-width: 100%;
    }
  }

  @media (max-width: 960px) {
    input,
    textarea,
    select {
      font-size: 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }

    html {
      scroll-behavior: auto;
    }
  }
`;
