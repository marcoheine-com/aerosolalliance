import { PrismicProvider } from '@prismicio/react'
import type { AppProps } from 'next/app'
import Link from 'next/link'
import '../styles/global.css'
import { linkResolver, repositoryName } from '../prismicio'
// import { PrismicPreview } from '@prismicio/next'
import Script from 'next/script'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <PrismicProvider
      linkResolver={linkResolver}
      internalLinkComponent={({ href, children, ...props }) => (
        <Link href={href} {...props}>
          {children}
        </Link>
      )}
    >
      {/* Disable preview temporarily because the prismic preview 
      loads google fonts which is not GDPR compliant */}
      {/* <PrismicPreview repositoryName={repositoryName}> */}
        <Script src="https://cloud.umami.is/script.js" data-website-id="3300dc62-2c6b-419e-ae47-04e457520561"></Script>
        <Component {...pageProps} />
      {/* </PrismicPreview> */}
    </PrismicProvider>
  );
}

export default MyApp
