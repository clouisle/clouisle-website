import Image from "next/image";
import Link from "next/link";
import ChromaText from "../components/ChromaText";
import Reveal from "../components/Reveal";
import ScenarioNav from "./ScenarioNav";
import { notFound } from "next/navigation";
export { generateStaticParams } from "../generateStaticParams";

import { hasLocale, translations } from "../../i18n/translations";
import { assetUrl, CONTACT_URL, pageSeoMetadata, localizedPageMetadata } from "../../seo";
import type { Metadata } from "next";

type ScenariosPageProps = {
  params: Promise<{ lang: string }>;
};

const scenarioImages: Record<string, string> = {
  "knowledge-qa": "knowledge",
  "support-triage": "support",
  "document-review": "documents",
  "compliance-review": "compliance",
  "data-answer": "data",
  "engineering-ops": "engineering",
  "cross-system": "workflow",
  "content-generation": "content",
};

export async function generateMetadata({ params }: ScenariosPageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const seo = pageSeoMetadata[lang].scenarios;
  return localizedPageMetadata(lang, seo.title, seo.description, "/scenarios", seo.keywords);
}

export default async function ScenariosPage({ params }: ScenariosPageProps) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = translations[lang].scenariosPage;

  return (
    <div className="scenarios-page">
      <header className="scenarios-header">
        <Link className="scenarios-brand" href={`/${lang}`} aria-label="Clouisle">
          <Image className="scenarios-brand-mark" src={assetUrl("clouisle-mark.svg")} alt="" aria-hidden="true" width={30} height={30} unoptimized />
          <span className="scenarios-brand-name">Clouisle</span>
        </Link>
        <h1><ChromaText>{t.title}</ChromaText></h1>
        <p className="scenarios-intro">{t.intro}</p>
      </header>

      <div className="scenarios-experience">
        <ScenarioNav label={t.navigationLabel} scenarios={t.scenarios} />
        <section aria-label={t.eyebrow}>
          <Reveal className="scenarios-stories">
            {t.scenarios.map((scenario, index) => (
              <article className="scenario-story" id={scenario.id} key={scenario.id}>
                <div className="scenario-content">
                  <span className="scenario-index">{String(index + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {String(t.scenarios.length).padStart(2, "0")}</span>
                  <h2>{scenario.title}</h2>
                  <p className="scenario-label">{t.problemLabel}</p>
                  <p className="scenario-problem">{scenario.problem}</p>
                  <p className="scenario-label">{t.howLabel}</p>
                  <ul className="scenario-how">
                    {scenario.how.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="scenario-label">{t.metricsLabel}</p>
                  <ul className="scenario-metrics">
                    {scenario.metrics.map((metric) => <li key={metric}>{metric}</li>)}
                  </ul>
                </div>
                <div className="scenario-visual">
                  <Image src={`/scenario-images/${scenarioImages[scenario.id]}.webp`} alt="" fill sizes="(max-width: 799px) 90vw, 40vw" unoptimized />
                </div>
              </article>
            ))}
          </Reveal>
        </section>
      </div>

      <Reveal>
        <section className="scenarios-governance">
          <h2>{t.governance.title}</h2>
          <div className="scenarios-governance-items">
            {t.governance.items.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
          <Link href={`/${lang}/security`}>{t.governance.link} →</Link>
        </section>

        <section className="scenarios-start">
          <h2>{t.start.title}</h2>
          <ol>
            {t.start.steps.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="scenarios-cta">
          <h2>{t.cta.title}</h2>
          <p>{t.cta.description}</p>
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer">{t.cta.action}</a>
        </section>
      </Reveal>
    </div>
  );
}
