import type { TSESLint as eslint } from '@typescript-eslint/utils';
import { RuleTester } from '@typescript-eslint/rule-tester';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parser as tseslintParser } from 'typescript-eslint';
import * as vitest from 'vitest';

RuleTester.afterAll = vitest.afterAll;
RuleTester.it = vitest.it;
RuleTester.itOnly = vitest.it.only;
RuleTester.itSkip = vitest.it.skip;
RuleTester.describe = vitest.describe;
RuleTester.describeSkip = vitest.describe.skip;

/** Real TypeScript project fixtures directory. */
export const fixturesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');

export const getLanguageOptions = ({ typeScript = true, types = true, jsx = false } = {}) => ({
  parser: typeScript ? tseslintParser : undefined,
  parserOptions: {
    projectService: typeScript && types ? process.env.TYPESCRIPT_ESLINT_EXPERIMENTAL_BACKEND === 'tsgo' ? {
      // Forcibly enable if the env var is set, to avoid silent fallback.
      EXPERIMENTAL_backend: 'tsgo' as const,
      // We can't use allowDefaultProject because it's not supported.
      // https://typescript-eslint.io/blog/native-typescript-backends/#what-doesnt-work-yet
    } : true : undefined,
    tsconfigRootDir: fixturesDir,
    ecmaFeatures: {
      jsx,
    },
  },
} satisfies eslint.FlatConfig.LanguageOptions);

export function ruleTester({ typeScript = true, types = true, jsx = false } = {}) {
  return new RuleTester({
    languageOptions: getLanguageOptions({ typeScript, types, jsx }),
  });
}
