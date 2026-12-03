import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;

  .section-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 3rem;
    margin-bottom: 3rem;

    .eyebrow {
      display: inline-block;
      margin-bottom: 0.85rem;
      color: var(--green);
      font-size: 1.15rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    h2 {
      max-width: 68rem;
      color: var(--text-color);
      font-size: clamp(3.3rem, 4vw, 5rem);
      letter-spacing: -0.05em;
      line-height: 1;
    }

    > div,
    > div > div {
      min-width: 0;
    }

    p {
      max-width: 40rem;
      color: var(--text-secondary);
      font-size: clamp(1.45rem, 1.7vw, 1.7rem);
      line-height: 1.65;
    }
  }

  .certification-carousel {
    position: relative;
    z-index: 1;
    width: min(100%, 132rem);
    margin: 6.5rem auto 0;
    overflow: visible;
    border: 1px solid color-mix(in srgb, var(--green) 24%, var(--border));
    border-radius: 2.6rem;
    background:
      radial-gradient(
        circle at 96% 6%,
        color-mix(in srgb, var(--pink) 17%, transparent),
        transparent 32rem
      ),
      var(--card-surface);
    outline: 1px solid color-mix(in srgb, var(--green) 34%, var(--border));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--green) 18%, transparent),
      0 2.4rem 6rem rgba(0, 0, 0, 0.15);

    &::before,
    &::after {
      position: absolute;
      z-index: -1;
      top: -1.15rem;
      right: 1.4%;
      left: 1.4%;
      height: 1.15rem;
      border: 0;
      border-top: 1px solid color-mix(in srgb, var(--green) 24%, var(--border));
      border-radius: 2.6rem 2.6rem 0 0;
      background: color-mix(in srgb, var(--card-surface) 92%, var(--surface-solid));
      content: "";
    }

    &::before {
      opacity: 1;
    }

    &::after {
      top: -2.25rem;
      right: 2.8%;
      left: 2.8%;
      opacity: 0.72;
    }

    .certification-carousel-page {
      position: absolute;
      z-index: -1;
      height: 1.15rem;
      border-top: 1px solid color-mix(in srgb, var(--green) 24%, var(--border));
      border-radius: 2.6rem 2.6rem 0 0;
      background: color-mix(in srgb, var(--card-surface) 92%, var(--surface-solid));
      opacity: 0.56;
      pointer-events: none;
    }

    .certification-carousel-page--three {
      top: -3.35rem;
      right: 4.2%;
      left: 4.2%;
    }

    .certification-carousel-page--four {
      top: -4.45rem;
      right: 5.6%;
      left: 5.6%;
      opacity: 0.42;
    }
  }

  .certification-card {
    display: grid;
    height: 36rem;
    min-height: 0;
    grid-template-columns: minmax(0, 1.16fr) minmax(34rem, 0.84fr);
    grid-template-rows: minmax(0, 1fr);
    overflow: hidden;
    border-radius: 2.6rem 2.6rem 0 0;
    touch-action: pan-y;
  }

  .certification-details {
    display: flex;
    min-width: 0;
    min-height: 0;
    flex-direction: column;
    justify-content: center;
    padding: clamp(1.8rem, 2.5vw, 2.6rem);
  }

  .certification-topline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .provider {
    display: inline-flex;
    width: fit-content;
    min-height: 0;
    align-items: center;
    gap: 1rem;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--text-color);

    svg {
      display: block;
      width: 3.2rem;
      height: 3.2rem;
      flex: none;
      fill: currentColor;
    }
  }

  .provider-name {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -0.035em;
    line-height: 1;
    white-space: nowrap;
  }

  .provider--wordmark {
    height: 3.7rem;
    gap: 0.8rem;

    svg {
      width: 3.4rem;
      height: 3.4rem;
    }
  }

  .provider--stripe-logo {
    .provider-name {
      color: #635bff;
      font-weight: 850;
      letter-spacing: -0.055em;
    }
  }

  .provider--udemy-logo {
    .provider-name {
      color: var(--text-color);
      font-weight: 850;
      letter-spacing: -0.06em;
    }
  }

  .provider--hubspot-logo {
    position: relative;
    display: block;
    width: 19rem;
    height: 3.7rem;
    min-height: 0;
    overflow: hidden;
    padding: 0;

    img {
      position: absolute;
      top: 0;
      left: 0;
      display: block;
      width: 33.9rem;
      max-width: none;
      height: auto;
      transform: translate(-5.7rem, -1.7rem);
    }
  }


  .credential-number {
    color: var(--text-secondary);
    font-size: 1.05rem;
    font-weight: 800;
    letter-spacing: 0.1em;
  }

  h3 {
    margin-top: 1.5rem;
    color: var(--text-color);
    font-size: clamp(2rem, 2.3vw, 2.75rem);
    letter-spacing: -0.04em;
    line-height: 1.12;
  }

  .credential-holder {
    margin-top: 0.65rem;
    color: var(--text-secondary);
    font-size: 1.2rem;
    line-height: 1.5;
  }

  .certification-meta {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
    margin-top: 2.2rem;
    padding-top: 1.8rem;
    border-top: 1px solid color-mix(in srgb, var(--border) 80%, transparent);
  }

  .certification-meta div {
    display: grid;
    min-width: 0;
    gap: 0.35rem;
  }

  .certification-meta dt {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--green);
    font-size: 0.95rem;
    font-weight: 800;
    letter-spacing: 0.075em;
    text-transform: uppercase;
  }

  .certification-meta dd {
    margin: 0;
    color: var(--text-secondary);
    font-size: 1.08rem;
    line-height: 1.45;
  }

  .certification-meta .credential-id {
    grid-column: 1 / -1;
  }

  .credential-id dd {
    overflow-wrap: anywhere;
    font-size: 0.98rem;
  }

  .certificate-image {
    display: grid;
    min-width: 0;
    min-height: 0;
    place-items: center;
    padding: clamp(0.9rem, 1.4vw, 1.5rem);
    border-left: 1px solid color-mix(in srgb, var(--border) 80%, transparent);
    background:
      radial-gradient(
        circle at 90% 8%,
        color-mix(in srgb, var(--green) 14%, transparent),
        transparent 18rem
      ),
      color-mix(in srgb, var(--surface-solid) 62%, transparent);
  }

  .certificate-image img {
    display: block;
    width: auto;
    height: auto;
    max-width: 100%;
    max-height: 28rem;
    border-radius: 0.8rem;
    box-shadow: 0 1rem 2.6rem rgba(0, 0, 0, 0.12);
    object-fit: contain;
  }

  .certification-carousel-footer {
    position: relative;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 2rem;
    margin-top: 1.2rem;
    padding: 0 0 2.2rem clamp(2.2rem, 4vw, 4.2rem);
  }

  .certification-progress {
    display: grid;
    min-width: 0;
    flex: 1;
    gap: 0.65rem;

    button {
      position: relative;
      display: flex;
      height: 3.2rem;
      align-items: center;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;

      &::before {
        width: 100%;
        height: 0.35rem;
        border-radius: 999px;
        background: color-mix(in srgb, var(--text-secondary) 26%, transparent);
        content: "";
      }

      &:focus-visible {
        outline: 2px solid var(--green);
        outline-offset: 0.35rem;
      }
    }

    .progress-fill {
      position: absolute;
      top: calc(50% - 0.175rem);
      left: 0;
      width: 100%;
      height: 0.35rem;
      border-radius: 999px;
      background: var(--green);
      transform-origin: left center;
    }

    button.is-active .progress-fill {
      box-shadow: 0 0 1.2rem color-mix(in srgb, var(--green) 45%, transparent);
    }
  }

  .certification-controls {
    display: flex;
    flex: none;
    gap: 0.75rem;
    padding-right: clamp(2.2rem, 4vw, 4.2rem);

    button {
      display: grid;
      width: 4.7rem;
      height: 4.7rem;
      place-items: center;
      border: 1px solid color-mix(in srgb, var(--green) 30%, var(--border));
      border-radius: 50%;
      background: var(--surface-solid);
      color: var(--text-color);
      cursor: pointer;
      transition: border-color 0.2s ease, background-color 0.2s ease;

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          border-color: var(--green);
          background: color-mix(in srgb, var(--green) 14%, var(--surface-solid));
        }
      }

      &:focus-visible {
        outline: 2px solid var(--green);
        outline-offset: 0.35rem;
      }
    }
  }

  @media (max-width: 1040px) {
    .certification-card {
      grid-template-columns: minmax(0, 1.1fr) minmax(29rem, 0.9fr);
    }
  }

  @media (max-width: 860px) {
    margin-top: 9rem;

    .section-heading {
      display: grid;
      align-items: start;
      gap: 1.3rem;
    }

    .certification-card {
      grid-template-columns: 1fr;
      height: auto;
      min-height: 0;
    }

    .certificate-image {
      border-top: 1px solid var(--border);
      border-left: 0;
    }
  }

  @media (max-width: 700px) {
    .certification-card {
      grid-template-columns: 1fr;
      height: auto;
      min-height: 0;
    }

    .certificate-image {
      min-height: 25rem;
      border-top: 1px solid color-mix(in srgb, var(--border) 80%, transparent);
      border-left: 0;
    }
  }

  @media (max-width: 580px) {
    .certification-carousel {
      width: 100%;
      margin-top: 5rem;
      border-radius: 1.8rem;
    }

    .certification-card {
      border-radius: 1.8rem 1.8rem 0 0;
    }

    .certificate-image {
      min-height: 18rem;
    }

    .certificate-image img {
      width: 100%;
      max-height: 25rem;
    }

    .certification-carousel-footer {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 0.8rem;
      margin-top: 1rem;
      padding: 0 1.25rem 1.25rem;
    }

    .certification-progress {
      gap: 0.45rem;

      button {
        height: 4.4rem;
      }
    }

    .certification-controls {
      justify-content: center;
      gap: 0.55rem;
      padding-right: 0;

      button {
        width: 4.4rem;
        height: 4.4rem;
      }
    }
  }

  @media (max-width: 390px) {
    .certification-details {
      padding: 1.55rem;
    }

    .certification-meta {
      grid-template-columns: 1fr;
    }
  }
`;
