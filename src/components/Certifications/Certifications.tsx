import { useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Hash } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Reveal } from "../motion/Reveal";
import { Container } from "./styles";
import StripeBillingArchitect from "../../assets/certifications/Professional Billing Architect.png";
import HubSpotSalesHub from "../../assets/certifications/HUBSPOT_SALES_HUB.png";
import HubSpotFoundations from "../../assets/certifications/HUBSPOT_FOUNDATION.png";
import StripePaymentsArchitect from "../../assets/certifications/Stripe_Professional Payment Architect.png";
import StripeAssociateArchitect from "../../assets/certifications/Stripe_Associate_Architect.png";
import HubSpotDataModelsAndApis from "../../assets/certifications/HUBSPOT_DATA_MODEL AND API.png";
import HubSpotDataIntegrations from "../../assets/certifications/HUBSPOT_DATA_INTEGRATION.png";
import HubSpotReporting from "../../assets/certifications/HUBSPOT_REPORTING.png";
import HubSpotAcademyWordmark from "../../assets/certifications/Hubspot Academy .png";
import JavaCertification from "../../assets/certifications/Java_Certification.png";

type Provider = "Stripe" | "HubSpot Academy" | "Udemy";

type Certification = {
  title: string;
  provider: Provider;
  issued: string;
  validityLabel?: string;
  validThrough: string;
  credentialId: string;
  image: string;
  imageAlt: string;
};

const institutionLogos: Record<Provider, { label: string; color: string; path: string }> = {
  "HubSpot Academy": {
    label: "HubSpot Academy",
    color: "#ff5c35",
    path: "M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z",
  },
  Stripe: {
    label: "Stripe",
    color: "#635bff",
    path: "M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z",
  },
  Udemy: {
    label: "Udemy",
    color: "#a435f0",
    path: "M12 0L5.81 3.573v3.574l6.189-3.574 6.191 3.574V3.573zM5.81 10.148v8.144c0 1.85.589 3.243 1.741 4.234S10.177 24 11.973 24s3.269-.482 4.448-1.474c1.179-.991 1.768-2.439 1.768-4.314v-8.064h-3.242v7.85c0 2.036-1.509 3.055-2.948 3.055-1.428 0-2.947-.991-2.947-3.027v-7.878z",
  },
};

const certifications: Certification[] = [
  {
    title: "60 Days of Java : The Complete Java Masterclass",
    provider: "Udemy",
    issued: "17 Sep 2025",
    validityLabel: "Course length",
    validThrough: "58 total hours",
    credentialId: "UC-45754906-dc8b-4458-8f82-3e2200e0a3ed",
    image: JavaCertification,
    imageAlt: "Udemy 60 Days of Java The Complete Java Masterclass certificate",
  },
  {
    title: "Professional Billing Architect",
    provider: "Stripe",
    issued: "21 Jun 2026",
    validThrough: "21 Jun 2028",
    credentialId: "185953290",
    image: StripeBillingArchitect,
    imageAlt: "Stripe Professional Billing Architect certificate",
  },
  {
    title: "Sales Hub Software Certified",
    provider: "HubSpot Academy",
    issued: "3 Jan 2026",
    validThrough: "2 Feb 2027",
    credentialId: "5c8766e6e74844948c5ad7ebe08d1543",
    image: HubSpotSalesHub,
    imageAlt: "HubSpot Sales Hub Software certificate",
  },
  {
    title: "Integrating With HubSpot I: Foundations Certified",
    provider: "HubSpot Academy",
    issued: "18 Dec 2025",
    validThrough: "17 Jan 2027",
    credentialId: "79e20d0ffaad420c9e6b40c0128e9074",
    image: HubSpotFoundations,
    imageAlt: "Integrating With HubSpot I Foundations certificate",
  },
  {
    title: "Professional Payments Architect",
    provider: "Stripe",
    issued: "21 Jun 2026",
    validThrough: "21 Jun 2028",
    credentialId: "185933845",
    image: StripePaymentsArchitect,
    imageAlt: "Stripe Professional Payments Architect certificate",
  },
  {
    title: "Associate Architect",
    provider: "Stripe",
    issued: "21 Jun 2026",
    validThrough: "21 Jun 2028",
    credentialId: "185932681",
    image: StripeAssociateArchitect,
    imageAlt: "Stripe Associate Architect certificate",
  },
  {
    title: "Architecture I: Data Models and APIs Certified",
    provider: "HubSpot Academy",
    issued: "25 Dec 2025",
    validThrough: "24 Jan 2027",
    credentialId: "118d16ea84a34c5dac4066a0cac9c38b",
    image: HubSpotDataModelsAndApis,
    imageAlt: "HubSpot Architecture I Data Models and APIs certificate",
  },
  {
    title: "Data Integrations Certified",
    provider: "HubSpot Academy",
    issued: "29 Dec 2025",
    validThrough: "28 Jan 2027",
    credentialId: "289c24efb80e42d3bff497e6e44e2017",
    image: HubSpotDataIntegrations,
    imageAlt: "HubSpot Data Integrations certificate",
  },
  {
    title: "Reporting Certified",
    provider: "HubSpot Academy",
    issued: "8 Jan 2026",
    validThrough: "7 Feb 2027",
    credentialId: "71db2ee94a6948e0800a638531d3b5fc",
    image: HubSpotReporting,
    imageAlt: "HubSpot Reporting certificate",
  },
];

