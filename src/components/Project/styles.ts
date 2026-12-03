import styled from "styled-components";

export const Container = styled.section`
  margin-top: 12rem;
  padding-top: 1.6rem;

  && {
    /* The root scroll-padding already accounts for the fixed navigation. */
    scroll-margin-top: 0;
  }

  .section-heading {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 3rem;
    margin-bottom: 3.4rem;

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
      max-width: 60rem;
      color: var(--text-color);
      font-size: clamp(2.8rem, 3.35vw, 4.2rem);
      letter-spacing: -0.05em;
      line-height: 1;
    }

    p {
      max-width: 43rem;
      color: var(--text-secondary);
      font-size: 1.3rem;
      line-height: 1.65;
    }
  }

  .project-carousel {
    position: relative;
    z-index: 1;
    width: calc(100% - clamp(1.6rem, 3vw, 3.2rem));
    max-width: 112rem;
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

    .project-carousel-page {
      position: absolute;
      z-index: -1;
      height: 1.15rem;
      border-top: 1px solid color-mix(in srgb, var(--green) 24%, var(--border));
      border-radius: 2.6rem 2.6rem 0 0;
      background: color-mix(in srgb, var(--card-surface) 92%, var(--surface-solid));
      opacity: 0.56;
      pointer-events: none;
    }

    .project-carousel-page--three {
      top: -3.35rem;
      right: 4.2%;
      left: 4.2%;
    }

    .project-carousel-page--four {
      top: -4.45rem;
      right: 5.6%;
      left: 5.6%;
      opacity: 0.42;
    }
  }

  /* Stacked project deck: every shipped build remains visible in one scan. */
  .project-deck {
    display: none;
  }

  .project-deck-card {
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
    gap: clamp(2rem, 4vw, 5rem);
    overflow: hidden;
    padding: clamp(2rem, 4vw, 4rem);
    border: 1px solid color-mix(in srgb, var(--green) 24%, var(--border));
    border-radius: 2.2rem;
    background: var(--card-surface);
    box-shadow: 0 1.8rem 4rem rgba(0, 0, 0, 0.12);

    &:not(:first-child) {
      margin-top: -2rem;
    }

    &:hover,
    &:focus-within {
      position: relative;
      z-index: 2;
    }
  }

  .project-deck-copy {
    display: flex;
    min-width: 0;
    flex-direction: column;
    justify-content: center;
  }

  .project-deck-card {
    .tech-list li,
    .project-links a {
      border-color: var(--highlight-start);
      background: var(--green);
      color: #ffffff;
    }

    .project-links a:hover {
      border-color: var(--highlight-mid);
      background: var(--green-strong);
      color: #ffffff;
    }
  }

  .project-deck-card .project-preview {
    min-height: 0;
  }

  .project-slide {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(32rem, 0.92fr);
    grid-template-areas: "heading heading" "copy preview";
    grid-template-rows: auto 1fr;
    column-gap: clamp(2rem, 3vw, 4rem);
    row-gap: 2.8rem;
    min-height: 44rem;
    padding: clamp(2rem, 3.2vw, 3.4rem);
    touch-action: pan-y;

    &:focus-visible {
      outline: 0;
    }
  }

  .project-card-header {
    grid-area: heading;
    min-width: 0;
    padding-bottom: 2.4rem;
    border-bottom: 1px solid var(--border);

    h3 {
      max-width: 85rem;
      margin: 1.2rem 0 0;
      font-size: clamp(2.8rem, 3.3vw, 4.4rem);
      line-height: 1.12;
    }
  }

  .project-slide .project-preview {
    grid-area: preview;
  }

  .project-header-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 1.2rem;
    margin-left: auto;
  }

  .project-card-header .project-links {
    justify-content: flex-end;
    margin: 0;
  }

  .project-copy {
    display: flex;
    min-width: 0;
    flex-direction: column;
    grid-area: copy;
    justify-content: flex-start;
    padding: 0;
  }

  .project-topline {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
  }

  .project-label,
  .stack-label {
    color: var(--green);
    font-size: 1.05rem;
    font-weight: 700;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  .project-count {
    color: var(--text-secondary);
    font-size: 1.1rem;
    font-weight: 700;
    letter-spacing: 0.1em;
  }

  h3 {
    max-width: 50rem;
    margin: 1.3rem 0 1.45rem;
    color: var(--text-color);
    font-size: clamp(2.4rem, 2.75vw, 3.5rem);
    letter-spacing: -0.05em;
    line-height: 1.06;
  }

  .project-description {
    max-width: 64rem;
    color: var(--text-secondary);
    font-size: clamp(1.2rem, 1.3vw, 1.45rem);
    line-height: 1.7;
  }

  .project-copy .project-stack {
    margin-top: 2.4rem;
    padding-top: 2.2rem;
    border-top: 1px solid var(--border);
  }

  .project-stack {
    margin-top: 1.8rem;
  }

  .stack-label {
    display: block;
    margin-bottom: 0.85rem;
  }

  .tech-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;

    li {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.52rem 0.95rem;
      border: 1px solid color-mix(in srgb, var(--green) 22%, var(--border));
      border-radius: 999px;
      background: color-mix(in srgb, var(--green) 8%, transparent);
      color: var(--text-secondary);
      font-size: 1.12rem;
      font-weight: 600;
      line-height: 1;

      .tech-icon {
        width: 1.3rem;
        height: 1.3rem;
        flex: 0 0 auto;
      }

      svg.tech-icon {
        /* brand fill color is set inline — don't override */
      }

      .lucide.tech-icon {
        fill: none;
        /* brand stroke color is set inline — don't override */
      }

      img.tech-icon {
        object-fit: contain;
      }
    }
  }

  .project-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.85rem;
    margin-top: 2rem;

    a {
      display: inline-flex;
      min-height: 4.1rem;
      align-items: center;
      gap: 0.75rem;
      padding: 0.9rem 1.25rem;
      border: 1px solid color-mix(in srgb, var(--green) 42%, var(--border));
      border-radius: 999px;
      background: color-mix(in srgb, var(--green) 13%, transparent);
      color: var(--text-color);
      font-size: 1.18rem;
      font-weight: 700;
      transition: border-color 0.2s ease, background-color 0.2s ease;

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          border-color: var(--green);
          background: color-mix(in srgb, var(--green) 22%, transparent);
        }
      }
    }
  }

  .project-preview {
    display: flex;
    width: min(100%, 58rem);
    min-width: 0;
    height: auto;
    min-height: 0;
    flex-direction: column;
    align-self: center;
    justify-self: end;
    padding: 0.85rem;
    border: 1px solid color-mix(in srgb, var(--green) 34%, var(--border));
    border-radius: 0.8rem;
    background: linear-gradient(
      145deg,
      color-mix(in srgb, var(--green) 24%, var(--card-bg-hover)),
      color-mix(in srgb, var(--green) 12%, var(--card-surface))
    );
    box-shadow: 0 2rem 4.5rem rgba(0, 0, 0, 0.16);
  }

  .browser-bar {
    display: flex;
    height: 1.35rem;
    align-items: center;
    gap: 0.32rem;
    padding: 0 0.65rem;
    border-radius: 0.55rem 0.55rem 0 0;
    background: var(--black);

    span {
      width: 0.42rem;
      height: 0.42rem;
      border-radius: 50%;
      background: #ff754f;

      &:nth-child(2) {
        background: #f4be4f;
      }

      &:nth-child(3) {
        background: #42dca0;
      }
    }
  }

  .project-image {
    position: relative;
    display: block;
    width: 100%;
    min-height: 0;
    flex: 0 0 auto;
    overflow: hidden;
    padding: 0;
    border: 0;
    border-radius: 0 0 0.55rem 0.55rem;
    background: var(--surface-solid);
    cursor: zoom-in;

    &:focus-visible {
      outline: 3px solid var(--green);
      outline-offset: -3px;
    }

    &::after {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 70%, rgba(0, 0, 0, 0.12));
      content: "";
      pointer-events: none;
    }

    img {
      display: block;
      width: 100%;
      height: auto;
      /* Preserve the complete project screenshot without cropping it. */
      object-fit: contain;
      object-position: center;
      background: var(--surface-solid);
      backface-visibility: hidden;
    }

    .image-count {
      position: absolute;
      z-index: 1;
      right: 1rem;
      bottom: 1rem;
      padding: 0.45rem 0.75rem;
      border: 1px solid rgba(255, 255, 255, 0.28);
      border-radius: 999px;
      background: rgba(8, 12, 24, 0.78);
      color: #ffffff;
      font-size: 1.05rem;
      font-weight: 700;
      line-height: 1;
    }

  }

  .project-image-slider {
    position: relative;
    overflow: hidden;
    border-radius: 0 0 1.15rem 1.15rem;
    background: var(--surface-solid);

    .project-image {
      display: grid;
      aspect-ratio: 16 / 10;
      border-radius: 0;

      img {
        grid-area: 1 / 1;
        width: 100%;
        height: 100%;
        min-height: 0;
        object-fit: contain;
        object-position: center;
        will-change: opacity;
      }
    }
  }

  .project-image-placeholder {
    display: flex;
    aspect-ratio: 16 / 10;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding: 2rem;
    background: var(--surface-solid);
    color: var(--text-secondary);
    text-align: center;

    strong {
      color: var(--text-color);
      font-size: 1.8rem;
    }

    span {
      font-size: 1.2rem;
    }
  }

  .preview-dots {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.2rem;
    padding: 0.2rem;
    background: rgba(8, 12, 24, 0.64);

    button {
      display: grid;
      width: 3.6rem;
      height: 4.4rem;
      place-items: center;
      padding: 0;
      border: 0;
      border-radius: 0.6rem;
      background: transparent;
      cursor: pointer;
      transition: background-color 0.2s ease, transform 0.2s ease;

      &::before {
        width: 0.85rem;
        height: 0.85rem;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.62);
        content: "";
      }

      &.is-active::before {
        background: var(--green);
        box-shadow: 0 0 0 0.3rem color-mix(in srgb, var(--green) 22%, transparent);
        transform: scale(1.18);
      }

      &:focus-visible {
        outline: 2px solid #ffffff;
        outline-offset: 0.25rem;
      }

      &.preview-playback {
        color: #ffffff;

        &::before {
          display: none;
        }
      }
    }
  }

  .carousel-footer {
    position: relative;
    z-index: 3;
    display: flex;
    align-items: center;
    gap: 2.4rem;
    margin-top: 1.2rem;
    padding: 0 0 2.2rem clamp(2.2rem, 4vw, 4.2rem);

    .project-image-dots {
      bottom: auto;
      flex-shrink: 0;
      gap: 0;
      padding: 0;
      background: transparent;

      button {
        width: 3.2rem;
        height: 4.4rem;
      }

      button::before {
        background: color-mix(in srgb, var(--text-secondary) 45%, transparent);
      }

      button.is-active::before {
        background: var(--green);
      }

      button:focus-visible {
        outline-color: var(--green);
      }
    }
  }

  .project-image:hover,
  .project-image:active,
  .preview-dots button:hover,
  .preview-dots button:active,
  .slide-progress button:hover,
  .slide-progress button:active {
    transform: none;
    filter: none;
    box-shadow: none;
  }

  .slide-progress {
    display: grid;
    min-width: 0;
    flex: 1;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.75rem;

    button {
      position: relative;
      display: flex;
      height: 3.4rem;
      align-items: center;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;

      &::before {
        width: 100%;
        height: 0.38rem;
        border-radius: 999px;
        background: color-mix(in srgb, var(--text-secondary) 26%, transparent);
        content: "";
      }

      &:focus-visible {
        outline: 2px solid var(--green);
        outline-offset: 0.45rem;
      }
    }

    .progress-fill {
      position: absolute;
      top: calc(50% - 0.19rem);
      left: 0;
      width: 100%;
      height: 0.38rem;
      border-radius: 999px;
      background: var(--green);
      transform-origin: left center;
    }

    button.is-active {
      .progress-fill {
        box-shadow: 0 0 1.2rem color-mix(in srgb, var(--green) 45%, transparent);
      }
    }
  }

  .carousel-controls {
    display: flex;
    gap: 0.85rem;
    padding-right: clamp(2.2rem, 4vw, 4.2rem);

    button {
      display: grid;
      width: 5rem;
      height: 5rem;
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

  @media (max-width: 1024px) {
    margin-top: 9rem;

    .section-heading {
      display: grid;
      gap: 1.2rem;
      margin-bottom: 2.5rem;
    }

    .project-slide {
      grid-template-columns: 1fr;
      grid-template-areas: "heading" "copy" "preview";
      grid-template-rows: auto;
      gap: 2.5rem;
      height: auto;
      min-height: 0;
    }

    .project-deck-card {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .project-copy {
      order: 2;
      padding: 0;
    }

    .project-preview {
      width: 100%;
      height: auto;
      order: 1;
      min-height: 0;
      justify-self: center;
    }
  }

  @media (max-width: 560px) {
    .project-carousel {
      width: 100%;
      margin-top: 5rem;
      border-radius: 1.8rem;
    }

    .project-slide {
      gap: 2rem;
      padding: 1.25rem;
    }

    /* Keep the title, external link and slide counter usable on narrow phones. */
    .project-topline {
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 0.8rem 1rem;
    }

    .project-label {
      min-width: 0;
      flex: 1 1 12rem;
    }

    .project-header-actions {
      min-width: 0;
      flex: 0 1 auto;
      gap: 0.7rem;
    }

    .project-header-actions .project-links a {
      max-width: 100%;
      white-space: nowrap;
    }

    .project-count {
      flex: 0 0 auto;
    }

    h3 {
      font-size: clamp(2.1rem, 7vw, 2.65rem);
    }

    .project-preview {
      height: auto;
      min-height: 0;
      padding: 0.85rem;
      border-radius: 0.8rem;
    }

    .preview-dots {
      bottom: 0.75rem;
      gap: 0.6rem;
    }

    .project-links {
      margin-top: 2rem;
    }

    .carousel-footer {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1rem;
      padding: 0 1.25rem 1.25rem;
    }

    .slide-progress {
      gap: 0.45rem;

      button {
        height: 4.4rem;
      }
    }

    .carousel-controls {
      justify-content: center;
      gap: 0.55rem;
      padding-right: 0;

      button {
        width: 4.4rem;
        height: 4.4rem;
      }
    }

    .project-description {
      font-size: 1.5rem;
    }
  }
  .project-preview.laptop-mockup {
    width: min(100%, 68rem);
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
  }

  .laptop-device {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 2;
    isolation: isolate;
  }

  .laptop-device__frame {
    display: block;
    width: 100%;
    height: auto;
    pointer-events: none;
    user-select: none;
  }

  .laptop-screen {
    position: absolute;
    z-index: 1;
    left: 14.45%;
    top: 11.3%;
    width: 71.1%;
    height: 61.9%;
    overflow: hidden;
    border-radius: 0.1rem;
    background: #08090b;

    .project-image-slider,
    .project-image,
    .project-image-placeholder {
      width: 100%;
      height: 100%;
      aspect-ratio: auto;
      border: 0;
      border-radius: 0;
      background: #08090b;
    }

    .project-image::after {
      display: none;
    }

    .project-image img {
      background: #08090b;
    }

    .project-image-placeholder {
      gap: 0.6rem;
      color: #adb5c3;
      padding: 1rem;

      strong {
        color: #f1f3f7;
        font-size: clamp(1.2rem, 1.6vw, 1.8rem);
      }

      span {
        font-size: clamp(1rem, 1.2vw, 1.2rem);
      }
    }
  }
  .laptop-mockup .preview-dots {
    bottom: auto;
    min-height: 4.4rem;
    margin-top: 1.8rem;
    padding: 0;
    gap: 0;
    background: transparent;

    button::before {
      background: color-mix(in srgb, var(--text-secondary) 45%, transparent);
    }

    button {
      width: 4.4rem;
      height: 4.4rem;
    }

    button:focus-visible {
      outline-color: var(--green);
    }
  }

  @media (min-width: 1025px) {
    .section-heading {
      margin-bottom: 1rem;
    }

    .project-carousel {
      margin-top: 3.2rem;

      &::before {
        top: -0.6rem;
        height: 0.6rem;
      }

      &::after {
        top: -1.2rem;
        height: 0.6rem;
      }

      .project-carousel-page {
        height: 0.6rem;
      }

      .project-carousel-page--three {
        top: -1.8rem;
      }

      .project-carousel-page--four {
        top: -2.4rem;
      }
    }

    .project-slide {
      grid-template-columns: minmax(0, 1fr) minmax(32rem, 1fr);
      min-height: 0;
      padding: 1.4rem 2.6rem;
      column-gap: 2.8rem;
      row-gap: 1.2rem;
    }

    .project-card-header {
      padding-bottom: 1rem;

      h3 {
        margin-top: 0.6rem;
        font-size: clamp(2.8rem, 2.6vw, 3.6rem);
      }
    }

    .project-copy .project-stack {
      margin-top: 1.2rem;
      padding-top: 1.2rem;
    }

    .project-links {
      margin-top: 1.2rem;
    }

    .project-preview.laptop-mockup {
      width: min(100%, 54rem);
    }

    .laptop-device {
      /* Collapse the image's empty top/bottom space without scaling the laptop. */
      margin-block: -1.8rem;
    }

    .laptop-mockup .preview-dots {
      margin-top: 0;
    }

    .carousel-footer {
      margin-top: 0;
      padding: 0 0 1rem 2.6rem;
    }

    .carousel-controls {
      padding-right: 2.6rem;

      button {
        width: 4.4rem;
        height: 4.4rem;
      }
    }
  }

  :root.light & {
    .project-carousel {
      border-color: #dce4dc;
      outline: none;
      background: linear-gradient(125deg, #ffffff 0%, #fdfcf9 65%, #f0f5ee 100%);
      box-shadow: 0 2rem 5rem rgba(27, 48, 36, 0.09), 0 0.2rem 0.6rem rgba(27, 48, 36, 0.03);
    }

    .project-card-header {
      border-bottom-color: #e2e8df;

      h3 {
        color: #193c2d;
      }
    }

    .project-label {
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      color: #37634b;

      &::before {
        width: 0.6rem;
        height: 0.6rem;
        border-radius: 50%;
        background: #538361;
        content: "";
      }
    }

    .project-count {
      padding: 0.6rem 0.9rem;
      border: 1px solid #dfe7dd;
      border-radius: 0.7rem;
      background: #f3f6f0;
      color: #516b58;
      font-variant-numeric: tabular-nums;
    }

    .project-description {
      color: #4d5e53;
      line-height: 1.85;
    }

    .stack-label {
      color: #5a7160;
      font-size: 1rem;
      letter-spacing: 0.12em;
    }

    .tech-list li {
      padding: 0.7rem 0.95rem;
      border-color: #dfe6dc;
      border-radius: 0.7rem;
      background: #f3f6f0;
      color: #344b3d;
      line-height: 1.2;
    }

    .project-card-header .project-links a {
      border-color: #1b4332;
      border-radius: 0.9rem;
      background: #1b4332;
      color: #ffffff;

      &:hover {
        background: #285640;
      }
    }

    .carousel-footer {
      margin-top: 0;
      padding-top: 1.6rem;
      border-top: 1px solid #e2e8df;
      background: rgba(240, 244, 237, 0.45);
      border-radius: 0 0 2.6rem 2.6rem;
    }

    .slide-progress button::before {
      background: #d9e2d6;
    }

    .slide-progress button.is-active .progress-fill {
      box-shadow: none;
    }

    .laptop-screen .project-image-placeholder {
      background: radial-gradient(ellipse at top, #e5efdf, #f6f8f2 75%);
      color: #61765e;

      strong {
        color: #234333;
      }
    }

    @media (max-width: 560px) {
      .project-card-header {
        padding-bottom: 1.8rem;
      }

      .carousel-footer {
        border-radius: 0 0 1.4rem 1.4rem;
      }
    }
  }


`;

