
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cable,
  CheckCircle2,
  Factory,
  Package,
  PlugZap,
  ShieldCheck,
  Zap,
  Building2,
  ClipboardList,
  Truck,
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";
import { sitePath } from "@/lib/site";

const productCategories = [
  {
    number: "01",
    title: "Transformer-Related Products",
    description:
      "Enquire about transformers and related electrical equipment. Share your application and available technical requirements so we can discuss suitable supply options.",
    icon: Zap,
    image: sitePath("/images/company/t1.jpeg"),
    imageAlt: "Transformer-related electrical equipment",
    tag: "Transformer Supply",
  },
  {
    number: "02",
    title: "Electrical Cables & Components",
    description:
      "Discuss cable and electrical component requirements for commercial, industrial and other electrical applications.",
    icon: Cable,
    image: sitePath("/images/company/t2.jpeg"),
    imageAlt: "Electrical equipment and components",
    tag: "Cables & Components",
  },
  {
    number: "03",
    title: "Electrical Distribution Equipment",
    description:
      "Enquire about electrical distribution equipment based on your installation, application and project requirements.",
    icon: PlugZap,
    image: sitePath("/images/company/t3.jpeg"),
    imageAlt: "Electrical distribution equipment",
    tag: "Distribution Equipment",
  },
  {
    number: "04",
    title: "Industrial Electrical Equipment",
    description:
      "Discuss electrical equipment requirements for industrial facilities, production environments and commercial operations.",
    icon: Factory,
    image: sitePath("/images/company/t5.jpeg"),
    imageAlt: "Industrial electrical work",
    tag: "Industrial Supply",
  },
  {
    number: "05",
    title: "Electrical Accessories & Supplies",
    description:
      "Contact us for enquiries about electrical accessories, supporting components and other related supply requirements.",
    icon: Package,
    image: sitePath("/images/company/t6.jpeg"),
    imageAlt: "Electrical supply and equipment",
    tag: "Electrical Accessories",
  },
  {
    number: "06",
    title: "Switchgear & Protection Requirements",
    description:
      "Discuss switchgear and electrical protection product requirements. Product specifications and availability are confirmed individually.",
    icon: ShieldCheck,
    image: sitePath("/images/company/t7.jpeg"),
    imageAlt: "Electrical equipment and supply work",
    tag: "Protection Equipment",
  },
];

const enquirySteps = [
  {
    number: "01",
    title: "Share Your Requirement",
    description:
      "Tell us the product name, application, quantity, destination or any available technical details.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Discuss Product Details",
    description:
      "Our team can discuss your requirement, review the information provided and confirm relevant product details and availability.",
    icon: Building2,
  },
  {
    number: "03",
    title: "Coordinate Supply",
    description:
      "Once the requirement is confirmed, we can discuss the next steps for supply and delivery coordination.",
    icon: Truck,
  },
];

const enquiryChecklist = [
  "Product name or category",
  "Required quantity",
  "Technical specifications, if available",
  "Application or project details",
  "Delivery location",
  "Reference photograph or document, if available",
];

