import Link from "next/link";
import { Badge, Card, Divider } from "@/components/ui";

const pricingSections = [
  {
    title: "Membership options",
    description:
      "GoodHealth offers a simple public membership structure designed to fit different care needs and household situations.",
    items: [
      "Flexible membership planning",
      "Support for care coordination",
      "Access to public conversion flows",
    ],
  },
  {
    title: "What is included",
    description:
      "Each plan starts with the core GoodHealth experience, with support tailored to the level of care coordination needed.",
    items: [
      "Secure account access and status visibility",
      "Clinician and patient coordination support",
      "Clear next-step communication",
    ],
  },
  {
    title: "How to get started",
    description:
      "Begin with a public account and continue into the role-based healthcare experience supported by the platform architecture.",
    items: [
      "Create an account",
      "Choose your role or path",
      "Continue to onboarding and verification",
    ],
  },
];

const comparison = [
  {
    label: "Account access",
    essential: "Included",
    family: "Included",
    care: "Included",
  },
  {
    label: "Scheduling support",
    essential: "Core",
    family: "Expanded",
    care: "Expanded",
  },
  {
    label: "Care coordination",
    essential: "Essential",
    family: "Family-ready",
    care: "Priority",
  },
];

export function PublicPricingPage() {
  return (
    <div className="gh-pricing-page">
      <section className="gh-page-header">
        <Badge variant="neutral">Pricing</Badge>
        <h1>Simple plans for a more connected care experience.</h1>
        <p>
          GoodHealth keeps pricing approachable and transparent. The platform is
          designed around flexible care coordination and clear public access to
          the next steps in the journey.
        </p>
      </section>

      <section className="gh-plan-grid gh-plan-grid--wide">
        <Card className="gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Essential</span>
          </div>
          <div className="gh-plan-card__price">Flexible membership</div>
          <p>
            A straightforward option for patients who want everyday care
            coordination and clear follow-up support.
          </p>
          <ul>
            <li>Appointment coordination</li>
            <li>Secure access</li>
            <li>Care reminders and updates</li>
          </ul>
          <Link
            href="/sign-up"
            className="gh-button gh-button--primary gh-button--lg gh-button--full"
          >
            Get started
          </Link>
        </Card>

        <Card className="gh-plan-card gh-plan-card--featured">
          <div className="gh-plan-card__header">
            <span>Family</span>
            <Badge variant="info">Most popular</Badge>
          </div>
          <div className="gh-plan-card__price">Flexible membership</div>
          <p>
            Built for households looking for shared care planning and easier
            coordination across the care journey.
          </p>
          <ul>
            <li>Shared care coverage</li>
            <li>Better coordination</li>
            <li>Priority scheduling support</li>
          </ul>
          <Link
            href="/sign-up"
            className="gh-button gh-button--primary gh-button--lg gh-button--full"
          >
            Choose Family
          </Link>
        </Card>

        <Card className="gh-plan-card">
          <div className="gh-plan-card__header">
            <span>Care Plus</span>
          </div>
          <div className="gh-plan-card__price">Flexible membership</div>
          <p>
            For patients who want a more complete support path and a broader
            care experience.
          </p>
          <ul>
            <li>Expanded scheduling</li>
            <li>Member support</li>
            <li>Priority follow-up coordination</li>
          </ul>
          <Link
            href="/sign-up"
            className="gh-button gh-button--secondary gh-button--lg gh-button--full"
          >
            Explore Care Plus
          </Link>
        </Card>
      </section>

      <section className="gh-pricing-comparison">
        <div className="gh-section__header">
          <Badge variant="neutral">Coverage</Badge>
          <h2>What each plan supports.</h2>
        </div>

        <Card className="gh-pricing-table">
          <div className="gh-pricing-table__head">
            <span>Feature</span>
            <span>Essential</span>
            <span>Family</span>
            <span>Care Plus</span>
          </div>
          {comparison.map((row) => (
            <div key={row.label} className="gh-pricing-table__row">
              <span>{row.label}</span>
              <span>{row.essential}</span>
              <span>{row.family}</span>
              <span>{row.care}</span>
            </div>
          ))}
        </Card>
      </section>

      <section className="gh-section gh-section--muted">
        <div className="gh-container gh-landing__stack">
          <div className="gh-landing__stack-copy">
            <Badge variant="neutral">Included with care</Badge>
            <h2>
              The GoodHealth experience is built around clarity and trust.
            </h2>
          </div>

          <div className="gh-landing__stack-points">
            {pricingSections.map((section) => (
              <div key={section.title}>
                <div className="gh-landing__stack-item">
                  <strong>{section.title}</strong>
                  <span>{section.description}</span>
                </div>
                <ul className="gh-inline-list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Divider className="gh-landing__divider" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
