import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import '@/styles/globals.css';
import styles from './(site)/not-found.module.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  title: 'पृष्ठ नहीं मिला (404) | Shivashutosh Labs',
  description: 'यह पेज मौजूद नहीं है। हमारे PDF और फॉर्म टूल्स देखें।',
};

export default function GlobalNotFound() {
  return (
    <html lang="hi" dir="ltr" className={`${inter.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0A1628" />
      </head>
      <body style={{ fontFamily: 'var(--font-devanagari), var(--font-inter), system-ui, sans-serif' }}>
        <Header />
        <main id="main-content" tabIndex={-1}>
          <div className={styles.page}>
            <div className={styles.container}>
              <div className={styles.code} aria-hidden="true">404</div>
              <h1 className={styles.title} lang="hi">पेज नहीं मिला</h1>
              <p className={styles.subtitle}>Page Not Found</p>
              <p className={styles.desc} lang="hi">
                आप जिस पेज को खोज रहे हैं वह उपलब्ध नहीं है या हटा दिया गया है।
              </p>
              <p className={styles.descEn}>
                The page you are looking for does not exist or has been moved.
              </p>

              <div className={styles.actions}>
                <a href="/" className="btn btn--primary">
                  <span lang="hi">होम पर जाएं</span>
                </a>
                <a href="/tools" className="btn btn--ghost">
                  <span lang="hi">सभी टूल्स देखें (All Tools)</span>
                </a>
              </div>

              <nav className={styles.quickLinks} aria-label="Quick links">
                <h2 className={styles.quickTitle} lang="hi">यहाँ जाएं:</h2>
                <ul className={styles.quickList} role="list">
                  <li><a href="/merge-pdf" lang="hi">PDF जोड़ें</a></li>
                  <li><a href="/compress-pdf" lang="hi">PDF साइज़ कम करें</a></li>
                  <li><a href="/photo-20kb" lang="hi">फोटो 20KB</a></li>
                  <li><a href="/signature-20kb" lang="hi">हस्ताक्षर 20KB</a></li>
                  <li><a href="/form-tools" lang="hi">फॉर्म टूल्स</a></li>
                  <li><a href="/guides" lang="hi">गाइड</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
