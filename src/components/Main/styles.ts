import styled from "styled-components";
import { sectionLayout } from "../../styles/sections";

export const Container = styled.main`
  position: relative;
  isolation: isolate;
  max-width: 154rem;
  padding: 0 clamp(2rem, 7vw, 12rem);
  margin: 0 auto;
  overflow: hidden;

  [id^="tsparticles"] {
    position: fixed;
    inset: 0;
    z-index: 0;
    width: 100vw;
    height: 100dvh;
    contain: paint;
    opacity: 0.58;
    pointer-events: none;
  }

  > section {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 767px) {
    width: 100%;
    padding-inline: clamp(1.6rem, 4vw, 2.8rem);

    [id^="tsparticles"] {
      opacity: 0.42;
    }
  }

  @media (max-width: 380px) {
    padding-inline: 1rem;
  }

  && {
    ${sectionLayout}
  }
`;
