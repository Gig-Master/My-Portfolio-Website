import { ArrowUpRight } from "lucide-react";
import { Link, createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { PageIntro, PortfolioShell } from "@/components/portfolio-site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | James Njoroge" },
      {
        name: "description",
        content:
          "Web and software development, SEO and AI search visibility, workflow automation, and data analytics by James Njoroge.",
      },
      { property: "og:title", content: "Services | James Njoroge" },
      {
        property: "og:description",
        content: "Web development, search visibility, AI integration and data analytics.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    number: "01",
    title: "Web design and software development",
    audience: "For businesses that need a site or a working product",
    items: [
      "Professional, responsive websites",
      "Online stores with M-Pesa payments",
      "Admin dashboards and customer accounts",
      "Practical software and digital products",
    ],
  },
  {
    number: "02",
    title: "Search visibility",
    audience: "For businesses that want to be found",
    items: [
      "SEO: ranking in search results",
      "GEO: visibility in AI-generated answers",
      "AEO: being the direct answer to a question",
      "Google Business Profile setup and optimisation",
    ],
  },
  {
    number: "03",
    title: "AI integration and automation",
    audience: "For teams losing time to repetitive work",
    items: ["Adding AI features to existing tools", "Automating routine workflows"],
  },
  {
    number: "04",
    title: "Data analytics and visualisation",
    audience: "For anyone who needs clearer numbers",
    items: [
      "Data cleaning and analysis",
      "Charts and dashboards that make data easier to understand",
    ],
  },
];

function ServicesPage() {
  return (
    <PortfolioShell>
      <PageIntro
        description="Websites, search visibility, automation and analytics—built around the needs of your business."
        kicker="Services"
        title="How I can help"
      />
      <section className="site-section">
        <div className="site-container section-content">
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row" key={service.number}>
                <div className="service-row-intro">
                  <p className="eyebrow">{service.number}</p>
                  <h2>{service.title}</h2>
                  <p>{service.audience}</p>
                  {service.number === "04" ? (
                    <Link className="text-link" hash="career-business-growth" to="/work">
                      See a case study <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
                <ul className="deliverables">
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="site-section">
        <div className="site-container section-content">
          <p className="eyebrow">Let’s talk about your next project</p>
          <h2 className="section-title">Start with the problem you want to solve.</h2>
          <div className="page-actions">
            <Button asChild className="action-button button-primary" size="lg">
              <Link to="/contact">
                Get in touch <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PortfolioShell>
  );
}
