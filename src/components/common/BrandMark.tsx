interface BrandMarkProps {
  idPrefix?: string;
}

export function BrandMark({ idPrefix = 'logo' }: BrandMarkProps) {
  const invertId = `${idPrefix}-invert`;
  const maskId = `${idPrefix}-cut`;

  return (
    <>
      <svg className="brand-symbol brand-vector" viewBox="34 20 24 29" aria-hidden="true">
        <defs>
          <filter id={invertId}>
            <feColorMatrix
              type="matrix"
              values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="discrete" tableValues="0 0 1 1" />
              <feFuncG type="discrete" tableValues="0 0 1 1" />
              <feFuncB type="discrete" tableValues="0 0 1 1" />
            </feComponentTransfer>
          </filter>
          <mask
            id={maskId}
            x="0"
            y="0"
            width="1536"
            height="1024"
            maskUnits="userSpaceOnUse"
            style={{ maskType: 'luminance' }}
          >
            <image
              href="./assets/brand-board.png"
              width="1536"
              height="1024"
              filter={`url(#${invertId})`}
            />
          </mask>
        </defs>
        <rect x="34" y="20" width="24" height="29" fill="currentColor" mask={`url(#${maskId})`} />
      </svg>
      <span className="brand-word">
        Reditus<span>labs</span>
      </span>
    </>
  );
}
