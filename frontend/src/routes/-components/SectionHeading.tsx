interface SectionHeadingProps {
  num: string;
  title: string;
}

export function SectionHeading({ num, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-mono text-sm text-primary">{num}</span>
      <h2 className="font-serif text-3xl text-foreground">{title}</h2>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}