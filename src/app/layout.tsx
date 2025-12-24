import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Neurosomatics Action Plan | Prepare for Your Next High-Stakes Moment',
  description:
    'A 7-day action plan that matches breathwork techniques to your specific goal, deadline, or event. Free personalized protocol.',
  keywords: ['breathwork', 'performance', 'anxiety', 'preparation', 'stress management'],
  authors: [{ name: 'Jai Bhagat' }],
  openGraph: {
    title: 'Neurosomatics Action Plan',
    description: 'Prepare for your next high-stakes moment with a personalized breathwork protocol.',
    url: 'https://nap.chaiwithjai.com',
    siteName: 'NAP',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
