import styles from "./page.module.css";

const features = [
  {
    title: "Guided Strategy",
    description:
      "Unlock growth with modular playbooks that adapt to your business goals and team velocity.",
  },
  {
    title: "Live Insights",
    description:
      "Monitor every launch with real-time dashboards, predictive alerts, and automated reporting.",
  },
  {
    title: "Collaborative Canvas",
    description:
      "Bring product, marketing, and leadership together with shared timelines and feedback loops.",
  },
];

const highlights = [
  {
    heading: "Product Stories",
    text: "Craft narratives that resonate through data-backed messaging, interactive prototypes, and delight-first launches.",
  },
  {
    heading: "GTM Readiness",
    text: "Align enablement, lifecycle, and growth teams with a single pane of glass that tracks every milestone.",
  },
  {
    heading: "Adaptive Experiments",
    text: "Spin up experiments in minutes, learn fast, and promote wins to production with zero engineering lift.",
  },
];

const testimonials = [
  {
    quote:
      "The first launch we ran through Lumen doubled our qualified pipeline. The team finally shares one source of truth.",
    name: "Jordan Michaels",
    role: "Chief Revenue Officer · ClarityOS",
  },
  {
    quote:
      "From kickoff to launch, every stakeholder knew what mattered. It felt like a unified operating system for GTM.",
    name: "Priya Shah",
    role: "VP Product Marketing · Orbit Labs",
  },
];

const pricing = [
  {
    label: "Starter",
    price: "$59",
    cadence: "per workspace / month",
    benefits: [
      "Campaign and launch templates",
      "Team timeline overview",
      "Async feedback loops",
      "Email support",
    ],
  },
  {
    label: "Scale",
    price: "$149",
    cadence: "per workspace / month",
    featured: true,
    benefits: [
      "Everything in Starter",
      "Dynamic playbook automation",
      "CRM and analytics sync",
      "Priority success manager",
    ],
  },
  {
    label: "Enterprise",
    price: "Let's talk",
    cadence: "co-created programs",
    benefits: [
      "Custom workflows and SLAs",
      "Advanced security toolkit",
      "Onsite strategy workshops",
      "24/7 dedicated support",
    ],
  },
];