export default function ProductsPage() {
  return (
    <div className="products-page">

      {/* HERO */}
      <section className="products-hero">
        <div className="container products-hero-layout">
          <div className="products-hero-content">
            <Reveal>
              <span className="products-eyebrow">
                OUR PRODUCTS & SUPPLY
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1>
                Electrical Products
                <span> for Your Requirements.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p>
                Explore electrical product categories for commercial,
                industrial and project requirements. Happy Electrical
                Corporation supports product enquiries, transformer-related
                requirements and electrical equipment supply coordination.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="products-hero-actions">
                <Link
                  href="/contact"
                  className="hc-button hc-button-primary"
                >
                  Enquire About Products
                  <ArrowUpRight size={18} />
                </Link>

                <a
                  href="#product-categories"
                  className="products-scroll-link"
                >
                  Browse Categories
                  <ArrowRight size={17} />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" className="products-hero-visual">
            <div className="products-hero-image">
              <Image
                src={sitePath("/images/company/t10.jpeg")}
                alt="Electrical transformer equipment"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>

            <div className="products-hero-image-caption">
              <span>HAPPY ELECTRICAL CORPORATION</span>
              <strong>Electrical Products & Supply</strong>
            </div>

            <span className="products-hero-image-index">
              PRODUCT ENQUIRIES / 01
            </span>
          </Reveal>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="products-intro">
        <div className="container products-intro-layout">
          <Reveal>
            <span className="products-eyebrow">
              PRODUCT CATEGORIES
            </span>

            <h2>
              Find the Right Category
              <span> for Your Enquiry.</span>
            </h2>
          </Reveal>

          <Reveal direction="right">
            <p>
              Every electrical requirement is different. Product
              specifications, availability and supply details are
              discussed individually based on your application
              and requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section
        className="products-categories section-padding"
        id="product-categories"
      >
        <div className="container">
          <Reveal className="products-section-heading">
            <div>
              <span className="products-eyebrow">
                01 — SUPPLY CATEGORIES
              </span>

              <h2>
                Explore Our
                <span> Product Categories.</span>
              </h2>
            </div>

            <p>
              Browse our enquiry categories and contact our team
              to discuss the products and equipment you require.
            </p>
          </Reveal>

          <div className="products-category-grid">
            {productCategories.map((product, index) => {
              const Icon = product.icon;

              return (
                <Reveal
                  key={product.number}
                  delay={index * 0.07}
                >
                  <article className="products-category-card">
                    <div className="products-card-image">
                      <Image
                        src={product.image}
                        alt={product.imageAlt}
                        fill
                        sizes="(max-width: 700px) 100vw, 50vw"
                      />

                      <span className="products-card-number">
                        {product.number}
                      </span>
                    </div>

                    <div className="products-card-content">
                      <div className="products-card-meta">
                        <Icon size={19} />
                        <span>{product.tag}</span>
                      </div>

                      <h3>{product.title}</h3>

                      <p>{product.description}</p>

                      <Link
                        href="/contact"
                        className="products-card-link"
                        aria-label={`Enquire about ${product.title}`}
                      >
                        Enquire About This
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

      {/* REQUIREMENT SUPPORT */}
      <section className="products-support section-padding">
        <div className="container products-support-layout">
          <Reveal className="products-support-image-wrap">
            <div className="products-support-image">
              <Image
                src={sitePath("/images/company/t6.jpeg")}
                alt="Electrical equipment from company work collection"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>

            <div className="products-support-image-note">
              <ShieldCheck size={20} />
              <span>Requirement-focused product discussions</span>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="products-support-content">
              <span className="products-eyebrow">
                02 — REQUIREMENT SUPPORT
              </span>

              <h2>
                Not Sure Which Product
                <span> You Need?</span>
              </h2>

              <p>
                You don't need to know every product detail before
                contacting us. Share the application, product name,
                available specifications or a reference photograph.
                Our team can discuss the requirement with you.
              </p>

              <ul className="products-support-list">
                <li>
                  <CheckCircle2 size={18} />
                  Discuss your electrical requirement
                </li>

                <li>
                  <CheckCircle2 size={18} />
                  Share available product details
                </li>

                <li>
                  <CheckCircle2 size={18} />
                  Discuss product availability
                </li>

                <li>
                  <CheckCircle2 size={18} />
                  Coordinate supply and delivery requirements
                </li>
              </ul>

              <Link
                href="/contact"
                className="hc-button hc-button-primary"
              >
                Discuss Your Requirement
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ENQUIRY INFORMATION */}
      <section className="products-enquiry-info section-padding">
        <div className="container">
          <Reveal>
            <span className="products-eyebrow">
              03 — BEFORE YOU CONTACT US
            </span>

            <h2>
              Help Us Understand
              <span> Your Requirement.</span>
            </h2>

            <p>
              Providing a few details helps us understand what you
              are looking for and discuss the next steps more clearly.
            </p>
          </Reveal>

          <div className="products-enquiry-info-grid">
            {enquiryChecklist.map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <div className="products-enquiry-info-item">
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="products-enquiry-note">
              If you do not have all these details, you can still
              contact us and explain your requirement.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ENQUIRY PROCESS */}
      <section className="products-process section-padding">
        <div className="container">
          <Reveal className="products-section-heading">
            <div>
              <span className="products-eyebrow">
                04 — HOW TO ENQUIRE
              </span>

              <h2>
                From Product Enquiry
                <span> to Supply.</span>
              </h2>
            </div>

            <p>
              A straightforward process to begin a product
              enquiry with Happy Electrical Corporation.
            </p>
          </Reveal>

          <div className="products-process-grid">
            {enquirySteps.map((step) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number}>
                  <article className="products-process-card">
                    <div className="products-process-top">
                      <span className="products-process-number">
                        {step.number}
                      </span>

                      <Icon size={24} />
                    </div>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="products-cta">
        <div className="container products-cta-layout">
          <Reveal>
            <span className="products-eyebrow">
              HAVE A PRODUCT ENQUIRY?
            </span>

            <h2>
              Tell Us What
              <span> You Are Looking For.</span>
            </h2>

            <p>
              Contact Happy Electrical Corporation, Guntur,
              to discuss your electrical product and supply requirements.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="products-cta-actions">
              <Link
                href="/contact"
                className="hc-button hc-button-primary"
              >
                Contact Our Team
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="tel:+919494664896"
                className="products-phone-link"
              >
                +91 94946 64896
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