export const ImageModal = styled.div`
  position: fixed;
  z-index: 1200;
  inset: 0;
  display: grid;
  place-items: center;
  padding: clamp(1.2rem, 3vw, 3.6rem);
  background: rgba(20, 14, 42, 0.14);
  backdrop-filter: blur(1.15rem);

  .image-modal__dialog {
    position: relative;
    display: flex;
    width: min(100%, 108rem);
    max-height: calc(78dvh - 2.4rem);
    align-items: center;
    justify-content: center;
    padding: 0.6rem;
    border: 1px solid color-mix(in srgb, var(--green) 34%, var(--border));
    border-radius: 1.5rem;
    background: color-mix(in srgb, var(--surface-solid) 72%, transparent);
    box-shadow: 0 1.4rem 4rem rgba(0, 0, 0, 0.22);
  }

  .image-modal__stage {
    display: grid;
    width: 100%;
    height: calc(78dvh - 4rem);
    place-items: center;
    overflow: hidden;
    border-radius: 1rem;
  }

  .image-modal__image {
    grid-area: 1 / 1;
    display: block;
    width: auto;
    max-width: 100%;
    max-height: calc(78dvh - 4rem);
    height: auto;
    border-radius: 1rem;
    object-fit: contain;
  }

  .image-modal__arrow {
    position: absolute;
    z-index: 1;
    top: 50%;
    display: grid;
    width: 4.6rem;
    height: 4.6rem;
    place-items: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.38);
    border-radius: 50%;
    background: rgba(8, 12, 24, 0.78);
    color: #ffffff;
    cursor: pointer;
    transform: translateY(-50%);

    &:hover {
      background: var(--green);
    }

    &:focus-visible {
      outline: 3px solid #ffffff;
      outline-offset: 0.35rem;
    }
  }

  .image-modal__arrow--previous {
    left: 1.5rem;
  }

  .image-modal__arrow--next {
    right: 1.5rem;
  }

  .image-modal__count {
    position: absolute;
    bottom: 1.4rem;
    left: 50%;
    padding: 0.55rem 0.9rem;
    border-radius: 999px;
    background: rgba(8, 12, 24, 0.82);
    color: #ffffff;
    font-size: 1.15rem;
    font-weight: 700;
    transform: translateX(-50%);
  }

  .image-modal__close {
    position: absolute;
    z-index: 1;
    top: 1.25rem;
    right: 1.25rem;
    display: grid;
    width: 4.2rem;
    height: 4.2rem;
    place-items: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.38);
    border-radius: 50%;
    background: rgba(8, 12, 24, 0.78);
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;

    &:hover {
      background: var(--green);
      transform: scale(1.05);
    }

    &:focus-visible {
      outline: 3px solid #ffffff;
      outline-offset: 0.35rem;
    }
  }

  @media (max-width: 560px) {
    padding: 1rem;

    .image-modal__dialog {
      max-height: calc(82dvh - 2rem);
      padding: 0.55rem;
      border-radius: 1.1rem;
    }

    .image-modal__image {
      max-height: calc(82dvh - 3.1rem);
      border-radius: 0.7rem;
    }

    .image-modal__stage {
      height: calc(82dvh - 3.1rem);
    }

    .image-modal__arrow {
      width: 4rem;
      height: 4rem;
    }

    .image-modal__arrow--previous {
      left: 1rem;
    }

    .image-modal__arrow--next {
      right: 1rem;
    }

    .image-modal__close {
      top: 1rem;
      right: 1rem;
      width: 3.8rem;
      height: 3.8rem;
    }
  }
`;
