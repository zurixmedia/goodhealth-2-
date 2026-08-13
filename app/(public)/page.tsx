import { Button } from "@/components/ui";
import { PublicShell } from "@/components/layout";

export default function PublicHomePage() {
  return (
    <PublicShell>
      <section style={{ padding: "2rem 0" }}>
        <div className="gh-card" style={{ padding: "2rem", maxWidth: "720px" }}>
          <p
            style={{
              margin: 0,
              color: "var(--gh-text-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontSize: "0.75rem",
            }}
          >
            GoodHealth public foundation
          </p>
          <h1
            style={{
              marginTop: "0.75rem",
              marginBottom: "1rem",
              fontSize: "2.5rem",
            }}
          >
            Shared healthcare UX foundation
          </h1>
          <p
            style={{
              margin: "0 0 1.5rem",
              color: "var(--gh-text-muted)",
              fontSize: "1rem",
            }}
          >
            This is the reusable public shell and token-based UI foundation for
            later GoodHealth screens.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Button>Primary action</Button>
            <Button variant="secondary">Secondary action</Button>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
