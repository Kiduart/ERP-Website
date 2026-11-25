export const TREVYK_URL = "https://www.trevyk.in";
export const TREVYK_LABEL = "Trevyk Technologies";

type BuiltByTrevykProps = {
  /** inline = sentence credit · note = short aside · panel = findable studio card */
  variant?: "inline" | "note" | "panel";
  className?: string;
};

function TrevykLink({ className }: { className?: string }) {
  return (
    <a
      href={TREVYK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {TREVYK_LABEL}
    </a>
  );
}

/**
 * Studio credit for KIDUART → Trevyk. Always https://www.trevyk.in (not trevyk.com / apex).
 */
export function BuiltByTrevyk({
  variant = "inline",
  className = "",
}: BuiltByTrevykProps) {
  if (variant === "panel") {
    return (
      <aside
        className={`rounded-[1.5rem] border border-brand-navy/10 bg-brand-beige/50 p-6 ${className}`}
      >
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy/[0.55]">
          Built by
        </p>
        <p className="mt-2 text-lg font-bold text-brand-navy">
          <TrevykLink className="transition-colors hover:text-brand-teal" />
        </p>
        <p className="mt-2 text-sm leading-6 text-brand-navy/[0.7]">
          KIDUART is a product of Trevyk Technologies. Visit the studio site for
          the company behind this school ERP.
        </p>
        <a
          href={TREVYK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-sm font-bold text-brand-teal transition-colors hover:text-brand-navy"
        >
          www.trevyk.in
        </a>
      </aside>
    );
  }

  if (variant === "note") {
    return (
      <p className={`text-sm leading-7 text-brand-navy/[0.72] ${className}`}>
        Built by{" "}
        <TrevykLink className="font-semibold text-brand-navy underline decoration-brand-teal/40 underline-offset-4 transition-colors hover:text-brand-teal hover:decoration-brand-teal" />
        .
      </p>
    );
  }

  return (
    <a
      href={TREVYK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`font-medium text-brand-navy/[0.7] transition-colors hover:text-brand-teal ${className}`}
    >
      Built by {TREVYK_LABEL}
    </a>
  );
}
