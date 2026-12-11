interface FolioProps {
  number: string;
  label: string;
  note: string;
}

export function Folio({ number, label, note }: FolioProps) {
  return (
    <div className="folio" aria-hidden="true">
      <span>
        {number} {'\u00a0'} {label}
      </span>
      <span>{note}</span>
    </div>
  );
}
