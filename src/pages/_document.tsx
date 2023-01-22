import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body
        style={{
          backgroundImage: "linear-gradient(180deg, #0050f0, #e88e3d, #ffc107)",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
