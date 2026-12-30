/**
 * @file verify that rules do not crash when given arbitrary source text.
 */
import { fc, test } from '@fast-check/vitest';
import { Linter } from 'eslint';
import path from 'node:path';
import rxjsX from '../../src/index';
import { fixturesDir, getLanguageOptions } from '../rule-tester';

const fuzzFilename = path.join(fixturesDir, 'file.ts');
const allRules = Object.fromEntries(
  Object.keys(rxjsX.rules).map((rule) => [`rxjs-x/${rule}`, 'error'] as const),
);

const linter = new Linter();

const linterConfig = {
  files: ['**/*.ts'],
  plugins: { 'rxjs-x': rxjsX },
  rules: allRules,
  languageOptions: getLanguageOptions(),
};

test.prop([
  fc.string(),
])('rules do not throw on arbitrary ASCII text', code => {
  linter.verify(code, linterConfig, fuzzFilename);
});

test.prop([
  fc.string({ unit: 'grapheme' }),
])('rules do not throw on arbitrary Unicode text', code => {
  linter.verify(code, linterConfig, fuzzFilename);
});
