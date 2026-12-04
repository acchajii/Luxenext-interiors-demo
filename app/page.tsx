
"use client";

import { useEffect, useMemo, useState } from "react";

const projects = [
  {
    title: "The Stillwater Residence",
    type: "Residential",
    location: "Pune, Maharashtra",
    year: "2025",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    size: "tall",
  },
  {
    title: "Form & Function",
    type: "Commercial",
    location: "Mumbai, Maharashtra",
    year: "2025",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
    size: "wide",
  },
  {
    title: "A Quiet Kind of Luxury",
    type: "Residential",
    location: "Lonavala, Maharashtra",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    size: "normal",
  },
  {
    title: "The Sunday House",
    type: "Residential",
    location: "Pune, Maharashtra",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    size: "normal",
  },
  {
    title: "Atelier Workspace",
    type: "Commercial",
    location: "Pune, Maharashtra",
    year: "2024",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
    size: "wide",
  },
  {
    title: "Soft Geometry",
    type: "Residential",
    location: "Nashik, Maharashtra",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
    size: "tall",
  },
];

const services = [
  ["01", "Residential interiors", "Homes shaped around your rituals, rhythms and sense of belonging."],
  ["02", "Commercial spaces", "Considered environments that bring people, teams and ideas together."],
  ["03", "Modular kitchens", "Intelligent layouts, refined materials and details that work beautifully."],
  ["04", "Furniture & styling", "The finishing layers that make a space feel unmistakably yours."],
];

