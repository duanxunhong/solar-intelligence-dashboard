export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-grid dark:text-solar">{eyebrow}</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink dark:text-white sm:text-3xl">{title}</h1>
      <p className="muted mt-2 max-w-3xl">{description}</p>
    </div>
  );
}
