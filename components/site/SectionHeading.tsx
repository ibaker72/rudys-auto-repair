export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2
        className={`mt-3 heading-lg ${dark ? "text-white" : "text-ink-900"}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-ink-300" : "text-ink-600"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
