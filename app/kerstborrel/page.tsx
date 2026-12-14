import type { Metadata } from 'next';
import KaartTrekker from './KaartTrekker';

export const metadata: Metadata = {
  title: 'Pure Business Trail · Kerstborrel 2024',
  robots: { index: false, follow: false },
};

export default function KerstborrelPage() {
  return <KaartTrekker />;
}
