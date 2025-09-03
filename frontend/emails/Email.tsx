import { Head, Link, pixelBasedPreset, Tailwind, Text } from "@react-email/components";
import * as React from "react";

export default function Email() {
  return (
   <Tailwind
      config={{
        presets: [pixelBasedPreset],
        theme: {
          extend: {
            colors: {
              brand: "#007291",
            },
          },
        },
      }}
    >
      <Head>
      <title className="font-bold text-2xl font-Smooch">Account verification</title>
    </Head>
      <Text className="font-normal text-xl">Click the link to verify your account:</Text>
      <Link href="https://example.com">Example</Link>
    </Tailwind>
  );
}