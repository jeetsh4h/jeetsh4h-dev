import { type NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ["js", "jsx", "mdx", "ts", "tsx"],
  async headers() {
    return [
      {
        source: "/cv.pdf",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow" },
          {
            key: "Link",
            value: '<https://jeetsh4h.dev/cv.pdf>; rel="canonical"',
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Jeet_Shah_CV.pdf"',
          },
        ],
      },
      {
        source: "/resume.pdf",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow" },
          {
            key: "Link",
            value: '<https://jeetsh4h.dev/resume.pdf>; rel="canonical"',
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Jeet_Shah_Resume.pdf"',
          },
        ],
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    rehypePlugins: [
      [
        "@shikijs/rehype",
        {
          themes: {
            light: "catppuccin-latte",
            dark: "catppuccin-mocha",
          },
          defaultColor: false,
          inline: "tailing-curly-colon",
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
