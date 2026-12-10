import type { SiteConfig } from "#shared/seo";

// Project #6 · Image · local: http://localhost:4006
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Collage, GIF & Mockup Desk",
  tagline: "Collages, GIFs and device/screenshot mockups.",
  description: "Collage, GIF & Mockup Desk: Collages, GIFs and device/screenshot mockups. Free tools that run in your browser — your files never leave your device.",
  url: "https://gifdesk.netlify.app",
  theme: { accent: "#ffc727" },
  tools: [
    { slug: "", name: "Collage Maker", description: "Collage Maker. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "instagram-grid-splitter", name: "Instagram Grid Splitter", description: "Instagram Grid Splitter. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "image-stitcher", name: "Image Stitcher", description: "Image Stitcher. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "before-after-slider", name: "Before/After Slider", description: "Before/After Slider. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "image-annotator", name: "Image Annotator", description: "Image Annotator. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "video-to-gif", name: "Video to GIF", description: "Video to GIF. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "gif-maker-and-editor", name: "GIF Maker & Editor", description: "GIF Maker & Editor. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "gif-compressor", name: "GIF Compressor", description: "GIF Compressor. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "gif-to-video", name: "GIF to Video", description: "GIF to Video. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "gif-frame-splitter", name: "GIF Frame Splitter", description: "GIF Frame Splitter. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "screenshot-beautifier", name: "Screenshot Beautifier", description: "Screenshot Beautifier. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "device-mockup", name: "Device Mockup", description: "Device Mockup. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "code-to-image", name: "Code to Image", description: "Code to Image. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "browser-window-frame", name: "Browser Window Frame", description: "Browser Window Frame. Free, private and runs in your browser — nothing is uploaded." },
    { slug: "social-post-mockup", name: "Social Post Mockup", description: "Social Post Mockup. Free, private and runs in your browser — nothing is uploaded." },
  ],
};
