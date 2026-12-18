
import Link from "next/link";
import { sitePath } from "@/lib/site";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Cable,
  Settings,
  Factory,
  Building2,
  Network,
  ShieldCheck,
  Truck,
  Headset,
  Phone,
  Mail,
  Boxes,
  PlugZap,
} from "lucide-react";

import TransformerCanvas from "@/components/3d/TransformerCanvas";
import Reveal from "@/components/animations/Reveal";

const products = [
  {
    number: "01",
    title: "Power Transformers",
    description:
      "Transformer-related product enquiries and supply requirements for electrical distribution, commercial facilities and industrial applications. Share your specifications and application details to discuss suitable options.",
    icon: Zap,
  },
  {
    number: "02",
    title: "Electrical Equipment",
    description:
      "Electrical equipment requirements for business facilities, industrial operations and infrastructure applications. We discuss the intended use and product requirements before coordinating supply.",
    icon: Settings,
  },
  {
    number: "03",
    title: "Cables & Accessories",
    description:
      "Electrical cables and related accessories for installation, equipment connections and project requirements. Product selection can be discussed according to the application and specifications you provide.",
    icon: Cable,
  },
  {
    number: "04",
    title: "Industrial Electrical",
    description:
      "Electrical products and supporting materials for factories, commercial establishments and industrial facilities. Contact us with your requirement to discuss relevant product categories.",
    icon: PlugZap,
  },
];

const industries = [
  {
    number: "01",
    title: "Industrial Facilities",
    description:
      "Factories, production facilities and industrial plants require electrical products that match their equipment and operational needs. We discuss the requirements and product details before coordinating supply.",
    icon: Factory,
  },
  {
    number: "02",
    title: "Commercial Buildings",
    description:
      "Offices, commercial complexes and business establishments have different electrical equipment and material requirements. We help customers discuss the relevant product categories for their applications.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Power & Infrastructure",
    description:
      "Electrical distribution and infrastructure-related requirements can involve transformers, equipment and supporting electrical products. Share the application and specifications to discuss your requirement.",
    icon: Network,
  },
  {
    number: "04",
    title: "Construction Projects",
    description:
      "Construction and development activities involve electrical products at different stages of a project. We discuss the required materials, product details and supply requirements with customers.",
    icon: Boxes,
  },
];

const companyImages = [
  { src: sitePath("/images/company/t1.jpeg"), title: "Electrical equipment" },
{ src: sitePath("/images/company/t2.jpeg"), title: "Transformer-related work" },
{ src: sitePath("/images/company/t3.jpeg"), title: "Equipment handling" },
{ src: sitePath("/images/company/t5.jpeg"), title: "Company work" },
];

const strengths = [
  {
    icon: Headset,
    title: "Understanding your requirement",
    description:
      "We begin by discussing the intended application, the type of electrical product required and the details provided by the customer.",
  },
  {
    icon: Boxes,
    title: "Product requirement discussion",
    description:
      "We review the product category and available specifications shared with us to help identify the relevant supply requirement.",
  },
  {
    icon: ShieldCheck,
    title: "Clear communication",
    description:
      "We aim to keep product discussions, enquiries and supply-related communication straightforward so customers understand the next steps.",
  },
  {
    icon: Truck,
    title: "Supply and delivery coordination",
    description:
      "We coordinate the supply process according to the discussed requirement, product availability and delivery arrangements.",
  },
];

