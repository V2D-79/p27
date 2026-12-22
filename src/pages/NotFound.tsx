import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export function NotFound() {
  return (
    <section className="section nf" style={{ textAlign: "center", minHeight: "70vh", display: "grid", placeItems: "center" }}>
      <div>
        <Compass size={54} style={{ margin: "0 auto 20px", color: "var(--accent)" }} strokeWidth={1.4} />
        <h1 className="h-display" style={{ fontSize: "clamp(44px, 8vw, 96px)", marginBottom: "12px" }}>
          404
        </h1>
        <p style={{ color: "var(--ink-soft)", marginBottom: "8px", fontSize: "18px" }}>
          [Not-found message — this page doesn't exist yet.]
        </p>
        <p style={{ color: "var(--ink-soft)", marginBottom: "28px" }}>
          The path you followed leads nowhere. Head back home and start again.
        </p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
