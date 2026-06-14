import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTypescript,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      ".next-build/**",
      "src/generated/**",
      "tsconfig.tsbuildinfo",
    ],
  },
];

export default config;
