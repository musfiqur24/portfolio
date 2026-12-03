import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FileText, X } from "lucide-react";
import { useLenis } from "lenis/dist/lenis-react";
import styled from "styled-components";
import { resumePages } from "../../assets/resume-preview";

const PreviewDialog = styled.dialog`
  position: fixed;
  inset: 0;
  width: min(96vw, 104rem);
  height: min(92dvh, 110rem);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 1.6rem;
  background: var(--card-surface);
  color: var(--text-color);
  box-shadow: 0 2.4rem 8rem rgba(0, 0, 0, 0.3);

  &::backdrop {
    background: rgba(4, 11, 19, 0.7);
    backdrop-filter: blur(8px);
  }

  .resume-preview-content {
    display: flex;
    height: 100%;
    flex-direction: column;
  }

  .resume-preview-header {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: space-between;
    gap: 1.6rem;
    padding: 1.4rem 1.8rem;
    border-bottom: 1px solid var(--border);
  }

  .resume-preview-title {
    display: flex;
    align-items: center;
    gap: 1rem;

    > svg {
      color: var(--green);
    }

    h2 {
      font-size: 1.6rem;
      line-height: 1.4;
    }

    p {
      color: var(--text-secondary);
      font-size: 1.2rem;
    }
  }

  .resume-preview-close {
    display: grid;
    width: 4.4rem;
    height: 4.4rem;
    flex-shrink: 0;
    place-items: center;
    padding: 0;
    border: 1px solid var(--border);
    border-radius: 0.9rem;
    background: var(--surface-solid);
    color: var(--text-color);

    &:hover {
      background: var(--card-bg-hover);
      box-shadow: none;
      transform: none;
    }
  }

  .resume-preview-pages {
    width: 100%;
    min-height: 0;
    flex: 1;
    overflow: auto;
    overscroll-behavior: contain;
    padding: clamp(0.8rem, 2vw, 2rem);
    background: var(--surface-solid);
  }

  .resume-preview-page {
    max-width: 90rem;
    margin: 0 auto 1.6rem;
    background: #ffffff;
    box-shadow: 0 0.4rem 1.6rem rgba(0, 0, 0, 0.12);

    &:last-child {
      margin-bottom: 0;
    }

    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  .resume-preview-error {
    margin-bottom: 1.6rem;
    color: var(--text-color);
    font-size: 1.4rem;
  }

  @media (max-width: 560px) {
    width: calc(100vw - 1.6rem);
    height: 94dvh;
    border-radius: 1rem;

    .resume-preview-header {
      padding: 1rem;
    }
  }
`;

export function ResumePreview({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    const wasLenisStopped = lenis?.isStopped;

    dialog?.showModal();
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (!wasLenisStopped) lenis?.start();
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [lenis]);

  return createPortal(
    <PreviewDialog
      ref={dialogRef}
      aria-labelledby="resume-preview-heading"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
          onClose();
        }
      }}
    >
      <div className="resume-preview-content">
        <div className="resume-preview-header">
          <div className="resume-preview-title">
            <FileText size={23} aria-hidden="true" />
            <div>
              <h2 id="resume-preview-heading">Musfiqur Rahman</h2>
              <p>Resume preview</p>
            </div>
          </div>
          <button type="button" className="resume-preview-close" aria-label="Close resume preview" onClick={onClose} autoFocus>
            <X size={21} aria-hidden="true" />
          </button>
        </div>
        <div className="resume-preview-pages" data-lenis-prevent tabIndex={0} role="region" aria-label="Resume pages">
          {hasImageError && (
            <p className="resume-preview-error" role="alert">
              The resume could not be loaded. Please refresh the page and try again.
            </p>
          )}
          {resumePages.map((page, index) => (
            <figure className="resume-preview-page" key={page.src}>
              <img
                src={page.src}
                width={page.width}
                height={page.height}
                alt={`Resume page ${index + 1} of ${resumePages.length}`}
                onError={() => setHasImageError(true)}
              />
              <figcaption className="sr-only">{page.text}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </PreviewDialog>,
    document.body
  );
}
