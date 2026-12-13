import { useEffect, useRef, useState } from "react";
import { SITE_URL } from "@/lib/site";
import { ArrowUpRight, X } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, PortfolioShell } from "@/components/portfolio-site";

export const WORK_PAGE_DESCRIPTION =
  "Excel tracking and reporting workbook: 12 linked sheets, 24 KPI cards, 12 charts, job applications, pitches, follow-ups, payments, and reconciliation.";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Career & Business Growth Management System | James Njoroge" },
      { name: "description", content: WORK_PAGE_DESCRIPTION },
      {
        property: "og:title",
        content: "Career & Business Growth Management System | James Njoroge",
      },
      { property: "og:description", content: WORK_PAGE_DESCRIPTION },
      {
        property: "og:url",
        content: `${SITE_URL}/work`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: `${SITE_URL}/work`,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Project",
          name: "Career & Business Growth Management System",
          description:
            "A single Excel workbook that runs two goals at once: a structured path to 500 job applications and a client-acquisition pipeline with traceable revenue in KES.",
          url: `${SITE_URL}/work#career-business-growth`,
        }),
      },
    ],
  }),
  component: WorkPage,
});

const caseStudyGallery = [
  {
    image: "/images/career-job-tracker.webp",
    alt: "Sample job application tracker with company names, URLs, and contact fields blurred.",
    caption: "Sample job application tracker · identifying employer and contact fields blurred",
  },
  {
    image: "/images/career-client-pipeline.webp",
    alt: "Sample client pitch tracker with business names, contact details, and online profiles blurred.",
    caption: "Sample client pipeline · business and contact details blurred",
  },
  {
    image: "/images/career-payment-transactions.webp",
    alt: "Sample payment ledger with client names, invoice numbers, transaction references, and individual amounts blurred.",
    caption:
      "Sample payment transactions · client, reference, and individual amount fields blurred",
  },
];

const builtFeatures = [
  {
    number: "01",
    title: "12 linked sheets",
    description:
      "two trackers with admin analytics, payment transactions, an activity log, a central settings sheet, two print-ready report sheets, a user guide and a test checklist.",
  },
  {
    number: "02",
    title: "Table-driven design",
    description:
      "20 Excel Tables with structured references, so formulas extend automatically as rows are added.",
  },
  {
    number: "03",
    title: "Interactive dashboard",
    description:
      "24 KPI cards and 12 charts, filterable by period, job category, application status, service, pitch status and lead source.",
  },
  {
    number: "04",
    title: "Automation",
    description:
      "follow-up alerts (overdue, due today, due soon), duplicate detection, status-driven calculations, and live action lists built without dynamic-array functions.",
  },
  {
    number: "05",
    title: "Data integrity",
    description:
      "a Data Check column on every tracker flags inconsistent rows instead of deleting them, and a dashboard reconciliation card confirms the figures tie to the source tables.",
  },
  {
    number: "06",
    title: "Reporting",
    description:
      "weekly, monthly and quarterly reports that export to PDF with headers, footers and page numbers.",
  },
];

const designDecisions = [
  "Only genuinely submitted applications count toward the 500 target; saved and in-preparation ones never do.",
  "Revenue comes only from recorded payments, never from estimated deal values, and the workbook supports deposits, installments and refunds.",
  "Every pitch is its own record, so one business can receive several service pitches without overwriting history.",
  "It's macro-free by default. An optional Office Script covers automatic activity logging, which formulas alone can't do reliably.",
];

const caseStudyTools = [
  "Excel Tables",
  "Structured references",
  "Data validation",
  "Conditional formatting",
  "Named ranges",
  "Office Scripts",
];

const websiteProjects = [
  {
    name: "Urban Flame Grill",
    description: "Restaurant website with menu, table booking and ordering buttons.",
    image: "/images/urban-flame.webp",
    alt: "Urban Flame Grill website home page",
    url: "https://restaurant-website-olive-omega.vercel.app/",
  },
  {
    name: "PrimeCare Medical Centre",
    description: "Clinic website with services, doctors and appointment booking.",
    image: "/images/primecare.webp",
    alt: "PrimeCare Medical Centre website home page",
    url: "https://clinic-website-nu-green.vercel.app/",
  },
  {
    name: "Royal Touch Beauty & Barber",
    description: "Salon website with services, gallery, pricing and booking.",
    image: "/images/royal-touch.webp",
    alt: "Royal Touch Beauty & Barber website home page",
    url: "https://salon-website-six-ivory.vercel.app/",
  },
];

