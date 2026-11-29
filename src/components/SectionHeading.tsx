interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: Props) {
  return (
    <div className="section-heading">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-text-secondary text-lg max-w-2xl">{subtitle}</p>
      )}
    </div>
  );
}
