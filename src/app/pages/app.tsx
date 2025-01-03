import { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css'; // Import global styles if you have any.

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
