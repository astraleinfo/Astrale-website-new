const SERVICES: [string, string][] = [
  ["Clinic Management Software", "Ready for deployment"],
  ["Patient Records", "Registration & medical records"],
  ["Appointments & Billing", "Queues, invoices & follow-ups"],
  ["Websites", "Fast, responsive, built to convert"],
  ["Web Applications", "From lead generation to dashboards"],
  ["Custom Business Software", "Built around your workflow"],
  ["Automation", "Let technology handle repetitive work"],
  ["Integrations", "Connect the tools you already use"],
];

/** Slim drifting strip of outlined service names; hover fills one, pauses and shows its benefit. */
export default function ServiceStrip() {
  const row = (hidden: boolean) =>
    SERVICES.map(([name, hint]) => (
      <li key={name + hidden} aria-hidden={hidden || undefined}>
        <a href="#services" tabIndex={hidden ? -1 : undefined} data-track="strip_service">
          <span className="strip-name">{name}</span>
          <span className="strip-hint">{hint}</span>
        </a>
      </li>
    ));

  return (
    <nav className="strip" aria-label="What we do">
      <ul className="strip-track">
        {row(false)}
        {row(true)}
      </ul>
    </nav>
  );
}
