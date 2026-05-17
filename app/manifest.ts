import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ihsan Bilhaq Portfolio",
    short_name: "Ihsan",
    description: "STEM Teacher & Web Developer Portfolio",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B0E",
    theme_color: "#3b82f6",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
