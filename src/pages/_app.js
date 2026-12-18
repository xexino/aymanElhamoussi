import { Inter, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export default function App({ Component, pageProps }) {
  return (
    <div className={`app ${sans.variable} ${mono.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
