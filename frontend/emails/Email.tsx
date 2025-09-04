import { Head, Link, pixelBasedPreset, Tailwind, Text } from "@react-email/components";
import * as React from "react";

export default function Email({code} :{code:string}) {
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
      <Text className="font-normal text-xl">take the code to verify your account:</Text>
      <Text className="text-lg font-normal font-Smooch">this is the code :{code}</Text>
      <Text className="text-lg font-normal font-Smooch">the code expiration is after 10 minutes.</Text>
    </Tailwind>
  );
}