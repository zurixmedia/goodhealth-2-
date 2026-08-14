import Link from "next/link";
import { Badge, Card, Divider } from "@/components/ui";

const featureCards = [
  {
    title: "Care that is easier to access",
    description:
      "Move from booking to follow-up without friction, with clear next steps and less admin overhead.",
  },
  {
    title: "Support for patients and doctors",
    description:
      "GoodHealth keeps the care journey structured for both the people receiving support and the professionals guiding it.",
  },
  {
    title: "Clear status at every step",
    description:
      "Appointments, reminders, and account activity stay visible so your care plan remains easier to manage.",
  },
];

const planCards = [
  {
    name: "Essential",
    price: "Flexible membership",
    description:
      "A simple way to stay connected to care coordination and support.",
    features: [
      "Appointment coordination",
      "Secure access",
      "Care reminders and updates",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Family",
    price: "Flexible membership",
    description:
      "Designed for households that want coordinated care planning and shared support.",
    features: [
      "Shared care coverage",
      "Better coordination",
      "Priority scheduling support",
    ],
    cta: "Choose Family",
    featured: true,
  },
  {
    name: "Care Plus",
    price: "Flexible membership",
    description:
      "A more complete support path for patients who want a broader care experience.",
    features: [
      "Expanded scheduling",
      "Member support",
      "Priority follow-up coordination",
    ],
    cta: "Explore Care Plus",
    featured: false,
  },
];

export function PublicLandingPage() {
  return (
    <div className="gh-landing">
      <section className="gh-landing__hero">
        <div className="gh-container gh-landing__hero-inner">
          <div className="gh-landing__copy">
            <Badge variant="neutral">
              Quality care, designed around everyday life
            </Badge>
            <h1>Healthcare that feels clear, connected, and accessible.</h1>
            <p>
              GoodHealth helps patients and care teams manage appointments,
              information, and follow-through with a calmer, more trustworthy
              experience from first contact to ongoing support.
            </p>
            <div className="gh-landing__actions">
              <Link
                href="/sign-up"
                className="gh-button gh-button--primary gh-button--lg"
              >
                Get started
              </Link>
              <Link
                href="/pricing"
                className="gh-button gh-button--secondary gh-button--lg"
              >
                View pricing
              </Link>
            </div>
            <ul
              className="gh-landing__meta"
              aria-label="GoodHealth platform highlights"
            >
              <li>Patient-first experience</li>
              <li>Doctor-ready workflows</li>
              <li>Responsive across devices</li>
            </ul>
          </div>

          <div
            className="gh-landing__visual"
            aria-label="GoodHealth dashboard preview"
          >
            <Card className="gh-landing__panel">
              <div className="gh-landing__panel-topline">
                <span className="gh-landing__dot gh-landing__dot--blue" />
                <span className="gh-landing__dot gh-landing__dot--gold" />
                <span className="gh-landing__dot gh-landing__dot--gray" />
              </div>

              <div className="gh-landing__panel-card gh-landing__panel-card--primary">
                <span className="gh-landing__eyebrow">Today</span>
                <strong>3 appointments</strong>
                <small>Next check-in: 2:30 PM</small>
              </div>

              <div className="gh-landing__panel-grid">
                <div className="gh-landing__panel-card">
                  <span className="gh-landing__eyebrow">Care plan</span>
                  <strong>Active</strong>
                  <small>Follow-up due Friday</small>
                </div>
                <div className="gh-landing__panel-card">
                  <span className="gh-landing__eyebrow">Network</span>
                  <strong>4 doctors</strong>
                  <small>Across care teams</small>
                </div>
              </div>

              <div className="gh-landing__list">
                <div className="gh-landing__list-row">
                  <span>Primary care</span>
                  <Badge variant="success">Confirmed</Badge>
                </div>
                <div className="gh-landing__list-row">
                  <span>Lab follow-up</span>
                  <Badge variant="warning">Pending</Badge>
                </div>
                <div className="gh-landing__list-row">
                  <span>Medication review</span>
                  <Badge variant="info">Review</Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="gh-section">
        <div className="gh-container">
          <div className="gh-section__header">
            <Badge variant="neutral">Built for better care</Badge>
            <h2>Everything patients and doctors need in one place.</h2>
          </div>

          <div className="gh-feature-grid">
            {featureCards.map((feature) => (
              <Card key={feature.title} className="gh-feature-card">
                <div className="gh-feature-card__icon" aria-hidden="true">
                  ✓
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="gh-section gh-section--muted">
        <div className="gh-container gh-landing__stack">
          <div className="gh-landing__stack-copy">
            <Badge variant="neutral">Trust and clarity</Badge>
            <h2>
              Care journeys that stay visible, timely, and easy to manage.
            </h2>
          </div>

          <div className="gh-landing__stack-points">
            <div className="gh-landing__stack-item">
              <strong>Secure access</strong>
              <span>
                Role-aware experiences built around your account and
                permissions.
              </span>
            </div>
            <Divider className="gh-landing__divider" />
            <div className="gh-landing__stack-item">
              <strong>Care coordination</strong>
              <span>
                Place appointments, plans, and updates into a single consistent
                flow.
              </span>
            </div>
            <Divider className="gh-landing__divider" />
            <div className="gh-landing__stack-item">
              <strong>Follow-through</strong>
              <span>
                Keep people informed with clear actions and transparent next
                steps.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="gh-section">
        <div className="gh-container">
          <div className="gh-section__header">
            <Badge variant="neutral">Simple pricing</Badge>
            <h2>Membership options designed to fit different care needs.</h2>
          </div>

          <div className="gh-plan-grid">
            {planCards.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.featured
                    ? "gh-plan-card gh-plan-card--featured"
                    : "gh-plan-card"
                }
              >
                <div className="gh-plan-card__header">
                  <span>{plan.name}</span>
                  {plan.featured ? (
                    <Badge variant="info">Most popular</Badge>
                  ) : null}
                </div>
                <div className="gh-plan-card__price">{plan.price}</div>
                <p>{plan.description}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <Link
                  href="/sign-up"
                  className={
                    plan.featured
                      ? "gh-button gh-button--primary gh-button--lg gh-button--full"
                      : "gh-button gh-button--secondary gh-button--lg gh-button--full"
                  }
                >
                  {plan.cta}
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="gh-section gh-section--cta">
        <div className="gh-container gh-landing__cta">
          <div>
            <Badge variant="neutral">Ready to begin</Badge>
            <h2>Start with a care experience built around trust.</h2>
          </div>
          <div className="gh-landing__cta-actions">
            <Link
              href="/sign-in"
              className="gh-button gh-button--secondary gh-button--lg"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="gh-button gh-button--primary gh-button--lg"
            >
              Create account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
