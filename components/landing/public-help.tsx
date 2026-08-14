import Link from "next/link";
import { Badge, Card, Divider } from "@/components/ui";

const helpTopics = [
  {
    title: "Account access",
    description:
      "Learn how to sign in, recover access, and continue to the role-based experience supported by the platform.",
  },
  {
    title: "Care coordination",
    description:
      "Review the public info and navigation that helps patients and doctors move through care-related steps with clarity.",
  },
  {
    title: "Membership and plans",
    description:
      "Understand the public pricing and membership structure before continuing into account creation or onboarding.",
  },
  {
    title: "Support paths",
    description:
      "The public experience is informational by design. The architecture supports conversion and account flows without inventing a backend support system.",
  },
];

const faqItems = [
  {
    question: "How do I get started?",
    answer:
      "Start from the public landing experience, review pricing, and continue into account creation or sign in.",
  },
  {
    question: "Do I need an account to view public information?",
    answer:
      "No. Public information and marketing content remain open while authenticated and role-specific experiences stay behind the protected boundaries.",
  },
  {
    question: "Is this the final patient or doctor product experience?",
    answer:
      "No. This task is intentionally limited to the public-facing presentation layer and does not implement authenticated healthcare workflows.",
  },
];

export function PublicHelpPage() {
  return (
    <div className="gh-help-page">
      <section className="gh-page-header">
        <Badge variant="neutral">Help</Badge>
        <h1>Get the information you need before you continue.</h1>
        <p>
          GoodHealth supports a simple public help experience focused on access,
          orientation, and common next steps. This page should help visitors
          move confidently through the public website and into sign-in or
          sign-up.
        </p>
      </section>

      <section className="gh-help-grid">
        {helpTopics.map((topic) => (
          <Card key={topic.title} className="gh-help-card">
            <h3>{topic.title}</h3>
            <p>{topic.description}</p>
          </Card>
        ))}
      </section>

      <section className="gh-help-faq">
        <div className="gh-section__header">
          <Badge variant="neutral">Frequently asked questions</Badge>
          <h2>Common public questions.</h2>
        </div>

        <div className="gh-faq-list">
          {faqItems.map((item) => (
            <Card key={item.question} className="gh-faq-item">
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="gh-section gh-section--muted">
        <div className="gh-help-cta">
          <div>
            <Badge variant="neutral">Need to continue?</Badge>
            <h2>Visit the public entry points to move forward.</h2>
          </div>
          <div className="gh-landing__cta-actions">
            <Link
              href="/sign-in"
              className="gh-button gh-button--primary gh-button--lg"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="gh-button gh-button--secondary gh-button--lg"
            >
              Create account
            </Link>
          </div>
        </div>
      </section>

      <Divider className="gh-help-divider" />
    </div>
  );
}
