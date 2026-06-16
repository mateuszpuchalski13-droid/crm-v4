import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'CRM OZE', description: 'CRM dla firm OZE' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pl"><body>{children}</body></html>;
}
