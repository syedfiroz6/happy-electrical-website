
import Image from "next/image";
import { sitePath } from "@/lib/site";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cable,
  PackageCheck,
  PlugZap,
  Truck,
  Factory,
  Building2,
  Network,
  Headset,
  CheckCircle2,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";

const capabilities = [
  {
    number: "01",
    icon: PlugZap,
    title: "Electrical Product Supply",
    description:
      "Electrical products and equipment for commercial, industrial and infrastructure-related requirements. Share your product category, application and specifications with our team.",
  },
  {
    number: "02",
    icon: Cable,
    title: "Transformer-Related Equipment",
    description:
      "Enquiries for power transformers and associated electrical equipment. We discuss the required application, product details and specifications.",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "Product Sourcing",
    description:
      "We discuss product categories, quantities and technical requirements to understand suitable sourcing and supply options for each enquiry.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Supply Coordination",
    description:
      "We coordinate product supply and delivery arrangements according to the requirements discussed and availability agreed with the customer.",
  },
];

const applications = [
  {
    number: "01",
    icon: Factory,
    title: "Industrial Facilities",
    description:
      "Electrical equipment and material requirements for factories, production facilities and industrial operations.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Commercial Buildings",
    description:
      "Electrical products and equipment for offices, commercial buildings and business establishments.",
  },
  {
    number: "03",
    icon: Network,
    title: "Infrastructure Applications",
    description:
      "Electrical distribution, transformer-related and supporting equipment requirements for infrastructure applications.",
  },
];

