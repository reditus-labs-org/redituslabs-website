interface SectionMarkerProps {
  number: string;
  label: string;
}

export function SectionMarker({ number, label }: SectionMarkerProps) {
  return (
    <div className="section-marker">
      <span>{number}</span>
      <span>{label}</span>
    </div>
  );
}