function WorkPage() {
  return (
    <PortfolioShell>
      <PageIntro
        description="A live online store, an AI research project and three website builds."
        kicker="Work"
        title="Things I have built"
      />
      <section className="site-section">
        <div className="site-container section-content">
          <div className="project-spotlight">
            <div>
              <p className="eyebrow">Online store</p>
              <h2 className="section-title">JnB Power Tools &amp; Digital Electronics</h2>
            </div>
            <img
              alt="JnB Power Tools online store home page"
              className="project-preview"
              height="677"
              loading="lazy"
              src="/images/jnb.webp"
              width="1400"
            />
            <div className="project-details">
              <div>
                <h3>From storefront to operations</h3>
                <p>Design, development and launch</p>
              </div>
              <ul className="deliverables">
                <li>Online store with shopping cart and checkout</li>
                <li>M-Pesa payments through the Daraja API</li>
                <li>Customer sign-up and login</li>
                <li>Admin dashboard to track orders and add products</li>
                <li>Security hardening, including SQL injection protection and rate limiting</li>
                <li>Domain setup and Google indexing</li>
                <li>Google Business Profile setup and optimisation</li>
              </ul>
            </div>
            <a
              className="text-link"
              href="https://www.jnbpowertools.co.ke/"
              rel="noreferrer"
              target="_blank"
            >
              Visit jnbpowertools.co.ke <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container section-content">
          <div>
            <p className="eyebrow">Fourth year project</p>
            <h2 className="section-title">CropTech</h2>
          </div>
          <div className="croptech-panel">
            <p className="section-lead">
              An AI-powered mobile app for crop disease detection, built on a convolutional neural
              network approach.
            </p>
            <div className="croptech-stat">
              <strong>96%</strong>
              <p className="muted-copy">
                Model accuracy across seven crops, as recorded in the project documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="career-business-growth-title"
        className="site-section case-study-section"
        id="career-business-growth"
      >
        <div className="site-container section-content">
          <header className="case-study-header">
            <p className="eyebrow">Data Analytics &amp; Automation</p>
            <h2 className="case-study-title" id="career-business-growth-title">
              Career &amp; Business Growth Management System
            </h2>
            <p className="case-study-subtitle">
              Excel-based tracking, analytics and reporting platform
            </p>
            <p className="case-study-summary">
              A single Excel workbook that runs two goals at once: a structured path to 500 job
              applications and a client-acquisition pipeline with traceable revenue in KES.
            </p>
          </header>

          <figure className="case-study-dashboard">
            <img
              alt="Executive dashboard showing career and business KPIs, reporting filters, data integrity checks, and performance charts."
              fetchPriority="high"
              height="926"
              src="/images/career-dashboard.webp"
              width="1906"
            />
            <figcaption>Sample dashboard · aggregate workbook view</figcaption>
          </figure>

          <div className="page-actions case-study-actions">
            <Button asChild className="action-button button-primary" size="lg">
              <a
                href="https://github.com/Gig-Master/Career_Business_Growth_Management_System.git"
                rel="noreferrer"
                target="_blank"
              >
                View on GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild className="action-button button-outline" size="lg" variant="outline">
              <Link to="/contact">
                Discuss a similar system <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div aria-label="Project figures" className="case-study-stats">
            <div className="case-study-stat">
              <strong>12</strong>
              <span>linked sheets</span>
            </div>
            <div className="case-study-stat">
              <strong>24 / 12</strong>
              <span>KPI cards / charts</span>
            </div>
            <div className="case-study-stat">
              <strong>20</strong>
              <span>Excel Tables</span>
            </div>
            <div className="case-study-stat">
              <strong>0</strong>
              <span>formula errors across 4,202 formulas</span>
            </div>
          </div>

          <div className="case-study-context-grid">
            <article className="case-study-context">
              <p className="eyebrow">Overview</p>
              <p>
                It works as a management system rather than a collection of spreadsheets, with data
                entry, automated follow-up alerts, interactive dashboards and print-ready reports.
              </p>
            </article>
            <article className="case-study-context">
              <p className="eyebrow">The problem</p>
              <p>
                Job hunting and freelance prospecting both produce scattered data: applications,
                follow-ups, pitches, deals and payments. Without structure, it's hard to see what's
                overdue, what's converting, and what has actually been paid.
              </p>
            </article>
          </div>

          <section aria-labelledby="case-study-build-title" className="case-study-subsection">
            <div className="case-study-section-heading">
              <p className="eyebrow">The system</p>
              <h3 className="case-study-heading" id="case-study-build-title">
                What I built
              </h3>
            </div>
            <div className="case-study-ledger">
              {builtFeatures.map((feature) => (
                <article className="case-study-ledger-row" key={feature.number}>
                  <span aria-hidden="true" className="case-study-ledger-number">
                    {feature.number}
                  </span>
                  <p>
                    <strong>{feature.title}:</strong> {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="case-study-gallery-title" className="case-study-subsection">
            <div className="case-study-section-heading">
              <p className="eyebrow">Workbook views</p>
              <h3 className="case-study-heading" id="case-study-gallery-title">
                Screenshots
              </h3>
            </div>
            <CaseStudyGallery />
          </section>

          <section aria-labelledby="case-study-decisions-title" className="case-study-subsection">
            <div className="case-study-section-heading">
              <p className="eyebrow">Design decisions</p>
              <h3 className="case-study-heading" id="case-study-decisions-title">
                Rules that keep the numbers honest
              </h3>
            </div>
            <div className="case-study-decision-grid">
              {designDecisions.map((decision, index) => (
                <article className="case-study-decision" key={decision}>
                  <span aria-hidden="true" className="case-study-ledger-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{decision}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="case-study-proof-grid">
            <article className="case-study-proof">
              <p className="eyebrow">Testing</p>
              <p>
                I tested it with realistic sample data across job, pitch, payment, filter and
                report-period scenarios. 26 tests passed against hand-computed expectations, and the
                workbook recalculates with 0 formula errors across 4,202 formulas.
              </p>
            </article>
            <article className="case-study-proof">
              <p className="eyebrow">Honest limitations</p>
              <p>
                No PivotTables, slicers or Power Query (formula-driven filters instead), and the
                Office Script is untested.
              </p>
            </article>
          </div>

          <div aria-label="Tools used" className="case-study-tools">
            {caseStudyTools.map((tool) => (
              <span className="case-study-tool" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="career-case-study-cta-title"
        className="site-section case-study-cta"
      >
        <div className="site-container section-content">
          <p className="eyebrow">A useful next step</p>
          <h2 className="section-title" id="career-case-study-cta-title">
            Need a tracking or reporting system for your business?
          </h2>
          <div className="page-actions">
            <Button asChild className="action-button button-primary" size="lg">
              <Link to="/contact">
                Let's work together <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild className="action-button button-outline" size="lg" variant="outline">
              <a href="https://wa.me/254704116291" rel="noreferrer" target="_blank">
                WhatsApp <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container section-content">
          <div>
            <p className="eyebrow">Website showcase</p>
            <h2 className="section-title">Small screens, clear experiences.</h2>
          </div>
          <div className="demo-grid">
            {websiteProjects.map((project) => (
              <article className="demo-card" key={project.name}>
                <img
                  alt={project.alt}
                  height="726"
                  loading="lazy"
                  src={project.image}
                  width="1400"
                />
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a className="text-link" href={project.url} rel="noreferrer" target="_blank">
                  Open live demo <ArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container section-content">
          <p className="eyebrow">Have a project in mind?</p>
          <h2 className="section-title">Let’s build something that works.</h2>
          <div className="page-actions">
            <Button asChild className="action-button button-primary" size="lg">
              <Link to="/contact">
                Start a conversation <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PortfolioShell>
  );
}

function CaseStudyGallery() {
  const [activeImage, setActiveImage] = useState<(typeof caseStudyGallery)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeImage && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [activeImage]);

  return (
    <>
      <div className="case-study-gallery">
        {caseStudyGallery.map((image, index) => (
          <figure className="case-study-gallery-item" key={image.image}>
            <Button
              aria-haspopup="dialog"
              aria-label={`Open larger view of ${image.alt}`}
              className="case-study-gallery-trigger"
              onClick={() => setActiveImage(image)}
              title="Open larger screenshot"
              type="button"
              variant="ghost"
            >
              <img
                alt={image.alt}
                height={index === 0 ? 891 : index === 1 ? 912 : 886}
                loading="lazy"
                src={image.image}
                width={index === 0 ? 1901 : 1906}
              />
            </Button>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        aria-labelledby="case-study-lightbox-title"
        className="case-study-lightbox"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        onClose={() => setActiveImage(null)}
        ref={dialogRef}
      >
        {activeImage ? (
          <div className="case-study-lightbox-content">
            <div className="case-study-lightbox-bar">
              <p className="case-study-lightbox-title" id="case-study-lightbox-title">
                {activeImage.caption}
              </p>
              <Button
                aria-label="Close enlarged screenshot"
                onClick={() => dialogRef.current?.close()}
                size="icon"
                title="Close enlarged screenshot"
                type="button"
                variant="ghost"
              >
                <X aria-hidden="true" />
              </Button>
            </div>
            <img alt={activeImage.alt} src={activeImage.image} />
          </div>
        ) : null}
      </dialog>
    </>
  );
}