
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { sitePath } from "@/lib/site";

const projectImages = [
  {
    image: sitePath("/images/company/t1.jpeg"),
    title: "Transformer Equipment",
    description: "Electrical transformer equipment from our company image collection.",
  },
  {
    image: sitePath("/images/company/t2.jpeg"),
    title: "Electrical Equipment",
    description: "Electrical equipment and product-related work.",
  },
  {
    image: sitePath("/images/company/t3.jpeg"),
    title: "Transformer Applications",
    description: "Transformer-related equipment and applications.",
  },
  {
    image: sitePath("/images/company/t5.jpeg"),
    title: "Equipment Supply",
    description: "Electrical equipment associated with supply requirements.",
  },
  {
    image: sitePath("/images/company/t6.jpeg"),
    title: "Electrical Products",
    description: "Electrical products and equipment.",
  },
  {
    image: sitePath("/images/company/t7.jpeg"),
    title: "Company Work",
    description: "A view from the Happy Electrical Corporation image collection.",
  },
  {
    image: sitePath("/images/company/t8.jpeg"),
    title: "Transformer Work",
    description: "Transformer-related company work.",
  },
  {
    image: sitePath("/images/company/t10.jpeg"),
    title: "Electrical Infrastructure",
    description: "Electrical equipment and infrastructure applications.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="projects-page">

      {/* HERO */}
      <section className="projects-hero">
        <div className="container projects-hero-layout">
          <Reveal>
            <span className="projects-eyebrow">OUR WORK</span>

            <h1>
              Electrical Equipment.
              <span> Real Company Work.</span>
            </h1>

            <p>
              Explore photographs from Happy Electrical Corporation
              showcasing transformer-related equipment, electrical
              products and company work.
            </p>

            <div className="projects-hero-actions">
              <Link href="/contact" className="hc-button hc-button-primary">
                Discuss Your Requirement
                <ArrowUpRight size={18} />
              </Link>

              <a href="#project-gallery" className="projects-text-link">
                Explore Gallery <ArrowRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right" className="projects-hero-visual">
            <div className="projects-hero-image">
              <Image
                src={sitePath("/images/company/t10.jpeg")}
                alt="Electrical equipment from company photographs"
                fill
                priority
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>
            <span className="projects-image-caption">
              HAPPY ELECTRICAL CORPORATION / GUNTUR
            </span>
          </Reveal>
        </div>
      </section>

      {/* INTRO */}
      <section className="projects-intro">
        <div className="container projects-intro-layout">
          <Reveal>
            <span className="projects-eyebrow">COMPANY PHOTOGRAPHS</span>
            <h2>
              A Closer Look at
              <span> Our Electrical Work.</span>
            </h2>
          </Reveal>

          <Reveal direction="right">
            <p>
              Our gallery brings together selected photographs of
              electrical equipment and transformer-related work.
              Contact our team to discuss your own product and
              project requirements.
            </p>
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="projects-gallery" id="project-gallery">
        <div className="container">
          <Reveal className="projects-section-heading">
            <div>
              <span className="projects-eyebrow">01 / PHOTO GALLERY</span>
              <h2>Our Work Gallery</h2>
            </div>
            <p>
              Selected images from our company collection.
            </p>
          </Reveal>

          <div className="projects-grid">
            {projectImages.map((item, index) => (
              <Reveal
                key={item.image}
                className={`projects-grid-item projects-grid-item-${index + 1}`}
                delay={(index % 3) * 0.08}
              >
                <article className="projects-card">
                  <div className="projects-card-image">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    />
                    <span className="projects-card-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="projects-card-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INFORMATION */}
      <section className="projects-info">
        <div className="container projects-info-layout">
          <Reveal>
            <span className="projects-eyebrow">02 / WHAT WE DO</span>
            <h2>
              Electrical Product
              <span> Supply & Requirements.</span>
            </h2>
            <p>
              Happy Electrical Corporation works with customers
              discussing electrical product requirements,
              transformer-related enquiries and supply coordination.
            </p>
          </Reveal>

          <Reveal direction="right">
            <div className="projects-info-list">
              <div>
                <span>01</span>
                <p>Electrical product enquiries and sourcing discussions</p>
              </div>
              <div>
                <span>02</span>
                <p>Transformer-related product requirements</p>
              </div>
              <div>
                <span>03</span>
                <p>Equipment supply and coordination discussions</p>
              </div>
              <div>
                <span>04</span>
                <p>Delivery and installation-related work enquiries</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="projects-cta">
        <div className="container projects-cta-layout">
          <Reveal>
            <span className="projects-eyebrow">START A CONVERSATION</span>
            <h2>
              Have an Electrical
              <span> Product Requirement?</span>
            </h2>
            <p>
              Get in touch with Happy Electrical Corporation
              to discuss your business or project requirements.
            </p>
          </Reveal>

          <Reveal direction="right">
            <Link href="/contact" className="hc-button hc-button-primary">
              Contact Our Team
              <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
