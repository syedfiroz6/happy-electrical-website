
import Image from "next/image";
import Link from "next/link";
import { sitePath } from "@/lib/site";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Factory,
  HardHat,
  Network,
  PlugZap,
  Zap,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";

const industries = [
  {
    number: "01",
    title: "Manufacturing & Industrial",
    description:
      "Electrical product requirements for factories, production facilities and industrial operations.",
    applications: [
      "Industrial electrical equipment",
      "Electrical components",
      "Transformer-related requirements",
    ],
    icon: Factory,
    image: sitePath("/images/company/t1.jpeg"),
    imageAlt: "Electrical transformer equipment",
  },
  {
    number: "02",
    title: "Commercial Buildings",
    description:
      "Electrical supply requirements for commercial properties, offices and business facilities.",
    applications: [
      "Building electrical requirements",
      "Electrical distribution products",
      "Equipment and component enquiries",
    ],
    icon: Building2,
    image: sitePath("/images/company/t2.jpeg"),
    imageAlt: "Electrical equipment",
  },
  {
    number: "03",
    title: "Infrastructure & Construction",
    description:
      "Product enquiries for contractors and teams working on construction and infrastructure projects.",
    applications: [
      "Project-based product enquiries",
      "Electrical equipment sourcing",
      "Supply coordination",
    ],
    icon: HardHat,
    image: sitePath("/images/company/t3.jpeg"),
    imageAlt: "Electrical equipment for projects",
  },
  {
    number: "04",
    title: "Power & Electrical Systems",
    description:
      "Transformer-related and other electrical product requirements for power and distribution applications.",
    applications: [
      "Transformer-related products",
      "Electrical system components",
      "Power distribution requirements",
    ],
    icon: Zap,
    image: sitePath("/images/company/t5.jpeg"),
    imageAlt: "Transformer-related equipment",
  },
  {
    number: "05",
    title: "Electrical Contractors",
    description:
      "Product enquiries and supply discussions for contractors handling different types of projects.",
    applications: [
      "Electrical product sourcing",
      "Component requirements",
      "Project requirement discussions",
    ],
    icon: PlugZap,
    image: sitePath("/images/company/t6.jpeg"),
    imageAlt: "Electrical products and equipment",
  },
  {
    number: "06",
    title: "Utilities & Distribution",
    description:
      "Discuss electrical equipment and transformer-related product requirements for distribution applications.",
    applications: [
      "Distribution-related equipment",
      "Transformer product enquiries",
      "Electrical supply coordination",
    ],
    icon: Network,
    image: sitePath("/images/company/t10.jpeg"),
    imageAlt: "Electrical distribution equipment",
  },
];

const supportPoints = [
  {
    number: "01",
    title: "Share Your Requirement",
    description:
      "Tell us about your facility, project, application or electrical product requirement.",
  },
  {
    number: "02",
    title: "Discuss Product Details",
    description:
      "Share product names, quantities, technical details or reference photographs.",
  },
  {
    number: "03",
    title: "Coordinate the Enquiry",
    description:
      "Availability, specifications and supply details can be discussed for your requirement.",
  },
];

