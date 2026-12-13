import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PortfolioShell } from "@/components/portfolio-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "James Njoroge | Digital Solution Specialist" },
      {
        name: "description",
        content:
          "Digital solutions for growing businesses: web development, analytics, search visibility and AI automation by James Njoroge in Kenya.",
      },
      { property: "og:title", content: "James Njoroge | Digital Solution Specialist" },
      {
        property: "og:description",
        content: "Web development, data analytics, digital growth and practical AI solutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PortfolioShell>
      <section className="home-hero">
        <img
          alt="James at his desk with code and a digital dashboard on screen"
          className="home-hero-image"
          fetchPriority="high"
          height="941"
          src="/images/workspace.webp"
          width="1672"
        />
        <div className="home-hero-content">
          <p className="eyebrow">Based in Kenya · Available worldwide</p>
          <h1 className="home-hero-title">James Njoroge</h1>
          <p className="home-hero-role">Digital Solution Specialist</p>
          <p className="home-hero-copy">
            I design and build digital solutions that help businesses grow, make better decisions,
            and work smarter.
          </p>
          <p className="home-hero-tags">Web development · Data analytics · AI · Digital growth</p>
          <div className="hero-actions">
            <Button asChild className="action-button button-primary" size="lg">
              <Link to="/contact">
                Let’s work together <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild className="action-button button-outline" size="lg" variant="outline">
              <Link to="/work">
                Explore my work <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container section-content">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">Solutions made for real-world needs.</h2>
          </div>
          <div className="selected-work-list">
            <article className="work-feature home-work-entry">
              <img
                alt="JnB Power Tools online store home page"
                className="work-feature-image"
                height="677"
                loading="lazy"
                src="/images/jnb.webp"
                width="1400"
              />
              <div className="work-feature-copy">
                <p className="eyebrow">Online store · M-Pesa payments</p>
                <h3>JnB Power Tools &amp; Digital Electronics</h3>
                <p className="muted-copy">
                  A complete shopping experience, from cart and checkout to an admin dashboard for
                  orders and products.
                </p>
                <Link className="text-link" to="/work">
                  Read the case study <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
            <article className="work-feature home-work-entry home-croptech-entry">
              <div
                aria-label="96 percent model accuracy across seven crops"
                className="home-croptech-stat"
              >
                <strong>96%</strong>
                <span>Model accuracy across seven crops</span>
              </div>
              <div className="work-feature-copy">
                <p className="eyebrow">Fourth year project</p>
                <h3>CropTech</h3>
                <p className="muted-copy">
                  An AI-powered mobile app for crop disease detection, built on a convolutional
                  neural network approach.
                </p>
                <Link className="text-link" to="/work">
                  Read about CropTech <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
            <article className="work-feature home-work-entry">
              <img
                alt="Sample executive dashboard showing career and business KPIs, filters, and charts"
                className="work-feature-image"
                height="926"
                loading="lazy"
                src="/images/career-dashboard.webp"
                width="1906"
              />
              <div className="work-feature-copy">
                <p className="eyebrow">Data analytics &amp; automation</p>
                <h3>Career &amp; Business Growth Management System</h3>
                <p className="case-study-home-subtitle">
                  Excel-based tracking, analytics and reporting platform
                </p>
                <p className="muted-copy">
                  A single Excel workbook that runs two goals at once: a structured path to 500 job
                  applications and a client-acquisition pipeline with traceable revenue in KES.
                </p>
                <Link className="text-link" hash="career-business-growth" to="/work">
                  Read the case study <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
          <div className="page-actions">
            <Button asChild className="action-button button-outline" variant="outline">
              <Link to="/work">
                See all projects <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container section-content">
          <div>
            <p className="eyebrow">How I can help</p>
            <h2 className="section-title">Technology with a clear purpose.</h2>
          </div>
          <div className="service-teasers">
            <article className="service-teaser">
              <h3>Web &amp; software</h3>
              <p>
                Professional websites, online stores, dashboards and practical digital products.
              </p>
              <Link className="text-link" to="/services">
                Explore services <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
            <article className="service-teaser">
              <h3>Search visibility</h3>
              <p>SEO, GEO, AEO and Google Business Profile setup and optimisation.</p>
              <Link className="text-link" to="/services">
                Explore services <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
            <article className="service-teaser">
              <h3>AI &amp; analytics</h3>
              <p>Smarter workflows, clearer numbers and useful AI integrations.</p>
              <Link className="text-link" to="/services">
                Explore services <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="site-container section-content">
          <p className="eyebrow">Have a project in mind?</p>
          <h2 className="section-title">Let’s make something useful.</h2>
          <div className="page-actions">
            <Button asChild className="action-button button-primary" size="lg">
              <Link to="/contact">
                Start a conversation <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild className="action-button button-outline" size="lg" variant="outline">
              <a href="https://wa.me/254704116291" rel="noreferrer" target="_blank">
                WhatsApp me <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </PortfolioShell>
  );
}