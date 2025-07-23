// @ts-check

import tseslint from "typescript-eslint";
import rootConfig from "../eslint.config.mjs";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default tseslint.config(...rootConfig, {
  rules: {
    "no-console": "off",
  },
});