const faqs = [
  {
    question: "How quickly can we onboard the team?",
    answer:
      "Teams typically launch their first initiative in under two weeks. Guided walkthroughs and role-specific workspaces accelerate adoption.",
  },
  {
    question: "Do you integrate with our current stack?",
    answer:
      "Yes. Lumen connects with major CRM, product analytics, and collaboration platforms out of the box. Our API supports custom integrations.",
  },
  {
    question: "Can we migrate existing playbooks?",
    answer:
      "Import existing documentation, spreadsheets, and project plans in minutes. Our AI assistant rebuilds them into an interactive launch map.",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.navbar}>
          <div className={styles.logo}>Lumen</div>
          <div className={styles.navLinks}>
            <a href="#features">Why Lumen</a>
            <a href="#showcase">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>
          <a className={styles.navCta} href="#cta">
            Start a pilot
          </a>
        </div>
        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Agentic launch operating system</span>
            <h1>Design, orchestrate, and celebrate every product launch.</h1>
            <p>
              Lumen combines guided playbooks, adaptive experimentation, and real-time telemetry so teams
              move from concept to celebration without the chaos.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#pricing">
                View plans
              </a>
              <a className={styles.secondaryButton} href="#showcase">
                Explore the workflow
              </a>
            </div>
            <div className={styles.heroStats}>
              <div>
                <span>120+</span>
                <small>launches shipped per quarter</small>
              </div>
              <div>
                <span>38%</span>
                <small>faster GTM collaboration</small>
              </div>
              <div>
                <span>96%</span>
                <small>customer launch satisfaction</small>
              </div>
            </div>
          </div>
          <div className={styles.heroPreview}>
            <div className={styles.previewCard}>
              <div className={styles.previewHeader}>
                <span>Launch Control</span>
                <span className={styles.statusBadge}>On track</span>
              </div>
              <div className={styles.previewTimeline}>
                <div className={styles.timelineItem}>
                  <span className={styles.timelineDot} />
                  <div>
                    <strong>Story mining</strong>
                    <p>Interviews complete · 4 insights flagged</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <span className={styles.timelineDot} />
                  <div>
                    <strong>Enablement drop</strong>
                    <p>Draft deck delivered · Review Friday</p>
                  </div>
                </div>
                <div className={styles.timelineItem}>
                  <span className={styles.timelineDot} />
                  <div>
                    <strong>Launch moment</strong>
                    <p>Event prep locked · Live stream checklist</p>
                  </div>
                </div>
              </div>
              <div className={styles.previewFooter}>
                <span>Shared with Growth, Product, CX</span>
                <span>ℹ️ Daily digest sent at 9:00 AM</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="features" className={styles.featureSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Why teams choose Lumen</span>
            <h2>Software, strategy, and storytelling in one window.</h2>
            <p>
              Lumen distills best-in-class playbooks into collaborative building blocks so every launch
              feels choreographed and measurable from day one.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <div className={styles.featureIcon} />
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="showcase" className={styles.showcaseSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Workflow spotlight</span>
            <h2>Every phase stays aligned and actionable.</h2>
          </div>
          <div className={styles.showcaseGrid}>
            {highlights.map((highlight) => (
              <article key={highlight.heading} className={styles.showcaseCard}>
                <header>
                  <h3>{highlight.heading}</h3>
                </header>
                <p>{highlight.text}</p>
                <button type="button">Open storyboard</button>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.testimonialSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Customer stories</span>
            <h2>Orchestrating launches for high-velocity teams.</h2>
            <p>
              From Series A startups to public companies, Lumen becomes the mission control for products
              that deserve unforgettable debuts.
            </p>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className={styles.testimonialCard}>
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="pricing" className={styles.pricingSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>Pricing</span>
            <h2>Choose the runway that fits your launch velocity.</h2>
          </div>
          <div className={styles.pricingGrid}>
            {pricing.map((plan) => (
              <article
                key={plan.label}
                className={`${styles.pricingCard} ${plan.featured ? styles.pricingFeatured : ""}`}
              >
                <header>
                  <span className={styles.planLabel}>{plan.label}</span>
                  <strong className={styles.planPrice}>{plan.price}</strong>
                  <span className={styles.planCadence}>{plan.cadence}</span>
                </header>
                <ul>
                  {plan.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <a className={styles.planButton} href="#cta">
                  Launch with {plan.label}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className={styles.faqSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>FAQ</span>
            <h2>Still curious? We have answers.</h2>
          </div>
          <div className={styles.faqGrid}>
            {faqs.map((faq) => (
              <details key={faq.question} className={styles.faqItem}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <section id="cta" className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <div>
            <span className={styles.eyebrow}>Ready for liftoff?</span>
            <h2>Schedule a collaborative pilot in under five minutes.</h2>
            <p>
              Invite key stakeholders, import upcoming launches, and explore Lumen with a product specialist
              by your side.
            </p>
          </div>
          <form className={styles.ctaForm}>
            <label htmlFor="email">Work email</label>
            <input id="email" type="email" name="email" placeholder="you@company.com" required />
            <label htmlFor="teamSize">Team size</label>
            <select id="teamSize" name="teamSize" defaultValue="">
              <option value="" disabled>
                Select
              </option>
              <option value="1-10">1-10 teammates</option>
              <option value="11-50">11-50 teammates</option>
              <option value="51-200">51-200 teammates</option>
              <option value="200+">200+ teammates</option>
            </select>
            <button type="submit">Request pilot</button>
          </form>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>
          <div className={styles.logo}>Lumen</div>
          <p>Launch intelligence for teams shipping the future.</p>
        </div>
        <div className={styles.footerLinks}>
          <a href="#features">Platform</a>
          <a href="#pricing">Plans</a>
          <a href="#faq">Support</a>
          <a href="mailto:hello@lumenlaunch.com">Contact</a>
        </div>
        <p className={styles.footerNote}>
          © {new Date().getFullYear()} Lumen Labs. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