export default function IndustriesPage() {
  return (
    <div className="industries-page">

      {/* HERO */}
      <section className="industries-hero">
        <div className="container industries-hero-layout">
          <div className="industries-hero-content">
            <Reveal>
              <span className="industries-eyebrow">
                INDUSTRIES WE SERVE
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1>
                Electrical Supply
                <span> Across Industry Applications.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p>
                Happy Electrical Corporation supports electrical
                product enquiries for industrial, commercial and
                project-based requirements. Explore the application
                areas we work with.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="industries-hero-actions">
                <Link href="/contact" className="hc-button hc-button-primary">
                  Discuss Your Requirement
                  <ArrowUpRight size={18} />
                </Link>

                <a href="#industry-list" className="industries-text-link">
                  Explore Industries
                  <ArrowRight size={17} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" className="industries-hero-visual">
            <div className="industries-hero-image">
              <Image
                src={sitePath("/images/company/t7.jpeg")}
                alt="Electrical equipment and company work"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>

            <div className="industries-hero-caption">
              <span>HAPPY ELECTRICAL CORPORATION</span>
              <strong>Electrical Products & Supply</strong>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="industries-intro">
        <div className="container industries-intro-layout">
          <Reveal>
            <span className="industries-eyebrow">
              APPLICATION-FOCUSED SUPPORT
            </span>
            <h2>
              Every Industry Has
              <span> Different Requirements.</span>
            </h2>
          </Reveal>

          <Reveal direction="right">
            <p>
              Electrical requirements vary according to the type of
              facility, equipment and project. We help customers
              discuss relevant product categories and supply
              requirements based on their applications.
            </p>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRY CARDS */}
      <section className="industries-list" id="industry-list">
        <div className="container">
          <Reveal className="industries-section-heading">
            <div>
              <span className="industries-eyebrow">
                01 / APPLICATION AREAS
              </span>
              <h2>Industries & Sectors</h2>
            </div>
            <p>
              Explore the different sectors with electrical
              equipment and product requirements.
            </p>
          </Reveal>

          <div className="industries-grid">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <Reveal
                  key={industry.number}
                  className="industries-grid-item"
                  delay={(index % 3) * 0.08}
                >
                  <article className="industries-card">
                    <div className="industries-card-image">
                      <Image
                        src={industry.image}
                        alt={industry.imageAlt}
                        fill
                        sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 33vw"
                      />
                      <span className="industries-card-number">
                        {industry.number}
                      </span>
                    </div>

                    <div className="industries-card-content">
                      <div className="industries-card-heading">
                        <div className="industries-card-icon">
                          <Icon size={21} />
                        </div>
                        <h3>{industry.title}</h3>
                      </div>

                      <p>{industry.description}</p>

                      <div className="industries-applications">
                        <span>APPLICATIONS & REQUIREMENTS</span>
                        <ul>
                          {industry.applications.map((application) => (
                            <li key={application}>{application}</li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href="/contact"
                        className="industries-card-link"
                      >
                        Discuss Requirement
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="industries-support">
        <div className="container industries-support-layout">
          <Reveal className="industries-support-visual">
            <div className="industries-support-image">
              <Image
                src={sitePath("/images/company/t8.jpeg")}
                alt="Electrical equipment from company image collection"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <span className="industries-support-image-label">
              PRODUCT ENQUIRIES & SUPPLY DISCUSSIONS
            </span>
          </Reveal>

          <Reveal direction="right">
            <div className="industries-support-content">
              <span className="industries-eyebrow">
                02 / HOW WE SUPPORT
              </span>

              <h2>
                From Your Requirement
                <span> To A Supply Discussion.</span>
              </h2>

              <p>
                A clear understanding of your electrical product
                requirement helps make the enquiry and supply
                discussion more focused.
              </p>

              <div className="industries-support-points">
                {supportPoints.map((point) => (
                  <div className="industries-support-point" key={point.number}>
                    <span>{point.number}</span>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/contact" className="hc-button hc-button-primary">
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="industries-cta">
        <div className="container industries-cta-layout">
          <Reveal>
            <span className="industries-eyebrow">
              HAVE AN ELECTRICAL REQUIREMENT?
            </span>
            <h2>
              Let's Discuss Your
              <span> Next Requirement.</span>
            </h2>
            <p>
              Contact Happy Electrical Corporation in Guntur
              to discuss electrical product enquiries for your
              business, facility or project.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="industries-cta-actions">
              <Link href="/contact" className="hc-button hc-button-primary">
                Send An Enquiry
                <ArrowUpRight size={18} />
              </Link>
              <a href="tel:+919494664896" className="industries-phone-link">
                +91 94946 64896
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
