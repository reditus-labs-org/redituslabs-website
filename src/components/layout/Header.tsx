import { SterlingGateKineticNavigation } from '@/components/ui/sterling-gate-kinetic-navigation';
import { CONTACT_EMAIL, NAV_ITEMS } from '../../data/landingData';
import { BrandMark } from '../common/BrandMark';

interface HeaderProps {
  activeRoute?: string;
  hideOnScroll?: boolean;
}

export function Header({ activeRoute, hideOnScroll = false }: HeaderProps) {
  return (
    <SterlingGateKineticNavigation
      items={NAV_ITEMS}
      activeRoute={activeRoute}
      brandSlot={<BrandMark />}
      brandHref="#home"
      brandLabel="Redituslabs home"
      subtitle="Creative engineering. Real impact."
      email={CONTACT_EMAIL}
      hideOnScroll={hideOnScroll}
    />
  );
}
