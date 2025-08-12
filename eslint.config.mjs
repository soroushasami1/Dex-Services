import globals from "globals";
import pluginJs from "@eslint/js";

export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: {
        ...globals.browser,
        StatusCodes: "readonly",
        config: "readonly",
        createError: "readonly",
        errors: "readonly"
      },
    },
  },
  pluginJs.configs.recommended,
]