import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { federation } from "@module-federation/vite";
import { fileURLToPath, URL } from 'node:url';

const isProd = "production";

export default defineConfig({
  base: isProd ? 'https://dlander.com/' : '/',
  plugins: [
    react(),
    federation({
      name: "appB",
      filename: "remotes/remoteEntry.js",
      exposes: {
        "./RemoteApp": "./src/App.jsx",
        './toggleReducer': './src/redux/features/modal/toggleSlice.ts',
      },
      shared: {
        react: { singleton: true, requiredVersion: false },
        "react-dom": { singleton: true, requiredVersion: false },
        "react-router-dom": { singleton: true, requiredVersion: false },
        'react-redux': { singleton: true, requiredVersion: false },
        '@reduxjs/toolkit': { singleton: true, requiredVersion: false },
      },
    }),
  ],
  server: {
    port: 5174,
    host: true,
    cors: {
      origin: 'dlander.com',
      credentials: true,
    },
    headers: { "Access-Control-Allow-Origin": "*" },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
