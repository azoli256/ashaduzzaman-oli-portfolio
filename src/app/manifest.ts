import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ashaduzzaman Oli | Digital Project Manager & Web Developer",
    short_name: "Ashaduzzaman Oli",
    description: "Portfolio of Ashaduzzaman Oli, Digital Project Manager and web developer in Dhaka.",
    start_url: "/",
    display: "browser",
    background_color: "#080E1A",
    theme_color: "#080E1A",
    icons: [{ src: "/apple-icon", sizes: "180x180", type: "image/png" }],
  };
}
