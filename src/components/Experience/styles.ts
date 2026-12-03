import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;

  .section-heading {
    padding-bottom: 1.4rem;

    .eyebrow {
      display: inline-block;
      margin-bottom: 0.8rem;
      color: var(--green);
      font-size: 1.15rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    h2 {
      color: var(--text-color);
      font-size: clamp(2.8rem, 3.35vw, 4.2rem);
      letter-spacing: -0.05em;
      line-height: 1.08;
    }
  }

  .experience-list {
    position: relative;
    display: grid;
    gap: 1.4rem;
    margin-top: 1.6rem;
    padding-left: 3rem;

    &::before {
      position: absolute;
      top: 3.2rem;
      bottom: 3.2rem;
      left: 0.65rem;
      width: 1px;
      background: color-mix(in srgb, var(--green) 25%, var(--border));
      content: "";
    }
  }

  @media (max-width: 560px) {
    .experience-list {
      padding-left: 2rem;
    }
  }
`;

export const Card = styled.article`
  position: relative;
  border: 1px solid var(--border);
  border-radius: 1.4rem;
  background: var(--card-surface);
  box-shadow: 0 0.4rem 1.8rem rgba(0, 0, 0, 0.04);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::before {
    position: absolute;
    top: 2.8rem;
    left: -2.85rem;
    width: 1rem;
    height: 1rem;
    border: 2px solid var(--background);
    border-radius: 50%;
    background: var(--text-secondary);
    box-shadow: 0 0 0 1px var(--border);
    content: "";
  }

  &[data-current="true"] {
    border-color: color-mix(in srgb, var(--green) 30%, var(--border));
    background: linear-gradient(110deg, color-mix(in srgb, var(--green) 4%, var(--card-surface)), var(--card-surface) 70%);

    &::before {
      background: var(--green);
      box-shadow: 0 0 0 0.4rem color-mix(in srgb, var(--green) 12%, var(--background));
    }
  }

  &:hover,
  &[data-open="true"] {
    border-color: color-mix(in srgb, var(--green) 45%, var(--border));
  }

  .role-content,
  .role-heading {
    min-width: 0;
  }

  .role-summary {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    padding: 1.8rem 2.2rem;
  }

  .drawer-trigger {
    position: absolute;
    z-index: 1;
    inset: 0;
    width: 100%;
    border: 0;
    border-radius: 1.4rem;
    background: transparent;
    color: inherit;

    &:hover,
    &:active {
      transform: none;
      box-shadow: none;
      filter: none;
    }

    &:focus-visible {
      outline: 2px solid var(--green);
      outline-offset: 0.3rem;
    }
  }

  .role-heading,
  .role-actions {
    pointer-events: none;
  }

  .role-company-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.7rem 1rem;
  }

  h4 {
    color: var(--text-secondary);
    font-size: 1.3rem;
    font-weight: 600;
    line-height: 1.4;
  }

  .role-label {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 0.7rem;
    border-radius: 0.5rem;
    background: color-mix(in srgb, var(--green) 9%, transparent);
    color: var(--green);
    font-size: 0.95rem;
    font-weight: 700;

    &::before {
      width: 0.45rem;
      height: 0.45rem;
      border-radius: 50%;
      background: currentColor;
      content: "";
    }
  }

  h3 {
    margin-top: 0.6rem;
    color: var(--text-color);
    font-size: clamp(1.9rem, 2.1vw, 2.6rem);
    font-weight: 650;
    letter-spacing: -0.035em;
    line-height: 1.2;
  }

  .role-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 1.6rem;
    margin-top: 0.9rem;
    color: var(--text-secondary);
    font-size: 1.12rem;
    line-height: 1.5;

    span {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
    }

    svg {
      flex-shrink: 0;
      opacity: 0.75;
    }
  }

  .role-actions {
    flex-shrink: 0;
  }

  .drawer-indicator {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    color: var(--green);
    font-size: 1.15rem;
    font-weight: 600;
    white-space: nowrap;

    svg {
      box-sizing: content-box;
      padding: 0.75rem;
      border: 1px solid var(--border);
      border-radius: 50%;
      transition: transform 0.25s ease, background-color 0.25s ease;
    }
  }

  &[data-open="true"] .drawer-indicator svg {
    transform: rotate(180deg);
    background: color-mix(in srgb, var(--green) 8%, transparent);
  }

  .role-drawer {
    overflow: hidden;
  }

  .drawer-inner {
    padding: 0 2.2rem 2rem;
  }

  .drawer-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding-top: 1.4rem;
    border-top: 1px solid var(--border);
    color: var(--text-color);
    font-size: 1.1rem;
    font-weight: 650;

    span:last-child {
      color: var(--text-secondary);
      font-size: 1rem;
      font-weight: 500;
    }
  }

  ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.9rem 2rem;
    margin-top: 1.2rem;

    li {
      position: relative;
      padding-left: 1.4rem;
      color: var(--text-secondary);
      font-size: 1.3rem;
      line-height: 1.65;

      &::before {
        position: absolute;
        top: 0.85rem;
        left: 0;
        width: 0.5rem;
        height: 0.5rem;
        border-radius: 50%;
        background: var(--green);
        content: "";
      }
    }
  }

  @media (max-width: 700px) {
    .role-summary {
      align-items: flex-start;
      gap: 1rem;
      padding: 1.6rem;
    }

    .drawer-indicator {
      span {
        display: none;
      }
    }

    .drawer-inner {
      padding: 0 1.6rem 1.6rem;
    }

    ul {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 560px) {
    &::before {
      left: -1.85rem;
    }

    .role-label {
      font-size: 1rem;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    .drawer-indicator svg {
      transition: none;
    }
  }
`;