const supplyApproach = [
  {
    number: "01",
    title: "Understand the application",
    description:
      "Tell us where the product will be used, what equipment you require and whether the enquiry is for an industrial, commercial or infrastructure application.",
  },
  {
    number: "02",
    title: "Discuss product details",
    description:
      "Share the product name, technical specifications, quantity or other relevant information so the requirement can be understood clearly.",
  },
  {
    number: "03",
    title: "Review supply requirements",
    description:
      "Discuss the relevant product category, availability and supply-related details based on the information provided.",
  },
  {
    number: "04",
    title: "Coordinate next steps",
    description:
      "Once the requirement is discussed, communicate the agreed supply and delivery arrangements with the customer.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hc-hero" id="home">
        <div className="hc-hero-grid" />
        <div className="hc-hero-glow" />

        <div className="hc-container hc-hero-layout">
          <Reveal direction="left" className="hc-hero-content">
            <div className="hc-eyebrow">
              <span />
              HAPPY ELECTRICAL CORPORATION
            </div>

            <h1>
              Electrical supply
              <br />
              for a <span>powerful</span>
              <br />
              tomorrow.
            </h1>

            <p className="hc-hero-description">
              Your requirements. The right electrical products.
              We support industrial, commercial and infrastructure
              requirements through product discussions and coordinated
              electrical equipment supply.
            </p>

            <div className="hc-hero-actions">
              <Link href="/contact" className="hc-button hc-button-primary">
                Discuss your requirement <ArrowUpRight size={18} />
              </Link>

              <Link href="/products" className="hc-button hc-button-outline">
                Explore products <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hc-hero-note">
              <span className="hc-note-line" />
              Electrical products · Equipment · Supply coordination
            </div>
          </Reveal>

          <Reveal direction="right" className="hc-hero-visual">
            <div className="hc-visual-label hc-visual-label-top">
              <span className="hc-live-dot" />
              ELECTRICAL EQUIPMENT
            </div>

            <div className="hc-transformer-frame">
              <div className="hc-transformer-orbit hc-orbit-one" />
              <div className="hc-transformer-orbit hc-orbit-two" />
              <div className="hc-transformer-glow" />

              <div className="hc-transformer-model">
                <TransformerCanvas />
              </div>

              <div className="hc-model-caption">
                <span>01 / POWER TRANSFORMER</span>
                <span>3D PRODUCT VIEW</span>
              </div>
            </div>

            <div className="hc-visual-label hc-visual-label-bottom">
              GUNTUR · ANDHRA PRADESH
            </div>
          </Reveal>
        </div>

        <div className="hc-hero-bottom">
          <div className="hc-container hc-hero-bottom-inner">
            <span>ELECTRICAL PRODUCT SUPPLY</span>
            <span>INDUSTRIAL</span>
            <span>COMMERCIAL</span>
            <span>INFRASTRUCTURE</span>
          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="hc-section hc-intro">
        <div className="hc-container">
          <Reveal>
            <div className="hc-section-kicker">
              01 — ABOUT THE COMPANY
            </div>
          </Reveal>

          <div className="hc-intro-grid">
            <Reveal direction="left">
              <h2>
                Supporting the
                <br />
                electrical needs
                <br />
                <span>behind every operation.</span>
              </h2>
            </Reveal>

            <Reveal direction="right" className="hc-intro-copy">
              <p>
                Happy Electrical Corporation is an electrical products
                dealer and supplier based in Guntur, Andhra Pradesh.
                We work with customers looking for electrical products,
                equipment and transformer-related supply requirements.
              </p>

              <p>
                Our areas of interest include industrial, commercial
                and infrastructure applications. We focus on understanding
                each enquiry, discussing relevant product requirements
                and coordinating supply according to the details shared
                by the customer.
              </p>

              <p>
                Whether you are enquiring about electrical equipment
                for a business facility or transformer-related products
                for an electrical application, our team is available
                to discuss your requirement.
              </p>

              <Link href="/about" className="hc-text-link">
                Discover our company <ArrowUpRight size={18} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="hc-section hc-products">
        <div className="hc-container">
          <Reveal>
            <div className="hc-section-heading">
              <div>
                <div className="hc-section-kicker">
                  02 — WHAT WE SUPPLY
                </div>

                <h2>
                  Electrical products
                  <br />
                  for real-world requirements.
                </h2>
              </div>

              <p>
                Explore the electrical product categories relevant
                to our business. Contact us with your required product,
                specifications and quantity to discuss your enquiry.
              </p>
            </div>
          </Reveal>

          <div className="hc-product-grid">
            {products.map((product, index) => {
              const Icon = product.icon;

              return (
                <Reveal
                  key={product.number}
                  delay={index * 0.12}
                >
                  <Link
                    href="/products"
                    className="hc-product-card"
                  >
                    <div className="hc-card-top">
                      <span>{product.number}</span>
                      <Icon size={27} strokeWidth={1.5} />
                    </div>

                    <div className="hc-product-card-content">
                      <h3>{product.title}</h3>
                      <p>{product.description}</p>
                    </div>

                    <div className="hc-card-link">
                      Explore category <ArrowUpRight size={17} />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="hc-products-bottom">
              <p>
                Looking for a particular electrical product that is
                not listed here?
              </p>
              <Link href="/contact" className="hc-text-link">
                Send your product enquiry <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="hc-section hc-industries">
        <div className="hc-container">
          <Reveal>
            <div className="hc-section-kicker">
              03 — APPLICATION AREAS
            </div>

            <div className="hc-industry-heading">
              <h2>
                Supporting different
                <br />
                <span>electrical environments.</span>
              </h2>

              <p>
                Different applications have different electrical
                requirements. Understanding the environment, intended
                use and product specifications helps us discuss
                the relevant supply requirement.
              </p>
            </div>
          </Reveal>

          <div className="hc-industry-list">
            {industries.map((industry, index) => {
              const Icon = industry.icon;

              return (
                <Reveal key={industry.number} delay={index * 0.1}>
                  <div className="hc-industry-row">
                    <span className="hc-industry-number">
                      {industry.number}
                    </span>

                    <Icon size={25} strokeWidth={1.5} />

                    <h3>{industry.title}</h3>

                    <p>{industry.description}</p>

                    <ArrowUpRight size={20} />
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="hc-industry-footer">
              <p>
                Have a requirement for a different application?
                Tell us about your project.
              </p>
              <Link href="/contact" className="hc-text-link">
                Discuss your application <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* COMPANY WORK GALLERY */}
      <section className="hc-section hc-work">
        <div className="hc-container">
          <Reveal>
            <div className="hc-section-heading">
              <div>
                <div className="hc-section-kicker">
                  04 — OUR WORK
                </div>

                <h2>
                  A closer look at
                  <br />
                  our company activities.
                </h2>
              </div>

              <Link href="/projects" className="hc-text-link">
                Explore our work <ArrowUpRight size={18} />
              </Link>
            </div>

            <p className="hc-work-description">
              Take a look at selected photographs of electrical
              equipment and company-related activities. These images
              provide a visual introduction to the kind of work
              and equipment associated with our business.
            </p>
          </Reveal>

          <div className="hc-work-grid">
            {companyImages.map((item, index) => (
              <Reveal
                key={item.src}
                delay={index * 0.12}
                className={`hc-work-image hc-work-image-${index + 1}`}
              >
                <Link
                  href="/projects"
                  className="hc-work-image-link"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  <div className="hc-work-image-overlay">
                    <span>{item.title}</span>
                    <ArrowUpRight size={20} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="hc-section hc-strengths">
        <div className="hc-container">
          <div className="hc-strengths-grid">
            <Reveal direction="left" className="hc-strengths-intro">
              <div className="hc-section-kicker">
                05 — HOW WE SUPPORT YOU
              </div>

              <h2>
                Straightforward
                <br />
                support.
                <br />
                <span>Practical supply.</span>
              </h2>

              <p>
                A useful supply experience begins with a clear
                understanding of the customer's requirement.
                We focus on product discussions, relevant details
                and communication throughout the enquiry process.
              </p>

              <Link href="/about" className="hc-button hc-button-primary">
                About our approach <ArrowRight size={18} />
              </Link>
            </Reveal>

            <div className="hc-strength-list">
              {strengths.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.12}
                  >
                    <div className="hc-strength-item">
                      <div className="hc-strength-icon">
                        <Icon size={23} />
                      </div>

                      <div>
                        <span>0{index + 1}</span>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OUR SUPPLY APPROACH */}
      <section className="hc-section hc-process">
        <div className="hc-container">
          <Reveal>
            <div className="hc-section-kicker">
              06 — OUR SUPPLY APPROACH
            </div>

            <div className="hc-process-heading">
              <h2>
                From your enquiry
                <br />
                to supply coordination.
              </h2>

              <p>
                Every requirement begins with a conversation.
                Here is a simple overview of how customers can
                discuss their electrical product and equipment
                requirements with Happy Electrical Corporation.
              </p>
            </div>
          </Reveal>

          <div className="hc-process-grid">
            {supplyApproach.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * 0.12}
              >
                <div className="hc-process-card">
                  <span>{item.number}</span>

                  <div className="hc-process-line" />

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="hc-contact-cta">
        <div className="hc-container hc-contact-cta-inner">
          <Reveal direction="left">
            <div>
              <div className="hc-section-kicker">
                07 — LET'S CONNECT
              </div>

              <h2>
                Have an electrical
                <br />
                requirement?
                <span> Let's discuss it.</span>
              </h2>

              <p>
                Tell us about the electrical products, transformer-related
                equipment or supply requirements you are looking for.
                Contact Happy Electrical Corporation to start a discussion
                with our team.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="hc-contact-actions">
              <Link href="/contact" className="hc-button hc-button-light">
                Send an enquiry <ArrowUpRight size={18} />
              </Link>

              <a href="tel:+919494664896" className="hc-contact-phone">
                <Phone size={18} />
                +91 94946 64896
              </a>

              <a
                href="mailto:happyelectricalcorporation@gmail.com"
                className="hc-contact-email"
              >
                <Mail size={17} />
                Email our team
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
