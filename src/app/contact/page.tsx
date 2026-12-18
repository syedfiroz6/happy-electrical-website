
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Building2,
  MessageSquare,
} from "lucide-react";
import Reveal from "@/components/animations/Reveal";

const email = "happyelectricalcorporation@gmail.com";

const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

const contacts = [
  {
    icon: Phone,
    label: "PRIMARY PHONE",
    value: "+91 94946 64896",
    href: "https://wa.me/919494664896?text=Hello%20Happy%20Electrical%20Corporation%2C%20I%20would%20like%20to%20make%20an%20enquiry.",
  },
  {
    icon: Phone,
    label: "ALTERNATE PHONE",
    value: "+91 97031 66859",
    href: "https://wa.me/919703166859?text=Hello%20Happy%20Electrical%20Corporation%2C%20I%20would%20like%20to%20make%20an%20enquiry.",
  },
  {
    icon: Mail,
    label: "EMAIL ADDRESS",
    value: email,
    href: gmailUrl,
  },
];

export default function ContactPage() {
  return (
    <div className="hc-contact-v2">

      {/* PAGE INTRO */}
      <section className="hc-contact-intro">
        <div className="hc-contact-container">
          <Reveal>
            <span className="hc-contact-kicker">
              HAPPY ELECTRICAL CORPORATION / CONTACT
            </span>

            <h1>
              Let's Talk About
              <span> Your Requirements.</span>
            </h1>

            <p>
              Looking for electrical products or transformer-related
              supply requirements? Tell us what you need.
              Our team is ready to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MAIN CONTACT AREA */}
      <section className="hc-contact-main">
        <div className="hc-contact-container hc-contact-grid">

          {/* LEFT COLUMN */}
          <Reveal className="hc-contact-left">
            <div className="hc-contact-section-heading">
              <span className="hc-contact-kicker">GET IN TOUCH</span>
              <h2>Contact Information</h2>
              <p>
                Choose the most convenient way to reach
                Happy Electrical Corporation.
              </p>
            </div>

            <div className="hc-contact-methods">
              {contacts.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hc-contact-method"
                    key={item.label}
                  >
                    <span className="hc-contact-icon">
                      <Icon size={21} />
                    </span>

                    <span className="hc-contact-method-text">
                      <small>{item.label}</small>
                      <strong>{item.value}</strong>
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="hc-contact-method-arrow"
                    />
                  </a>
                );
              })}
            </div>

            <div className="hc-contact-address">
              <span className="hc-contact-icon">
                <MapPin size={21} />
              </span>

              <div>
                <small>BUSINESS ADDRESS</small>
                <strong>
                  Srinagar 7/3,
                  <br />
                  Guntur, Andhra Pradesh, India
                </strong>
              </div>
            </div>

            <div className="hc-contact-note">
              <Building2 size={20} />
              <p>
                Contact us to discuss electrical product enquiries,
                supply requirements and related questions.
              </p>
            </div>
          </Reveal>

          {/* RIGHT COLUMN */}
          <Reveal direction="right" className="hc-contact-form-card">
            <div className="hc-contact-form-heading">
              <span className="hc-contact-kicker">SEND AN ENQUIRY</span>
              <h2>How Can We Help?</h2>
              <p>
                Complete the details below to prepare your enquiry.
              </p>
            </div>

            <form
              className="hc-contact-form"
              action={`mailto:${email}`}
              method="post"
              encType="text/plain"
            >
              <div className="hc-contact-fields">
                <label>
                  Full Name <span>*</span>
                  <input
                    name="Name"
                    type="text"
                    placeholder="Your name"
                    required
                  />
                </label>

                <label>
                  Company Name
                  <input
                    name="Company"
                    type="text"
                    placeholder="Your company"
                  />
                </label>

                <label>
                  Email Address <span>*</span>
                  <input
                    name="Email"
                    type="email"
                    placeholder="name@example.com"
                    required
                  />
                </label>

                <label>
                  Phone Number <span>*</span>
                  <input
                    name="Phone"
                    type="tel"
                    placeholder="Your phone number"
                    required
                  />
                </label>
              </div>

              <label className="hc-contact-full-field">
                Subject <span>*</span>
                <input
                  name="Subject"
                  type="text"
                  placeholder="What is your enquiry about?"
                  required
                />
              </label>

              <label className="hc-contact-full-field">
                Your Message <span>*</span>
                <textarea
                  name="Message"
                  rows={5}
                  placeholder="Tell us about your electrical product or supply requirements..."
                  required
                />
              </label>

              <button type="submit" className="hc-contact-submit">
                Prepare Email Enquiry
                <ArrowRight size={18} />
              </button>

              <p className="hc-contact-form-disclaimer">
                This form opens your default email application.
                It does not submit directly to a website server.
              </p>
            </form>
          </Reveal>

        </div>
      </section>

      {/* LOCATION */}
      <section className="hc-contact-location">
        <div className="hc-contact-container hc-contact-location-inner">
          <div className="hc-contact-location-copy">
            <span className="hc-contact-kicker">OUR LOCATION</span>
            <h2>Find Us in <span>Guntur.</span></h2>
            <p>
              Happy Electrical Corporation
              <br />
              Srinagar 7/3, Guntur,
              Andhra Pradesh, India
            </p>
          </div>

          <div className="hc-contact-location-action">
            <span className="hc-contact-location-pin">
              <MapPin size={25} />
            </span>

            <div>
              <strong>Guntur, Andhra Pradesh</strong>
              <small>India</small>
            </div>

            <Link
              href="https://www.google.com/maps/search/?api=1&query=Srinagar%207%2F3%2C%20Guntur%2C%20Andhra%20Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find Happy Electrical Corporation on Google Maps"
            >
              <ArrowUpRight size={21} />
            </Link>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="hc-contact-bottom">
        <div className="hc-contact-container hc-contact-bottom-inner">
          <div>
            <span className="hc-contact-kicker">HAPPY ELECTRICAL CORPORATION</span>
            <h2>Have a Requirement?</h2>
            <p>
              Speak with our team and start a conversation.
            </p>
          </div>

          <div className="hc-contact-bottom-actions">
            <a
              href="https://wa.me/919494664896"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone size={17} />
              WhatsApp Our Team
            </a>

            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageSquare size={17} />
              Email Us
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
