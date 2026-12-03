import styled from "styled-components";

export const Container = styled.section`
  .toolkit-layout {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
    gap: 2rem;
    max-width: 112rem;
    margin-inline: auto;
  }
  .toolkit-layout .toolkit-page {
    min-width: 0;
    padding-block: 1.2rem;
    border-top: 1px solid var(--border);
  }
  .toolkit-layout .toolkit-page ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.2rem .35rem; }
  .toolkit-layout .toolkit-page li { min-width: 0; width: auto; text-align: center; }
  .toolkit-layout .technology-icon {
    -webkit-box-reflect: below 1px linear-gradient(transparent 86%, rgba(0,0,0,.24));
  }
  @media (hover: hover) and (pointer: fine) {
    .toolkit-layout li:hover .technology-icon {
      border-color: var(--green);
      box-shadow: 0 .5rem 1.5rem color-mix(in srgb, var(--green) 23%, transparent);
      -webkit-box-reflect: below 1px linear-gradient(transparent 86%, rgba(0,0,0,.48));
    }
    @media (prefers-reduced-motion: no-preference) {
      .toolkit-layout li:hover .technology-icon { transform: translateY(-.35rem); }
    }
  }
  .toolkit-layout .technology-icon { width: 4.8rem; height: 4.8rem; }
  .toolkit-page h3 { margin: 0 0 1.6rem; color: var(--text-color); }
  .toolkit-page ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.4rem;
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .toolkit-page li {
    display: grid;
    width: clamp(6.4rem, 16vw, 9rem);
    justify-items: center;
    align-content: start;
    gap: 0.7rem;
  }
  @media (max-width: 780px) {
    && .tech-stack-header { grid-template-columns: minmax(0, 1fr); }
  }
  margin-top: 12rem;

  .tech-stack-header {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(24rem, 0.7fr);
    align-items: end;
    justify-content: space-between;
    gap: 4rem;
    margin-bottom: 4.2rem;
  }

  .section-heading {
    max-width: 62rem;

    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 0.8rem;
      margin-bottom: 0.85rem;
      color: var(--green);
      font-size: 1.15rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;

    }

    h2 {
      color: var(--text-color);
      font-size: clamp(3.3rem, 4vw, 5rem);
      letter-spacing: -0.05em;
      line-height: 1;
    }
  }

  .section-summary {
    position: relative;
    padding-left: 1.8rem;
    max-width: 39rem;
    color: var(--text-secondary);
    font-size: clamp(1.45rem, 1.7vw, 1.7rem);
    line-height: 1.65;

    &::before {
      position: absolute;
      top: 0.4rem;
      bottom: 0.4rem;
      left: 0;
      width: 0.2rem;
      border-radius: 999px;
      background: linear-gradient(var(--green), var(--pink));
      content: "";
    }
  }

  .technology-carousel {
    position: relative;
    overflow: hidden;
    margin-inline: auto;
    padding: 0.4rem 0.2rem 4.8rem;
  }

  .technology-groups {
    display: flex;
    width: 200%;
    gap: 1.4rem;
    align-items: flex-start;
    will-change: transform;
  }

  .technology-slide {
    display: block;
    flex: 0 0 calc((100% - 4.2rem) / 4);
    min-width: 0;
    align-self: flex-start;
  }

  .technology-group {
    position: relative;
    overflow: hidden;
    display: flex;
    min-height: 0;
    flex-direction: column;
    padding: clamp(1.5rem, 2vw, 2rem);
    border: 1px solid color-mix(in srgb, var(--green) 24%, var(--border));
    border-radius: 1.6rem;
    background:
      radial-gradient(
        circle at 100% 0%,
        color-mix(in srgb, var(--pink) 12%, transparent),
        transparent 16rem
      ),
      var(--card-surface);
    isolation: isolate;
    box-shadow: 0 1.2rem 2.8rem rgba(0, 0, 0, 0.1);
    transition:
      border-color 0.22s ease,
      box-shadow 0.22s ease;

    &::before {
      position: absolute;
      top: 0;
      right: 2rem;
      left: 2rem;
      height: 0.2rem;
      border-radius: 0 0 999px 999px;
      background: linear-gradient(90deg, var(--green), var(--pink));
      content: "";
      opacity: 0.9;
    }

    &::after { display: none; }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        border-color: color-mix(in srgb, var(--green) 48%, var(--border));
        box-shadow: 0 2.1rem 4.2rem rgba(0, 0, 0, 0.15);
      }
    }
  }

  .technology-carousel-controls {
    position: absolute;
    right: 0;
    bottom: 0.8rem;
    left: 0;
    display: flex;
    justify-content: center;
    gap: 0.6rem;

    button {
      width: 2.8rem;
      height: 0.45rem;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: var(--border);
      cursor: pointer;
      transition: background-color 0.25s ease, transform 0.25s ease;

      &.active {
        background: linear-gradient(90deg, var(--green), var(--pink));
        transform: scaleX(1.25);
      }

      &:focus-visible {
        outline: 2px solid var(--green);
        outline-offset: 0.35rem;
      }
    }
  }

  .technology-groups {
    counter-reset: tech-groups;
  }

  .technology-group {
    counter-increment: tech-groups;
  }

  .group-heading {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    gap: 1.15rem;
    margin-bottom: 1.45rem;

    .group-number {
      display: grid;
      width: 2.7rem;
      height: 2.7rem;
      flex: 0 0 auto;
      place-items: center;
      border: 1px solid color-mix(in srgb, var(--green) 38%, var(--border));
      border-radius: 1rem;
      background: color-mix(in srgb, var(--green) 13%, transparent);
      color: var(--green);
      font-size: 0.95rem;
      font-weight: 800;
      letter-spacing: 0.06em;
    }

    h3 {
      margin-bottom: 0.4rem;
      color: var(--text-color);
      font-size: clamp(1.65rem, 1.8vw, 2rem);
      letter-spacing: -0.03em;
    }

    p {
      color: var(--text-secondary);
      font-size: 1.08rem;
      line-height: 1.45;
    }
  }

  .technology-list {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.65rem;
  }

  .technology-tile {
    display: flex;
    min-width: 0;
    min-height: 4.8rem;
    align-items: center;
    gap: 0.7rem;
    padding: 0.7rem 0.8rem;
    border: 1px solid var(--border);
    border-radius: 1.15rem;
    background: color-mix(in srgb, var(--card-bg-hover) 88%, transparent);
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        border-color: color-mix(in srgb, var(--green) 46%, var(--border));
        background: color-mix(in srgb, var(--green) 8%, transparent);
      }
    }
  }

  .technology-icon {
    display: grid;
    width: 2.35rem;
    height: 2.35rem;
    flex: 0 0 auto;
    place-items: center;
    color: var(--text-color);

    svg {
      width: 1.9rem;
      height: 1.9rem;
      fill: currentColor;
    }

    .lucide {
      fill: none;
      stroke: currentColor;
    }

    img {
      width: 1.9rem;
      height: 1.9rem;
      object-fit: contain;
    }
  }

  .technology-copy {
    display: grid;
    min-width: 0;
    gap: 0.2rem;
  }

  .technology-name,
  .technology-description {
    min-width: 0;
    overflow-wrap: anywhere;
    white-space: normal;
  }

  .technology-name {
    color: var(--text-color);
    font-size: 1.1rem;
    font-weight: 650;
    line-height: 1.3;
  }

  .technology-description {
    color: var(--text-secondary);
    font-size: 0.98rem;
    line-height: 1.3;
  }

  @media (max-width: 1080px) {
    .technology-groups {
      width: 400%;
    }

    .technology-slide {
      flex-basis: calc((100% - 2.8rem) / 2);
    }
  }

  @media (max-width: 780px) {
    margin-top: 9rem;

    .tech-stack-header {
      display: grid;
      align-items: start;
      gap: 1.3rem;
      margin-bottom: 2.5rem;
    }

    .section-summary {
      padding-left: 1.4rem;
    }

    .technology-name,
    .technology-description {
      overflow: visible;
      white-space: normal;
      overflow-wrap: anywhere;
    }
  }

  @media (max-width: 640px) {
    .technology-groups {
      width: 800%;
    }

    .technology-slide {
      flex-basis: calc((100% - 4.9rem) / 1);
    }

    .technology-group {
      height: auto;
      min-height: 0;
    }
  }

  @media (max-width: 390px) {
    .technology-group {
      padding: 1.35rem;
      border-radius: 1.4rem;
    }

    .technology-list {
      grid-template-columns: 1fr;
    }
  }

  /* Icon-first toolkit carousel: sections are slides, not cards. */
  .technology-groups,
  .technology-groups.technology-groups {
    width: 800%;
    gap: 0;
    align-items: flex-start;
  }

  .technology-slide,
  .technology-slide.technology-slide {
    flex: 0 0 calc(100% / 8);
    align-self: flex-start;
  }

  .technology-group,
  .technology-group.technology-group {
    min-height: 0;
    padding: 0.4rem 0 0;
    overflow: visible;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  .technology-group::before,
  .technology-group::after {
    display: none;
  }

  .group-heading {
    display: grid;
    justify-items: center;
    gap: 0.8rem;
    margin-bottom: 2.8rem;
    text-align: center;

    .group-number {
      width: 3.2rem;
      height: 3.2rem;
      border-radius: 50%;
    }

    h3 {
      margin-bottom: 0.5rem;
      font-size: clamp(2rem, 3vw, 3rem);
    }

    p {
      max-width: 42rem;
      font-size: 1.2rem;
    }
  }

  .technology-list {
    display: grid;
    grid-template-columns: repeat(6, minmax(7.5rem, 1fr));
    gap: 2rem 1.6rem;
    max-width: 88rem;
    margin: 0 auto;
  }

  .technology-tile,
  .technology-tile.technology-tile {
    display: grid;
    min-height: 0;
    align-content: start;
    justify-items: center;
    gap: 0.9rem;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    text-align: center;
  }

  .technology-icon {
    display: grid;
    width: 7.2rem;
    height: 7.2rem;
    place-items: center;
    border: 1px solid color-mix(in srgb, var(--green) 20%, var(--border));
    border-radius: 1.5rem;
    background: linear-gradient(145deg, color-mix(in srgb, var(--green) 18%, var(--card-surface)), var(--card-surface));
    box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.14);
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

    svg,
    img {
      width: 3.25rem;
      height: 3.25rem;
    }
  }

  .technology-tile:hover .technology-icon {
    border-color: var(--green);
    box-shadow: 0 1.3rem 2.5rem rgba(0, 0, 0, 0.2);
    transform: translateY(-0.35rem);
  }

  .technology-name {
    color: var(--text-color);
    font-size: 1.15rem;
    font-weight: 650;
    line-height: 1.25;
    text-align: center;
  }

  @media (max-width: 780px) {
    .technology-list {
      grid-template-columns: repeat(4, minmax(6.5rem, 1fr));
      gap: 1.8rem 1rem;
    }

    .technology-icon {
      width: 6.4rem;
      height: 6.4rem;
    }
  }

  @media (max-width: 480px) {
    .technology-list {
      grid-template-columns: repeat(3, minmax(6rem, 1fr));
      gap: 1.6rem 0.65rem;
    }

    .technology-icon {
      width: 5.8rem;
      height: 5.8rem;
      border-radius: 1.25rem;
    }

    .technology-name {
      font-size: 1.05rem;
    }
  }
`;
