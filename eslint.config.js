import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node, // Menggunakan globals.node, bukan browser
      },
    },
    rules: {
      "no-console": "off", // Penting agar kamu bisa log "Server berjalan pada..."
      "consistent-return": "off",
      "no-unused-vars": "warn",
    },
  },
];
