import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Energy Calendar',
  description: 'Track daily energy, focus, and recovery levels with insights.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <div className="brand">
              <div className="logo" />
              <div>
                <h1>Energy Calendar</h1>
                <span>Plan, track, and optimize your energy.</span>
              </div>
            </div>
            <nav className="header-actions">
              <a className="button ghost" href="#stats">Stats</a>
              <a className="button primary" href="https://vercel.com" target="_blank" rel="noreferrer">Deploy</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