function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((project) => project.type === filter);
  }, [filter]);

  // FIXED: Re-observe newly rendered project cards after every filter change.
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [filter]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const service = String(data.get("service") || "Interior design");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`Project enquiry from ${name}`);

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nInterested in: ${service}\n\nProject details:\n${message}`
    );

    window.location.href = `mailto:hello@luxenest.example?subject=${subject}&body=${body}`;

    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <main>
      {/* HEADER */}

      <header className="site-header">
        <a className="brand" href="#top" aria-label="LuxeNest home">
          <span className="brand-mark">
            L<span>.</span>
          </span>

          <span className="brand-name">
            LUXENEST <small>INTERIORS</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["Studio", "Services", "Projects", "Process", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            )
          )}

          <a
            className="nav-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Start a project <span>↗</span>
          </a>
        </nav>
      </header>

      {/* HERO */}

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />

        <div className="hero-content">
          <p className="eyebrow light">
            INTERIOR DESIGN STUDIO · PUNE & BEYOND
          </p>

          <h1>
            Spaces that
            <br />
            <em>feel like you.</em>
          </h1>

          <p className="hero-copy">
            Quietly distinctive interiors, thoughtfully designed for the life
            happening within them.
          </p>

          <a
            className="circle-link"
            href="#projects"
            aria-label="Explore our projects"
          >
            <span>
              Explore
              <br />
              projects
            </span>
            <b>↓</b>
          </a>
        </div>

        <div className="hero-meta">
          <span>RESIDENTIAL · COMMERCIAL</span>
          <span>18°31&apos;N 73°51&apos;E</span>
        </div>

        <div className="hero-index">
          01 <i /> 06
        </div>
      </section>

      {/* STUDIO INTRODUCTION */}

      <section className="intro section-pad" id="studio">
        <Reveal>
          <p className="eyebrow">A MORE PERSONAL APPROACH</p>
        </Reveal>

        <div className="intro-grid">
          <Reveal>
            <h2>
              Good design is
              <br />
              felt, <em>not just seen.</em>
            </h2>
          </Reveal>

          <Reveal>
            <div className="intro-text">
              <p className="lead">
                We believe the best spaces are never simply decorated. They are
                understood.
              </p>

              <p>
                At LuxeNest, we bring architecture, materiality and everyday
                living into conversation — creating thoughtful interiors with
                a lasting sense of calm.
              </p>

              <a className="text-link" href="#contact">
                Meet your design partner <span>↗</span>
              </a>
            </div>
          </Reveal>
        </div>

        <div className="stat-row reveal">
          <div>
            <strong>
              08<span>+</span>
            </strong>
            <small>YEARS OF PRACTICE</small>
          </div>

          <div>
            <strong>64</strong>
            <small>SPACES TRANSFORMED</small>
          </div>

          <div>
            <strong>12</strong>
            <small>DESIGN AWARDS & FEATURES</small>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="services-section section-pad" id="services">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">WHAT WE DO</p>

            <h2>
              Considered from
              <br />
              <em>every angle.</em>
            </h2>
          </div>

          <p>
            From the first sketch to the final finishing touch, we make every
            decision with purpose.
          </p>
        </div>

        <div className="service-list">
          {services.map(([number, title, copy]) => (
            <Reveal key={number}>
              <article className="service-item">
                <span className="service-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <span className="service-arrow">↗</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}

      <section className="projects-section section-pad" id="projects">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">SELECTED WORK · 2023—25</p>

            <h2>
              Spaces with
              <br />
              <em>a story to tell.</em>
            </h2>
          </div>

          <p>
            A selection of homes and workspaces, each with its own character
            and point of view.
          </p>
        </div>

        {/* PROJECT FILTER BUTTONS */}

        <div className="filters" role="group" aria-label="Filter projects">
          {["All", "Residential", "Commercial"].map((category) => (
            <button
              key={category}
              type="button"
              className={filter === category ? "filter active" : "filter"}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FILTERED PROJECT GRID */}

        <div className="project-grid" aria-live="polite">
          {filteredProjects.map((project) => (
            <Reveal
              key={project.title}
              className={`project-card ${project.size}`}
            >
              <a
                href="#contact"
                className="project-image"
                style={{
                  backgroundImage: `url("${project.image}")`,
                }}
                aria-label={`Enquire about ${project.title}`}
              >
                <span className="project-view">
                  Discuss a similar space ↗
                </span>
              </a>

              <div className="project-caption">
                <div>
                  <h3>{project.title}</h3>
                  <p>
                    {project.location} · {project.type}
                  </p>
                </div>

                <span>{project.year}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}

      <section className="manifesto">
        <div className="manifesto-image" />

        <div className="manifesto-copy reveal">
          <p className="eyebrow light">OUR DESIGN PHILOSOPHY</p>

          <h2>
            Less, but
            <br />
            <em>with meaning.</em>
          </h2>

          <p>
            Natural light. Honest materials. Thoughtful proportions. We create
            spaces that make room for what matters — and let the unnecessary
            fall away.
          </p>

          <a className="light-link" href="#contact">
            Let&apos;s create something lasting <span>↗</span>
          </a>
        </div>
      </section>

      {/* PROCESS */}

      <section className="process-section section-pad" id="process">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">A CLEAR, COLLABORATIVE JOURNEY</p>

            <h2>
              From first thought
              <br />
              to <em>feeling at home.</em>
            </h2>
          </div>

          <p>
            Good work comes from good conversations. Here&apos;s how we bring
            your vision to life.
          </p>
        </div>

        <div className="process-grid">
          {[
            [
              "01",
              "Listen",
              "We begin with your needs, routines, aspirations and budget.",
            ],
            [
              "02",
              "Imagine",
              "Concepts, moodboards and spatial plans give the idea its shape.",
            ],
            [
              "03",
              "Refine",
              "We resolve materials, details and drawings with care.",
            ],
            [
              "04",
              "Create",
              "Our team coordinates execution through to the final handover.",
            ],
          ].map(([number, title, description]) => (
            <Reveal key={number}>
              <article className="process-card">
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}

      <section className="testimonial section-pad">
        <Reveal>
          <p className="eyebrow">KIND WORDS</p>

          <blockquote>
            “They understood how we wanted our home to feel before we could put
            it into words. Every corner feels considered, but nothing feels
            over-designed.”
          </blockquote>

          <div className="quote-by">
            <span className="quote-line" />
            ANANYA & RAHUL · PUNE RESIDENCE
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}

      <section className="contact-section section-pad" id="contact">
        <div className="contact-intro reveal">
          <p className="eyebrow">HAVE A SPACE IN MIND?</p>

          <h2>
            Let&apos;s make
            <br />
            <em>room for better.</em>
          </h2>

          <p>
            Tell us a little about your project. We&apos;ll be in touch to
            arrange an initial conversation.
          </p>

          <div className="contact-details">
            <span>STUDIO</span>
            <p>Pune, Maharashtra, India</p>

            <span>EMAIL</span>
            <p>hello@luxenest.example</p>

            <span>HOURS</span>
            <p>Monday — Saturday · 10am–6pm</p>
          </div>
        </div>

        <Reveal>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" required placeholder="Name" />
            </label>

            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              What are you looking for?
              <select name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Residential interiors</option>
                <option>Commercial interiors</option>
                <option>Modular kitchen</option>
                <option>Furniture & styling</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Tell us about your project
              <textarea
                name="message"
                rows={4}
                required
                placeholder="A little about the space, your ideas and timeline..."
              />
            </label>

            <button className="submit-button" type="submit">
              Send project enquiry <span>↗</span>
            </button>

            {submitted && (
              <p className="form-note" role="status">
                Your email app should open with your enquiry. Update the studio
                email in the project before publishing.
              </p>
            )}

            <p className="form-small">
              This demo uses your email app to send the enquiry. Connect a form
              service or backend for direct submission.
            </p>
          </form>
        </Reveal>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">
            L<span>.</span>
          </span>

          <span className="brand-name">
            LUXENEST <small>INTERIORS</small>
          </span>
        </a>

        <p>Thoughtful spaces. Meaningful living.</p>

        <span>© 2025 LUXENEST INTERIORS</span>

        <a href="#top" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </main>
  );
}
