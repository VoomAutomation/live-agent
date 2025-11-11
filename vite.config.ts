import { defineConfig } from 'vite'
import { resolve } from "node:path"
import react from '@vitejs/plugin-react'
import dts from "vite-plugin-dts"
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isLibBuild = mode === 'lib'

  if (isLibBuild) {
    return {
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
    }
  } else {
    return {
      plugins: [
        tailwindcss(),
        react(),
      ],
      resolve: {
        alias: {
          "@": resolve(__dirname, "./src"),
          "@live-agent": command === 'serve' ? resolve(__dirname, "./lib") : resolve(__dirname, "./dist/esm"),
        },
      },
      define: {
        global: 'globalThis',
      },
      optimizeDeps: {
        include: [
          'react', 'react-dom', 'three', '@react-three/fiber',
          '@radix-ui/react-avatar', '@ricky0123/vad-react',
        ],
      },
      build: {
        sourcemap: true,
        copyPublicDir: true,
        outDir: "src/dist",
        minify: 'esbuild',
        rollupOptions: {
          external: [],
          output: {
            manualChunks: {
              lib: ['@live-agent'],
              vendor: ['react', 'react-dom'],
            },
          },
        },
        esbuild: {
          jsxInject: `import React from 'react'`,
        },
      },
      ...(command === 'serve' && {
        server: {
          port: 3000,
        },
      }),
    }
  }
})
