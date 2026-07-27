import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AuraPack Luxury Packaging | Wedding Favor & Sweets Box Studio',
  description: 'Custom handcrafted luxury wedding boxes, food-grade sweets & mithai boxes, and rigid magnetic trunks. Bespoke foil stamping, velvet finishes, and instant box price calculator.',
  keywords: 'wedding boxes, sweets box, mithai box packaging, custom luxury rigid box, favor box, gold foil box',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
