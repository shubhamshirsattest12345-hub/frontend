import Head from "next/head";

import FoodiePage from "@/components/foodie-page";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Foodie - Supper delicious Burger in town!</title>
        <meta
          name="description"
          content="Foodie modernized with Next.js Pages Router, Tailwind CSS, and shadcn/ui."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <FoodiePage />
    </>
  );
}