const gallery = [
  {
    src: sitePath("/images/company/t1.jpeg"),
    alt: "Electrical transformer equipment",
    className: "about-gallery-large",
    number: "01",
  },
  {
    src: sitePath("/images/company/t2.jpeg"),
    alt: "Transformer-related electrical equipment",
    className: "",
    number: "02",
  },
  {
    src: sitePath("/images/company/t3.jpeg"),
    alt: "Electrical equipment",
    className: "",
    number: "03",
  },
  {
    src: sitePath("/images/company/t5.jpeg"),
    alt: "Electrical equipment at a work site",
    className: "",
    number: "04",
  },
  {
    src: sitePath("/images/company/t6.jpeg"),
    alt: "Transformer equipment and related work",
    className: "",
    number: "05",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "We first understand the product category, application, quantity and requirements shared by the customer.",
  },
  {
    number: "02",
    title: "Discuss",
    description:
      "We discuss relevant product details, specifications and other information needed to understand the enquiry.",
  },
  {
    number: "03",
    title: "Review",
    description:
      "We review applicable sourcing and supply options based on the requirement and product availability.",
  },
  {
    number: "04",
    title: "Coordinate",
    description:
      "We communicate the agreed arrangements and coordinate the next steps with the customer.",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">

      {/* 01 — HERO */}
      <section className="about-hero">
        <div className="container about-hero-layout">
          <div className="about-hero-copy">
            <Reveal>
              <span className="about-eyebrow">
                ABOUT HAPPY ELECTRICAL CORPORATION
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1>
                Electrical Supply
                <span> Built Around Your Requirements.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p>
                Happy Electrical Corporation is an electrical products
                dealer and supplier based in Guntur, Andhra Pradesh.
                We support customers with electrical product enquiries,
                transformer-related requirements and supply coordination
                for industrial, commercial and infrastructure applications.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="about-hero-buttons">
                <Link
                  href="/contact"
                  className="hc-button hc-button-primary"
                >
                  Discuss Your Requirement
                  <ArrowUpRight size={18} />
                </Link>

                <Link href="/products" className="about-text-link">
                  Explore Products
                  <ArrowRight size={17} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="about-hero-location">
                <span />
                Guntur, Andhra Pradesh, India
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" className="about-hero-visual">
            <div className="about-hero-photo">
              <Image
                src={sitePath("/images/company/t10.jpeg")}
                alt="Transformer-related electrical equipment"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 52vw"
              />
            </div>

            <div className="about-photo-label">
              <span>HAPPY ELECTRICAL CORPORATION</span>
              <strong>Electrical Products & Supply</strong>
            </div>

            <div className="about-hero-index">
              01 / COMPANY PROFILE
            </div>
          </Reveal>
        </div>
      </section>

      {/* 02 — COMPANY PROFILE */}
      <section className="about-profile section-padding">
        <div className="container about-profile-layout">
          <Reveal className="about-section-label">
            <span className="about-eyebrow">02 — OUR COMPANY</span>
            <span className="about-label-line" />
            <span className="about-label-caption">
              WHO WE ARE
            </span>
          </Reveal>

          <Reveal className="about-profile-content">
            <h2>
              Your Electrical Supply
              <span> Enquiry Starts With a Conversation.</span>
            </h2>

            <div className="about-profile-columns">
              <p>
                Happy Electrical Corporation operates as an electrical
                products dealer and supplier from Guntur, Andhra Pradesh.
                We deal with electrical product enquiries and equipment
                requirements across different applications.
              </p>

              <p>
                Our focus includes electrical products, transformer-related
                requirements and supply coordination. We understand that
                every enquiry can involve different product specifications,
                quantities and application needs.
              </p>

              <p>
                That is why we encourage customers to share clear
                requirement details. This helps us understand the enquiry
                and discuss relevant product and supply options.
              </p>

              <p>
                We welcome enquiries from industrial customers, commercial
                establishments, contractors and businesses looking for
                electrical products and related equipment.
              </p>
            </div>

            <Link href="/contact" className="about-inline-link">
              Talk to our team
              <ArrowUpRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 03 — WHAT WE SUPPLY */}
      <section className="about-capabilities section-padding">
        <div className="container">
          <Reveal className="about-heading-row">
            <div>
              <span className="about-eyebrow">03 — WHAT WE SUPPLY</span>
              <h2>
                Our Areas of
                <span> Supply.</span>
              </h2>
            </div>

            <p>
              We work with customers to understand electrical product
              requirements and discuss relevant equipment and supply
              arrangements.
            </p>
          </Reveal>

          <div className="about-capability-list">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number}>
                  <article className="about-capability-row">
                    <span className="about-capability-number">
                      {item.number}
                    </span>

                    <div className="about-capability-icon">
                      <Icon size={27} />
                    </div>

                    <div className="about-capability-copy">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <ArrowUpRight
                      className="about-capability-arrow"
                      size={23}
                    />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 — APPLICATION AREAS */}
      <section className="about-applications section-padding">
        <div className="container">
          <Reveal className="about-heading-row">
            <div>
              <span className="about-eyebrow">
                04 — APPLICATION AREAS
              </span>

              <h2>
                Supporting Different
                <span> Electrical Requirements.</span>
              </h2>
            </div>

            <p>
              Electrical requirements vary from one facility to another.
              We welcome product and equipment enquiries across these
              application areas.
            </p>
          </Reveal>

          <div className="about-application-grid">
            {applications.map((item) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.number}>
                  <article className="about-application-card">
                    <div className="about-application-top">
                      <span>{item.number}</span>
                      <Icon size={29} />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <Link href="/contact">
                      Discuss your requirement
                      <ArrowUpRight size={17} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 — COMPANY GALLERY */}
      <section className="about-gallery-section section-padding">
        <div className="container">
          <Reveal className="about-heading-row about-gallery-heading">
            <div>
              <span className="about-eyebrow">
                05 — COMPANY GALLERY
              </span>

              <h2>
                Equipment &
                <span> Work Photographs.</span>
              </h2>
            </div>

            <p>
              A selection of photographs from the company's electrical
              equipment and work collection.
            </p>
          </Reveal>

          <div className="about-gallery-grid">
            {gallery.map((item, index) => (
              <Reveal
                key={item.src}
                className={`about-gallery-item ${item.className}`}
                delay={index * 0.06}
              >
                <div className="about-gallery-image">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                </div>

                <span className="about-gallery-count">
                  {item.number}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — OUR APPROACH */}
      <section className="about-approach section-padding">
        <div className="container">
          <Reveal className="about-approach-intro">
            <span className="about-eyebrow">
              06 — HOW WE WORK
            </span>

            <h2>
              A Clear Process for
              <span> Every Enquiry.</span>
            </h2>

            <p>
              We keep the enquiry process focused on understanding
              requirements, discussing product details and coordinating
              the next steps.
            </p>
          </Reveal>

          <div className="about-approach-list">
            {approach.map((item) => (
              <Reveal key={item.number}>
                <article className="about-approach-item">
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="about-approach-note">
              <CheckCircle2 size={20} />
              <p>
                When making an enquiry, please include the product
                category, specifications or model, quantity and delivery
                location where available.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07 — CONTACT CTA */}
      <section className="about-contact">
        <div className="container about-contact-layout">
          <Reveal>
            <span className="about-eyebrow">
              LET'S CONNECT
            </span>

            <h2>
              Looking for Electrical
              <span> Products or Equipment?</span>
            </h2>

            <p>
              Contact Happy Electrical Corporation to discuss your
              electrical product or transformer-related supply
              requirements.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="about-contact-actions">
              <Link
                href="/contact"
                className="hc-button hc-button-primary"
              >
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="tel:+919494664896"
                className="about-contact-phone"
              >
                <Headset size={17} />
                +91 94946 64896
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
