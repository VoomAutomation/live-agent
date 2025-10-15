import { defineConfig } from 'vite'
import { resolve } from "node:path"
import react from '@vitejs/plugin-react'
import dts from "vite-plugin-dts"
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    dts({
      insertTypesEntry: true,
      outDir: "dist/types",
      copyDtsFiles: true,
      include: ["lib"],
      tsconfigPath: "./tsconfig-build.json",
    })
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "@live-agent": resolve(__dirname, "./lib"),
    },
  },
  build: {
    sourcemap: true,
    copyPublicDir: false,
    lib: {
      entry: resolve(__dirname, "lib/index.ts"),
      name: "LiveAgent",
      fileName: (format, entryName) => `${entryName}.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-dom", 'react/jsx-runtime'],
      output: [
        {
          format: "es",
          dir: "dist/esm",
          preserveModules: true,
          preserveModulesRoot: "lib",
          entryFileNames: "[name].js",
        },
      ],
    },
  }
})
