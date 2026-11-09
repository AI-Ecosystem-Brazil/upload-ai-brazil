import { useEdition } from "@/data/edition-context";
import { cn } from "@/lib/utils";

export function RsvpButton({
  className,
  label = "Confirmar RSVP",
  variant = "solid",
  href,
}: {
  className?: string | undefined;
  label?: string;
  variant?: "solid" | "outline";
  href?: string | undefined;
}) {
  const edition = useEdition();
  const target = href ?? (edition.status === "past" ? undefined : edition.rsvpUrl);
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center rounded-full px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none",
    variant === "solid"
      ? "bg-brand-gradient text-primary-foreground shadow-lime-glow"
      : "border border-primary/50 text-primary hover:bg-primary/10",
    className,
  );
  if (!target) {
    return (
      <span className={classes} aria-disabled="true">
        {label}
      </span>
    );
  }
  return (
    <a
      href={target}
      target="_blank"
      rel="noreferrer noopener"
      className={classes}
    >
      {label}
    </a>
  );
}

export const COMMUNITY_URL = "https://ai.eco.br";
export const SUPPORT_URL = "https://sou.aibrasil.ai/";

/** Ação principal de edições realizadas: mídia real quando existir, senão a comunidade. */
export function PastEditionCta({
  className,
  variant = "solid",
  short = false,
}: {
  className?: string;
  variant?: "solid" | "outline";
  short?: boolean;
}) {
  const edition = useEdition();
  if (edition.downloadUrl) {
    return (
      <RsvpButton
        className={className}
        variant={variant}
        label={short ? "Fotos e vídeos" : "Download de fotos e vídeos"}
        href={edition.downloadUrl}
      />
    );
  }
  return (
    <RsvpButton
      className={className}
      variant={variant}
      label="Continuar na comunidade"
      href={COMMUNITY_URL}
    />
  );
}
