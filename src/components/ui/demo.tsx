import type { CSSProperties } from 'react';
import { WordmarkFooter } from '@/components/ui/wordmark-footer';

const fontStack = "Manrope, Arial, sans-serif";

const reditusTheme = {
  name: 'Redituslabs',
  background: '#00343d',
  card: '#005466',
  text: '#f5f1e5',
  muted: '#9cb8be',
  primary: '#f5f1e5',
};

function applyThemeTokens(s: typeof reditusTheme): CSSProperties {
  const tokens: Record<string, string> = {
    background: s.background,
    foreground: s.text,
    card: s.card,
    primary: s.primary,
    'muted-foreground': s.muted,
  };
  return Object.fromEntries(
    Object.entries(tokens).flatMap(([k, v]) => [
      [`--${k}`, v],
      [`--color-${k}`, v],
    ]),
  ) as CSSProperties;
}

export default function Demo(props: Partial<typeof reditusTheme>) {
  const s = { ...reditusTheme, ...props };
  return (
    <div
      className="flex min-h-svh w-full flex-col justify-end"
      style={{
        ...applyThemeTokens(s),
        '--font-display': fontStack,
        fontFamily: fontStack,
        background: '#f5f1e5',
      } as CSSProperties}
    >
      <WordmarkFooter
        name={s.name}
        legalName={s.name}
        year={new Date().getFullYear()}
        description="We design and engineer digital products, intelligent systems, and experiences that move ideas forward."
        status="Accepting new client partnerships"
        email="redituslabs@gmail.com"
        brandMark={
          <img
            src="./assets/brand/logo-black.svg"
            alt=""
            className="h-8 w-auto object-contain brightness-0 invert"
          />
        }
        columns={[
          {
            title: 'Navigation',
            links: [
              { label: 'Home', href: '#home' },
              { label: 'The Lab', href: '#about' },
              { label: 'Capabilities', href: '#services' },
              { label: 'Process', href: '#process' },
            ],
          },
          {
            title: 'Explore',
            links: [
              { label: 'SaaS Projects', href: '#/projects/saas' },
              { label: 'Engineering Blog', href: '#/blog' },
              { label: 'Intelligent Systems', href: '#/about/intelligent-systems' },
            ],
          },
          {
            title: 'Connect',
            links: [
              { label: 'Contact', href: '#contact' },
              { label: 'Interface Design', href: '#/about/interface-design' },
              { label: 'redituslabs@gmail.com', href: 'mailto:redituslabs@gmail.com' },
            ],
          },
        ]}
        credit={{ label: 'Back to top ↑', href: '#home' }}
      />
    </div>
  );
}