export function Certifications() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeCertification = certifications[activeIndex];
  const activeInstitutionLogo = institutionLogos[activeCertification.provider];
  const providerClassName = `provider--${activeCertification.provider
    .toLowerCase()
    .replace(/\s+/g, "-")}-logo`;

  const showPrevious = () => {
    setDirection(-1);
    setActiveIndex((index) => (index - 1 + certifications.length) % certifications.length);
  };

  const showNext = () => {
    setDirection(1);
    setActiveIndex((index) => (index + 1) % certifications.length);
  };

  const selectCertification = (index: number) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  return (
    <Container id="certifications" aria-labelledby="certifications-heading">
      <div className="section-heading">
        <Reveal direction="left">
          <div>
            <span className="eyebrow">04 / Professional certifications</span>
            <h2 id="certifications-heading">Credentials built for real systems.</h2>
          </div>
        </Reveal>

        <Reveal direction="right" delay={0.08}>
          <p>
            Verified expertise across payments, CRM, integrations, data architecture,
            and reporting.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <section
          className="certification-carousel"
          aria-roledescription="carousel"
          aria-label="Professional certifications"
        >
          <span className="certification-carousel-page certification-carousel-page--three" aria-hidden="true" />
          <span className="certification-carousel-page certification-carousel-page--four" aria-hidden="true" />

          <AnimatePresence initial={false} mode="wait">
            <m.article
                key={activeCertification.credentialId}
                className="certification-card"
                id="certification-carousel-panel"
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, x: direction * 32 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: direction * -24 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: "easeOut" }}
                drag={prefersReducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) < 60) return;
                  if (info.offset.x < 0) showNext();
                  else showPrevious();
                }}
              >
                <div className="certification-details">
                  <div className="certification-topline">
                    {activeCertification.provider === "HubSpot Academy" ? (
                      <span className="provider provider--hubspot-logo" role="img" aria-label="HubSpot Academy">
                        <img src={HubSpotAcademyWordmark} alt="" loading="eager" />
                      </span>
                    ) : (
                      <span
                        className={`provider provider--wordmark ${providerClassName}`}
                        role="img"
                        aria-label={activeInstitutionLogo.label}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          focusable="false"
                          style={{ color: activeInstitutionLogo.color }}
                        >
                          <path d={activeInstitutionLogo.path} />
                        </svg>
                        <span className="provider-name">{activeInstitutionLogo.label}</span>
                      </span>
                    )}
                    <span className="credential-number">{String(activeIndex + 1).padStart(2, "0")} / {String(certifications.length).padStart(2, "0")}</span>
                  </div>

                  <h3>{activeCertification.title}</h3>
                  <p className="credential-holder">Issued to Musfiqur Rahman</p>

                  <dl className="certification-meta">
                    <div>
                      <dt><CalendarDays size={15} aria-hidden="true" /> Issued</dt>
                      <dd>{activeCertification.issued}</dd>
                    </div>
                    <div>
                      <dt><CalendarDays size={15} aria-hidden="true" /> {activeCertification.validityLabel ?? "Valid through"}</dt>
                      <dd>{activeCertification.validThrough}</dd>
                    </div>
                    <div className="credential-id">
                      <dt><Hash size={15} aria-hidden="true" /> Credential ID</dt>
                      <dd>{activeCertification.credentialId}</dd>
                    </div>
                  </dl>
                </div>

                <div className="certificate-image">
                  <img
                    src={activeCertification.image}
                    alt={activeCertification.imageAlt}
                    loading="eager"
                  />
                </div>
            </m.article>
          </AnimatePresence>

          <div className="certification-carousel-footer">
            <div
              className="certification-progress"
              role="tablist"
              aria-label="Choose a certification"
              style={{ gridTemplateColumns: `repeat(${certifications.length}, minmax(0, 1fr))` }}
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
              {certifications.map((certification, index) => (
                <button
                  type="button"
                  key={certification.credentialId}
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-controls="certification-carousel-panel"
                  aria-label={`Show ${certification.provider} ${certification.title}`}
                  className={index === activeIndex ? "is-active" : undefined}
                  onClick={() => selectCertification(index)}
                >
                  <m.span
                    className="progress-fill"
                    animate={{ scaleX: index === activeIndex ? 1 : 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: "easeOut" }}
                  />
                </button>
              ))}
            </div>

            <div className="certification-controls">
              <m.button
                type="button"
                aria-label="Show previous certification"
                onClick={showPrevious}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.06, x: -1 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              >
                <ArrowLeft size={22} strokeWidth={2.1} aria-hidden="true" />
              </m.button>
              <m.button
                type="button"
                aria-label="Show next certification"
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
    </Container>
  );
}
