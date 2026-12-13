import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, PortfolioShell } from "@/components/portfolio-site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About James Njoroge" },
      {
        name: "description",
        content:
          "Meet James Njoroge, a Kenya-based digital solution specialist with a Computer Science degree and training in analytics and software engineering.",
      },
      { property: "og:title", content: "About James Njoroge" },
      {
        property: "og:description",
        content: "Computer Science, software engineering, data analytics and practical technology.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PortfolioShell>
      <PageIntro
        description="A Kenya-based digital solution specialist focused on practical technology that addresses real-world challenges."
        kicker="About"
        title="James Njoroge"
      />
      <section className="site-section">
        <div className="site-container about-grid">
          <div className="about-copy">
            <p>
              My work spans web and software development, digital visibility, data analytics and
              AI-driven solutions, with an emphasis on helping businesses operate more effectively
              and grow in an increasingly digital environment.
            </p>
            <p className="muted-copy">
              I hold a degree in Computer Science from Kirinyaga University, complemented by the
              Google Data Analytics Certificate and software engineering training from PLP Academy.
              This foundation shapes my approach to technology: combining analytical thinking,
              technical development and a practical understanding of business needs.
            </p>
            <p className="muted-copy">
              I apply these skills through hands-on projects, including an M-Pesa-enabled online
              store for JnB Power Tools and CropTech, an AI-powered application designed to detect
              crop diseases. These projects reflect my commitment to continuous learning, thoughtful
              problem-solving and developing technology that delivers practical value.
            </p>
            <blockquote className="about-quote">
              “Understand the challenge, apply the right technology and build solutions that make a
              meaningful difference.”
            </blockquote>
            <div className="page-actions">
              <Button asChild className="action-button button-primary" size="lg">
                <Link to="/contact">
                  Work with me <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild className="action-button button-outline" variant="outline">
                <Link to="/work">
                  See my work <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          <figure className="portrait-frame">
            <img
              alt="Portrait of James Njoroge"
              height="768"
              loading="lazy"
              src="/images/james.webp"
              width="640"
            />
          </figure>
        </div>
      </section>
      <section className="site-section">
        <div className="site-container section-content">
          <div>
            <p className="eyebrow">Learning and practice</p>
            <h2 className="section-title">Education &amp; certificates</h2>
          </div>
          <div className="education-list">
            <article className="education-row">
              <h3>BSc Computer Science</h3>
              <p>Kirinyaga University</p>
            </article>
            <article className="education-row">
              <h3>Google Data Analytics Certificate</h3>
              <p>Google</p>
            </article>
            <article className="education-row">
              <h3>Software Engineering Certificate</h3>
              <p>PLP Academy</p>
            </article>
          </div>
        </div>
      </section>
    </PortfolioShell>
  );
}