import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createHtmlPlugin } from "vite-plugin-html";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    createHtmlPlugin({
      inject: {
        tags: [
          {
            tag: "meta",
            attrs: {
              name: "google-site-verification",
              content: "_8VOWCadKXQSMqsphJ97KyTGXeAU6WuRh7J86u0GEnA",
            },
            injectTo: "head",
          },
        ],
      },
    }),
  ],
});
