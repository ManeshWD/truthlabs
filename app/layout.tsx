import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Truth Labs — Science in service of justice',
  description:
    "India's first independent forensic laboratory. Trusted by courts, law enforcement, and government agencies since 2007.",
  keywords:
    'forensic laboratory, forensic science, India, DNA analysis, digital forensics, expert witness, Hyderabad',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
