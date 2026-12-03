import { css } from "styled-components";

// Share Work's content width and navigation clearance without constraining
// expanded content to a fixed height.
export const sectionLayout = css`
  > section:not(#home):not(#project) {
    margin-top: clamp(6rem, 10vh, 12rem);
    padding-block: 1.6rem 0;
  }

  .experience-list,
  .technology-groups,
  .certification-carousel,
  .research-card,
  .about-layout,
  .about-details,
  .contact-layout {
    width: 100%;
    max-width: 112rem;
    margin-inline: auto;
  }

  > section:not(#home) .section-heading h2,
  .contact-heading h2 {
    font-size: clamp(2.8rem, 3.35vw, 4.2rem);
    line-height: 1.08;
    letter-spacing: -0.05em;
  }

  @media (min-width: 1025px) {
    #home {
      min-height: 0;
      padding-block: 9.6rem 2.4rem;

      h1 {
        font-size: clamp(3.6rem, 4.2vw, 5.2rem);
        line-height: 1.04;
      }

      .hero-description {
        font-size: 1.65rem;
        line-height: 1.6;
      }

      .hero-usp {
        margin-top: 1.6rem;
      }

      .usp-card {
        min-height: 6.4rem;
        padding: 1rem 1.2rem;
      }
    }

    #experience,
    #certifications,
    #research {
      .section-heading {
        gap: 2rem;
        margin-bottom: 1.6rem;
        padding-bottom: 1.2rem;

        p {
          max-width: 40rem;
          font-size: 1.3rem;
          line-height: 1.6;
        }
      }
    }

    .tech-stack-header {
      margin-bottom: 1.6rem;
    }

    .section-summary {
      font-size: 1.3rem;
    }

    .technology-groups {
      gap: 1rem;
    }

    .technology-group {
      min-height: 0;
      padding: 1.6rem;
    }

    .group-heading {
      gap: 0.8rem;
      margin-bottom: 1rem;
    }

    .technology-tile {
      min-height: 4.4rem;
      padding: 0.6rem;
    }

    .certification-carousel {
      margin-top: 3.2rem;

      &::before {
        top: -0.6rem;
        height: 0.6rem;
      }

      &::after {
        top: -1.2rem;
        height: 0.6rem;
      }

      .certification-carousel-page {
        height: 0.6rem;
      }

      .certification-carousel-page--three {
        top: -1.8rem;
      }

      .certification-carousel-page--four {
        top: -2.4rem;
      }
    }

    .certification-card {
      height: auto;
      min-height: 30rem;
    }

    .certification-details {
      padding: 1.6rem 2rem;
    }

    .certificate-image img {
      max-height: min(28rem, 40dvh);
    }

    .certification-carousel-footer {
      margin-top: 0;
      padding: 0 0 1rem 2rem;
    }

    .certification-controls {
      padding-right: 2rem;

      button {
        width: 4.4rem;
        height: 4.4rem;
      }
    }

    .research-card {
      gap: 2.4rem;
      padding: 2rem 2.4rem 4.6rem;
    }

    .research-main h3 {
      margin-top: 1.2rem;
      font-size: clamp(2.2rem, 2.4vw, 2.8rem);
    }

    .research-summary {
      margin-top: 1.2rem;
      line-height: 1.6;
    }

    .research-objective {
      margin-top: 1.4rem;
      padding: 1.2rem;
    }

    .research-results {
      gap: 1.2rem;
      padding-left: 2rem;
    }

    .research-link {
      right: 2.4rem;
      bottom: 1.6rem;
    }

    .about-layout {
      gap: 2.4rem;
      padding: 2rem 2.4rem;
    }

    #about .section-heading .intro-copy,
    .about-copy p {
      font-size: 1.45rem;
      line-height: 1.65;
    }

    .intro-column {
      padding-left: 2.4rem;
    }

    .focus-list {
      margin-top: 1.4rem;
      padding-top: 1.4rem;
    }

    .about-details {
      margin-top: 1.6rem;
    }

    .education-panel {
      padding: 1.6rem 2rem;
    }

    .panel-heading {
      margin-bottom: 1.2rem;
    }

    .education-summary {
      min-height: 13.6rem;
      padding: 1.4rem;
    }

    .card-index {
      margin-bottom: 1.2rem;
    }

    .contact-heading p {
      margin-top: 1rem;
      font-size: 1.45rem;
      line-height: 1.6;
    }

    .contact-layout {
      gap: 2rem;
      margin-top: 2rem;
    }

    .contact-panel,
    #contact form {
      padding: 2rem;
    }

    .contact-panel h3,
    .form-heading h3 {
      margin-top: 0.8rem;
      font-size: 2.4rem;
    }

    .panel-copy,
    .form-heading p {
      font-size: 1.4rem;
      line-height: 1.6;
    }

    .contact-methods {
      gap: 1rem;
      margin-top: 1.6rem;
    }

    #contact form {
      gap: 1.2rem;
    }

    .form-heading {
      margin-bottom: 0.4rem;
    }

    #contact .field {
      gap: 0.6rem;
    }

    #contact input {
      height: 4.4rem;
    }

    #contact textarea {
      min-height: 10rem;
    }
  }

  @media (min-width: 1280px) {
    .technology-groups {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @media (max-width: 560px) {
    > section:not(#home):not(#project) {
      margin-top: 6rem;
    }
  }
`;
