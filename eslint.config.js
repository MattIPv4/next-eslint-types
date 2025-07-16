// @ts-check
import tseslint from "typescript-eslint";
import nextPlugin, { configs as nextPluginConfigs } from "@next/eslint-plugin-next";

export default tseslint.config(
  {
    name: "next/core-web-vitals",
    plugins: {
      "@next/next": nextPlugin,
    },
    rules: {
      ...nextPluginConfigs.recommended.rules,
      ...nextPluginConfigs["core-web-vitals"].rules,
    },
  },
);
