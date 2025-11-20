import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const description =
    "We specialize in creating custom websites tailored to your specific needs, with modern designs and intuitive user interfaces. Our goal is to help you improve your online presence and grow your business.";
  const image = "https://int-firm.com/cover.png";

  return (
    <Html lang="en">
      <Head>
        <meta name="description" content={description} />
        <link rel="shortcut icon" href="https://int-firm.com/favicon.ico" />

        {/* Open Graph Links */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://int-firm.com/" />

        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />

        {/* Twitter Links */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://int-firm.com/" />
        <meta property="twitter:description" content={description} />
        <meta property="twitter:image" content={image} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
