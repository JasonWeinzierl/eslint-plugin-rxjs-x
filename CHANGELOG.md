# Changelog

<!-- markdownlint-disable MD004 MD012 -->

[npm history](https://www.npmjs.com/package/eslint-plugin-rxjs-x?activeTab=versions)

## [1.0.8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/compare/v1.0.7...v1.0.8) (2026-12-09)


### Fixes

* **just:** only autofix when safe ([#577](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/577)) ([60e6ebb](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/60e6ebb07a1a6e06ebcbaaf6e6a4c0d301a293db))
* **no-internal:** downgrade to suggestion ([#576](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/576)) ([09c9dc7](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/09c9dc7244091e80b2d40e3edef4267424af395d))

## [1.0.7](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/compare/v1.0.6...v1.0.7) (2026-11-23)


### Fixes

* **no-misused-observables:** check contextual type ([#565](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/565)) ([6fe7b58](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/6fe7b58e9fd846ae29b837b07da87cea3aa5f54d))
* **no-misused-observables:** check rest parameters ([#564](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/564)) ([f90c930](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f90c930a754cb8139acaef292b4cc4e45d6a2269))
* **no-misused-observables:** factor Observable-returning function overload signatures ([#563](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/563)) ([304c126](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/304c126e6ad9ee4422ac2c908f6d610c1d8bc444))
* **no-misused-observables:** handle a return outside of any function ([#566](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/566)) ([83eb961](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/83eb961c2df4a42d6393f31f6c230e50339ac54b))
* **no-misused-observables:** skip argument checks for calls without arguments ([#567](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/567)) ([f6aca34](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f6aca342c5909287849c36ead3bb4a7fb0649885))

## [1.0.6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/compare/v1.0.5...v1.0.6) (2026-08-25)


### Fixes

* **finnish:** skip all function-valued names when functions are disabled ([#528](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/528)) ([117c0d6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/117c0d6889ea9da0e94650cd4ec71a56a0dee8de))

## [1.0.5](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/compare/v1.0.4...v1.0.5) (2026-08-21)


### Fixes

* **finnish:** skip function-valued variables when functions are disabled ([#524](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/issues/524)) ([4492768](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4492768c1fd55d200baa4b6e116fb4b37a445a4b))

## v1.0.4 (2026-07-28)

### Fixes

- **no-sharereplay-before-takeuntil**: require strings in the `takeUntilAlias` option ([#487](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/487)) ([3c9853b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/3c9853b658b5cace6e4ccaa1105ce2cc6c52fbb0))

## v1.0.3 (2026-07-21)

### Fixes

- **no-unnecessary-collection**: spread array literals false-positive ([485](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/485)) ([8cce71a](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/8cce71afcb8a53afd2e65f454e2d810b6f4bff5e))

## v1.0.2 (2026-03-30)

### Fixes

- Support TypeScript 6 ([#413](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/413)) ([95fdcac](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/95fdcac66fdba7ba1e11c2d406311ea25ae36c0a))
  - Bump dependency `typescript-eslint` to ^8.58.0
  - Bump dependency `ts-api-utils` to ^2.5.0

## v1.0.1 (2026-03-20)

### Fixes

- **no-exposed-subjects**: check implicit returns ([#381](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/381)) ([6771385](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/6771385c85aa8fdb4fcf986f5ab819e233ec1aac))

## v1.0.0 (2026-02-16)

### Breaking Changes

- ESLint v10 is required ([#361](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/361)) ([1602ca6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/1602ca64d55209fa5e70bf7eb7ce69c6e8cb7347))
  - For older versions of ESLint, see [`v0.9.x`](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/tree/0.9.x?tab=readme-ov-file#eslint-plugin-rxjs-x)
- Node.js ^20.19.0 || ^22.13.0 || >=24 is required; Node.js v18 is no longer supported ([#358](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/358)) ([f439324](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f439324931ad1044720c76d5b20925ef9b6164f4))
- ESM is required; CommonJS is no longer supported ([#359](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/359)) ([216c1f8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/216c1f80b434d7bcf86381e550e324615544338e))
- **no-tap**: rule removed ([#348](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/348)) ([ea48db1](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ea48db1939c749d36747d680c3caab70f679cc41))
- **macro**: rule removed ([#349](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/349)) ([cbc4090](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/cbc409095143a8de089750e638a5c79d31b587a5))
- **no-compat**: rule removed ([#350](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/350)) ([f914b96](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f914b96a994d4cd645791fd4255a13b29b9ebec1))
- **no-ignored-observable**: rule removed; use `no-floating-observables` instead ([#351](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/351)) ([484f8b6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/484f8b6e51eeac0969cc4a7ea1366efc04098c3b))
- **recommended-legacy**: config removed ([#363](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/363)) ([ce0d2b2](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ce0d2b2a22b4c49ed711c262a2e721aab29686aa))

### Chores

- `@typescript-eslint/utils` ^8.56.0 is required ([#361](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/361)) ([1602ca6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/1602ca64d55209fa5e70bf7eb7ce69c6e8cb7347))
- `@typescript-eslint/scope-manager` is no longer a direct dependency ([#379](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/379)) ([3fb7eb6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/3fb7eb6d4bcdf6e790ff83a25bffa2dd504ec81f))
  - **no-ignored-takewhile-value**: changed to only check within `pipe()`
- `common-tags` is no longer a direct dependency ([#378](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/378)) ([29d747c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/29d747c6e68a270aa8e4aeb95d36b7369d6a649a))
- `decamelize` ^6.0.1 is required ([#378](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/378)) ([29d747c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/29d747c6e68a270aa8e4aeb95d36b7369d6a649a))
- `ts-api-utils` ^2.4.0 is required ([#378](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/378)) ([29d747c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/29d747c6e68a270aa8e4aeb95d36b7369d6a649a))
- `tslib` is no longer a direct dependency ([#380](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/380)) ([4a175b1](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4a175b15c14836493a751b4307845a9e720ceaa6))

### Summarized Changes from `eslint-plugin-rxjs`

Since this is the first non-v0 release, the following re-states relevant pre-release changes after forking `eslint-plugin-rxjs`:

#### Breaking Changes

- The ESLint plugin namespace for this fork is `rxjs-x`
- TypeScript >=4.8.4 <6.0.0 is required
- `rxjs` ^7.2.0 is the minimum supported version of RxJS

#### Plugin Features and Fixes

- :sparkles: New **strict** configuration :sparkles: ([#41](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/41)) ([f2bf3fa](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f2bf3fadcbe72dfec5c69db8ec683dc2b7a62a2a))
- Enable four more rules in the **recommended** configuration ([#56](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/56)) ([ada5d55](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ada5d55ef29aa07ece11a72a0322dc58c686498a))
  - `no-topromise`
  - `prefer-observer`
  - `prefer-root-operators`
  - `throw-error`
- Add compatibility with eslint's `defineConfig()` ([#283](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/283)) ([ea87c86](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ea87c86d6b0b020d2eb2818f126f208556950543))
- Support `plugin.meta.namespace` ([#308](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/308)) ([ac9cdd0](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ac9cdd0e052187c7b6a5f737b1597d925e91c797))

#### Rule Features and Fixes

- **ban-observables**: no changes
- **ban-operators**:
  - Improve type-checking of banned operators; report error at usage instead of at `import` statement ([#25](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/25)) ([994ff25](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/994ff25391cc4efbb2f2cfa99c323c7280e9d1b5))
- **finnish**:
  - Implicit returns are properly checked ([#185](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/185)) ([b69756e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/b69756e8fc3c27de4e0cc6e244d179a90075601a))
  - Don't require `$` for `forkJoin` and `combineLatest` overloads that take object expressions as input ([#212](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/212)) ([ee9ec8e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ee9ec8e57ee32d702c6ff44f2b4750110f845182))
  - Fix `strict` option ignoring the `names` and `types` options ([#323](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/323)) ([2cd99fc](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/2cd99fc72b37e83ac1f3bc235ea272243fb5e097))
  - Fix `strict` ignoring some variables, parameters, and properties ([#324](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/324)) ([434d48d](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/434d48df3dccfe919695b499c52be33c7e033534))
  - Smarter object literal handling ([#340](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/340)) ([caf4ea9](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/caf4ea9c8846eb7e676249ba7a950c9cd32693d5))
  - Fix `types` option not working for type aliases ([#356](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/356)) ([4b26f1f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4b26f1f6c1a23eb985244c5e44daa8b335109add))
  - Enforce Finnish on abstract methods, parameters, and properties ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
  - Do not enforce naming of `override` methods and properties ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
- **just**: no changes
- **no-async-subscribe**:
  - Report `async` `next` property on observer objects ([#214](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/214)) ([f3ab04d](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f3ab04d5d1648d076abc8af40f68befc082f45ae))
- **no-connectable**: no changes
- **no-create**:
  - `Subject.create` is now forbidden too ([#342](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/342)) ([36b14f8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/36b14f884f4614fd63d4caa916974707246522ff))
- **no-cyclic-action**: no changes
- **no-explicit-generics**:
  - Don't incorrectly flag union types ([#210](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/210)) ([5662966](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/5662966caeb655354fceabef0f080aeebf7de4d9))
  - Resolve false positives with aliased unions ([#321](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/321)) ([0d6d241](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/0d6d24139a5b9c06b3b148f56ff04781ccc14c45))
- **no-exposed-subjects**: no changes
- **no-finnish**:
  - Implicit returns are properly checked ([#185](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/185)) ([b69756e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/b69756e8fc3c27de4e0cc6e244d179a90075601a))
- **no-floating-observables**:
  - :sparkles: New rule :sparkles:
  - Replaces and improves upon `no-ignored-observable`. Adds `ignoreVoid` option which defaults to `true`. ([#55](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/55)) ([1268dc8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/1268dc86741a37a71d5b1994b8702a8c3874db4d))
- **no-ignored-default-value**:
  - :sparkles: New rule :sparkles:
  - Enforces use of `defaultValue` to prevent `EmptyError` ([#15](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/15)) ([9bd896e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/9bd896e0acb87cce2931ecda8b683fb5e9a8837c))
- **no-ignored-error**:
  - Fix observer objects not getting checked for `error` property ([#27](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/27)) ([46e105f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/46e105fde371a2013713f5e141b2c67ab039bd07))
- **no-ignored-notifier**: no changes
- **no-ignored-replay-buffer**:
  - Check config `bufferSize` ([#12](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/12)) ([ef2f886](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ef2f8866684ed6f918eb8c465e90a1de8982186a))
- **no-ignored-subscribe**: no changes
- **no-ignored-subscription**:
  - Ignore for operators like `takeUntil` and `first` ([#187](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/187)) ([782f823](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/782f8237d67ced2d478ba9351a04d049948ae04a))
- **no-ignored-takewhile-value**:
  - Only checks within `pipe()`
- **no-implicit-any-catch**:
  - Fix `typeAnnotation` bug breaking linting
  - Default to allow explicit `any` ([#42](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/42)) ([93ef8e8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/93ef8e8c7a0d3d93142e901dabb17db78a84a2cd))
  - Proper parenthesis for two-param `catchError` ([#230](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/230)) ([ea0f36a](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ea0f36ab050daa7511cd16db1b07aa0bc314e7c4))
  - Stop automatically adding `unknown` ([#336](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/336)) ([c4c8715](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c4c87158c0206ee27812c4b798a4b09fea23f407))
  - Option to allow explicit `Error` ([#344](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/344)) ([0c4a808](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/0c4a80835a0b083fd722cded656a6b45ff5b28ed))
- **no-index**: no changes
- **no-internal**: no changes
- **no-misused-observables**:
  - :sparkles: New Rule :sparkles:
  - Similar to `@typescript-eslint/no-misused-promises`
- **no-nested-subscribe**: no changes
- **no-redundant-notify**:
  - Also catch `unsubscribe` ([#113](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/113)) ([d42dd58](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/d42dd58bbc6095c1c6a11b3f413e260b091146a4))
- **no-sharereplay-before-takeuntil**:
  - :sparkles: New Rule :sparkles:
  - Forbids putting `shareReplay` with `refCount: false` before `takeUntil` ([#241](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/241)) ([dafc378](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/dafc37854ab2ae16b9de7c545d69581256e12793))
- **no-sharereplay**: no changes
- **no-subclass**: no changes
- **no-subject-unsubscribe**:
  - Document behavior that bans passing subjects to `Subscription`'s `add` method ([#112](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/112)) ([3ca435b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/3ca435b1f8e70677f0d5d818892ed508189b694a))
- **no-subject-value**: no changes
- **no-subscribe-handlers**: no changes
- **no-subscribe-in-pipe**:
  - :sparkles: New Rule :sparkles:
  - Forbid calling `subscribe` within `pipe` ([#59](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/59)) ([26fe38b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/26fe38b38af9dcacc9f5c8d4c5db2c4c2c4480f9))
- **no-topromise**:
  - Suggest `lastValueFrom` or `firstValueFrom` ([#38](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/38)) ([cec2d60](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/cec2d604931a2862aff38a3d4354dea8a7b66ada))
  - Suggest `lastValueFrom(..., { defaultValue: undefined })` ([#184](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/184)) ([940ee0c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/940ee0cbfbe1ff1a94b22e8abf405993a14258b1))
- **no-unbound-methods**:
  - Ignore certain types, defaulting to Angular's `Signal` ([#211](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/211)) ([087bf3c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/087bf3cd351fe5cc849c6831a2e0ea0473706177))
- **no-unnecessary-collection**:
  - :sparkles: New Rule :sparkles:
  - Forbid unnecessary passing a single observable to functions expecting multiple, like `combineLatest` or `forkJoin` ([#281](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/281)) ([61abe24](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/61abe24d1e3e3cd40f60d36433ff1541d3b4af59))
- **no-unsafe-catch**: no changes
- **no-unsafe-first**: no changes
- **no-unsafe-subject-next**: no changes
- **no-unsafe-switchmap**:
  - Fix `observable` option ignored when `disallow` and `allow` are both null ([#355](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/355)) ([2f683e4](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/2f683e470e63ced47c32406d6d2dc3e6a6be0031))
- **no-unsafe-takeuntil**: no changes
- **prefer-observer**:
  - Enhanced suggestion message ([#322](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/322)) ([105933c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/105933c588c3299355b0eb626c148e40bc9ed19f))
- **prefer-root-operators**:
  - :sparkles: New Rule :sparkles:
  - For migrating from `rxjs/operators` to `rxjs` ([#34](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/34)) ([e3b8090](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/e3b8090a6f2ad346ddeaedb9f5d46543c497f323))
- **suffix-subjects**:
  - Don't require `Subject` suffix for `forkJoin` and `combineLatest` overloads that take object expressions as input ([#212](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/212)) ([ee9ec8e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ee9ec8e57ee32d702c6ff44f2b4750110f845182))
  - Smarter object literal handling ([#364](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/364)) ([592918f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/592918ff38d181a149b6382a5b5928f495e171a3))
  - Do not enforce naming of `override` properties ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
  - Enforce suffix on abstract properties and abstract method parameters ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
- **throw-error**:
  - Stop linting regular `throw` statements ([#22](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/22)) ([02fdffd](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/02fdffde6b9376621b902d2ebbae4fb8080d29f1))
  - Report subjects throwing non-Errors ([#215](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/215)) ([eb979fb](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/eb979fb9f533e65e0f540af7e986ba4a2fea3fd4))
  - Suggest wrapping strings in `Error` ([#343](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/343)) ([4da1f4c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4da1f4c3849dfd26e3c01457747c41fa23cfbeb4))

#### Documentation

- Add `requiresTypeChecking` to `meta.docs` of relevant rules
- Add options documentation to rule docs ([#6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/6)) ([ee705d2](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ee705d23efe7c779bfabb855e82130c664ba35c4))
- Add complete documentation on when _not_ to use each rule ([#91](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/91)) ([f4b16eb](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f4b16eb1f4461b3f36eb7c40cadf99d8b60cebf3))
- The URL for each rule now aligns with the installed version of this plugin, instead of latest main ([bf70419](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/bf704199497eafb7d8e8fe44149489a9b2e88e05))
- The `docs` folder of Markdown documentation is no longer published to npm ([#186](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/186)) ([cd82f47](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/cd82f474649adcc10cd4f506b88df5b7eebd6d2a))

#### Chores

- Switch from mocha to vitest
- The following are no longer direct dependencies:
  - `eslint-etc`
  - `requireindex`
  - `tsutils`
  - `tsutils-etc`
- Add OpenSSF Scorecard scanning ([#334](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/334)) ([fa8a55c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/fa8a55ceb8e0647fedebf616266b7e3244309e19))
- Add an AGENTS.md to improve LLM behavior in this repository ([d094b12](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/d094b123d81f3ecd74fc1fad11df42526341abe2))
- Specify a `name` for every rule test ([#357](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/357)) ([edef78e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/edef78ef828094428b3ea36d34740046f9198843))

---

## v0.9.5 (2026-02-16)

No functional changes.

### Chores

- Upper bound on peer dependencies ([#375](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/375)) ([0b76de0](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/0b76de0b5f453b797d08ea6a434dfb83d4fb7efb))
  - `rxjs` ^7.2.0 (previously was >=7.2.0)
  - `typescript` >=4.8.4 <6.0.0 (previously was >=4.8.4)

## v0.9.4 (2026-02-13)

### Fixes

- **suffix-subjects**: smarter object literal handling ([#364](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/364)) ([592918f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/592918ff38d181a149b6382a5b5928f495e171a3))
- **finnish**: do not enforce naming of `override` methods and properties ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
- **suffix-subjects**: do not enforce naming of `override` properties ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
- **finnish**: enforce Finnish on abstract methods, parameters, and properties ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))
- **suffix-subjects**: enforce suffix on abstract properties and abstract method parameters ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))

### Documentation

- suggest enabling `noImplicitOverride` in your `tsconfig.json` ([#365](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/365)) ([4f9a6ee](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4f9a6ee986c8d833a676f5ab9b37707b113591e8))

## v0.9.3 (2026-02-12)

### Fixes

- **no-unsafe-switchmap**: fix `observable` option ignored when `disallow` and `allow` are both null ([#355](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/355)) ([2f683e4](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/2f683e470e63ced47c32406d6d2dc3e6a6be0031))
- **no-unbound-methods**: fix `allowTypes` option not working for type aliases (e.g. Angular `Signal`) ([#356](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/356)) ([4b26f1f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4b26f1f6c1a23eb985244c5e44daa8b335109add))
- **finnish**: fix `types` option not working for type aliases ([#356](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/356)) ([4b26f1f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4b26f1f6c1a23eb985244c5e44daa8b335109add))

### Chores

- specify a `name` for every rule test ([#357](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/357)) ([edef78e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/edef78ef828094428b3ea36d34740046f9198843))

## v0.9.2 (2026-02-11)

### Features

- **no-create**: forbid `Subject.create` too ([#342](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/342)) ([36b14f8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/36b14f884f4614fd63d4caa916974707246522ff))
- **throw-error**: suggest wrapping strings in `Error` ([#343](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/343)) ([4da1f4c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/4da1f4c3849dfd26e3c01457747c41fa23cfbeb4))
- **no-implicit-any-catch**: option to allow explicit `Error` ([#344](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/344)) ([0c4a808](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/0c4a80835a0b083fd722cded656a6b45ff5b28ed))

## v0.9.1 (2026-02-03)

### Fixes

- **finnish**: smarter object literal handling ([#340](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/340)) ([caf4ea9](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/caf4ea9c8846eb7e676249ba7a950c9cd32693d5))

## v0.9.0 (2026-02-01)

This is the last major version before v1.

### Features

- **recommended-legacy**: add eslintrc-compatible configuration ([#329](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/329)) ([c30ce9b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c30ce9b435d643db201f233617e52e7032d6ab3c))
  - will be removed in v1; migrate to flat config
- **no-ignored-observable**: rule re–implemented for backward compatibility ([#329](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/329)) ([c30ce9b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c30ce9b435d643db201f233617e52e7032d6ab3c))
  - will be removed in v1; prefer `no-floating-observables`

### Fixes

- **finnish**: fix "strict" ignoring some variables, parameters, and properties ([#324](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/324)) ([434d48d](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/434d48df3dccfe919695b499c52be33c7e033534))
  - Note: this may cause `finnish` to detect a lot more violations than previous versions; submit an issue in GitHub if you believe a violation is a false positive
- **finnish**: fix "strict" ignoring the "names" and "types" options ([#323](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/323)) ([2cd99fc](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/2cd99fc72b37e83ac1f3bc235ea272243fb5e097))
- **no-misused-observables**: detect void return properties implemented as methods ([#324](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/324)) ([434d48d](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/434d48df3dccfe919695b499c52be33c7e033534))
- **no-misused-observables**: expand property constituents ([#326](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/326)) ([2e9e8ec](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/2e9e8ec284a0a373279830b046880d6d195b0129))
- **no-implicit-any-catch**: stop automatically adding `unknown` ([#336](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/336)) ([c4c8715](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c4c87158c0206ee27812c4b798a4b09fea23f407))
- typescript-eslint ^8.32.0 is required ([#327](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/327)) ([746081e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/746081e97b004f7cd15ed3be19f74133f4d5630c))
- ts-api-utils ^2.1.0 is required ([#327](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/327)) ([746081e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/746081e97b004f7cd15ed3be19f74133f4d5630c))

### Chores

- added OpenSSF Scorecard scanning ([#334](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/334)) ([fa8a55c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/fa8a55ceb8e0647fedebf616266b7e3244309e19))
- added an AGENTS.md to improve LLM behavior in this repository

## v0.8.5 (2026-01-30)

### Fixes

- **no-explicit-generics**: resolve false positives with aliased unions ([#321](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/321)) ([0d6d241](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/0d6d24139a5b9c06b3b148f56ff04781ccc14c45))
- **prefer-observer**: separate suggest message ([#322](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/322)) ([105933c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/105933c588c3299355b0eb626c148e40bc9ed19f))

## v0.8.4 (2025-12-19)

### Features

- Support `plugin.meta.namespace` ([#308](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/308)) ([ac9cdd0](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ac9cdd0e052187c7b6a5f737b1597d925e91c797))

## v0.8.3 (2025-11-25)

### Features

- **no-sharereplay-before-takeuntil**: add takeUntilAlias option ([#294](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/294)) ([7c3d53a](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/7c3d53a5018c45fa4397a8129b861bc512508883))

## v0.8.2 (2025-11-04)

### Fixes

- **no-unnecessary-collection**: fix spread element being incorrectly flagged. ([#289](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/289)) ([754b932](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/754b93264c44892e230d57e6f4932da7c2ac7f59))

## v0.8.1 (2025-11-03)

### Features

- **no-sharereplay-before-takeuntil**: new rule to forbid putting `shareReplay` with `refCount: false` before `takeUntil`. ([#241](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/241)) ([dafc378](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/dafc37854ab2ae16b9de7c545d69581256e12793))
- **no-unnecessary-collection**: new rule to forbid unnecessary passing a single observable to functions expecting multiple, like `combineLatest` or `forkJoin`. ([#281](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/281)) ([61abe24](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/61abe24d1e3e3cd40f60d36433ff1541d3b4af59))
- **no-sharereplay-before-takeuntil** and **no-unnecessary-collection** added to strict config.

## v0.8.0 (2025-11-02)

### Fixes

- Add compatibility with eslint's `defineConfig()` ([#283](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/283)) ([ea87c86](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ea87c86d6b0b020d2eb2818f126f208556950543))
- README has been updated with a more detailed migration guide.

## v0.7.7 (2025-07-07)

### Features

- **no-misused-observables**: improve report location for functions: reports their return type or the function head ([#238](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/238)) ([8e06ed9](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/8e06ed97b683c40e93260fc0fef795e8443e2958))

### Fixes

- **no-misused-observables**: false positive for JSX attributes ([#239](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/239)) ([636c922](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/636c922668ccd4cd7add9e4a2fd2e437268318a9))
- **no-misused-observables**: don't report on static accessor properties ([#240](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/240)) ([eee86ce](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/eee86cef74c5a279aa1039c5f93d849775169cde))
- **no-misused-observables**: allow Observable-returning functions for union types ([#236](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/236)) ([93c6dab](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/93c6dabcea81ea6e579c62fcd9ad5dceecef8d57))

## v0.7.6 (2025-06-16)

### Fixes

- **no-implicit-any-catch**: proper parenthesis for two-param `catchError` ([#230](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/230)) ([ea0f36a](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ea0f36ab050daa7511cd16db1b07aa0bc314e7c4))

## v0.7.5 (2025-06-05)

### Features

- **no-unbound-methods**: ignore certain types, defaulting to Angular's Signal ([#211](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/211)) ([087bf3c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/087bf3cd351fe5cc849c6831a2e0ea0473706177))
- **throw-error**: report subjects throwing non-Errors ([#215](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/215)) ([eb979fb](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/eb979fb9f533e65e0f540af7e986ba4a2fea3fd4))

### Fixes

- **no-async-subscribe**: report async next property on observer objects ([#214](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/214)) ([f3ab04d](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f3ab04d5d1648d076abc8af40f68befc082f45ae))

## v0.7.4 (2025-05-27)

### Fixes

- **no-explicit-generics**: don't incorrectly flag union types ([#210](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/210)) ([5662966](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/5662966caeb655354fceabef0f080aeebf7de4d9))
- **finnish**: don't require `$` for `forkJoin` and `combineLatest` overloads that take object expressions as input ([#212](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/212)) ([ee9ec8e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ee9ec8e57ee32d702c6ff44f2b4750110f845182))
- **suffix-subjects**: don't require `Subject` suffix for `forkJoin` and `combineLatest` overloads that take object expressions as input ([#212](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/212)) ([ee9ec8e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ee9ec8e57ee32d702c6ff44f2b4750110f845182))

## v0.7.3 (2025-05-25)

### Features

- **no-ignored-subscription**: ignore for certain operators ([#187](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/187)) ([782f823](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/782f8237d67ced2d478ba9351a04d049948ae04a))

## v0.7.2 (2025-04-18)

### Fixes

- Functions and methods with implicit return types will now be properly checked by `finnish`, `no-finnish`, and `no-misused-observables`. ([#185](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/185)) ([b69756e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/b69756e8fc3c27de4e0cc6e244d179a90075601a))

### Chores

- The `docs` folder of Markdown documentation is no longer published to npm. ([#186](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/186)) ([cd82f47](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/cd82f474649adcc10cd4f506b88df5b7eebd6d2a))

## v0.7.1 (2025-04-16)

### Features

- **no-topromise**: suggest `lastValueFrom(..., { defaultValue: undefined })`. ([#184](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/184)) ([940ee0c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/940ee0cbfbe1ff1a94b22e8abf405993a14258b1))

## v0.7.0 (2025-03-12)

### Breaking Changes

- typescript-eslint ^8.19.0 is required ([#135](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/135)) ([e5e4f7c](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/e5e4f7c4be7fbae1a5c7e7fd2f32e1f9b589dc2f))
- Bump ts-api-utils to ^2.

### Features

- The URL for each rule now aligns with the installed version of this plugin, instead of latest main. ([bf70419](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/bf704199497eafb7d8e8fe44149489a9b2e88e05))

## v0.6.2 (2025-01-08)

### Features

- **no-redundant-notify**: also catch `unsubscribe`. ([#113](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/113)) ([d42dd58](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/d42dd58bbc6095c1c6a11b3f413e260b091146a4))

### Documentation

- add complete documentation on when _not_ to use each rule. ([#91](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/91)) ([f4b16eb](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f4b16eb1f4461b3f36eb7c40cadf99d8b60cebf3))
- **no-subject-unsubscribe**: document behavior that bans passing subjects to `Subscription`'s `add` method. ([#112](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/112)) ([3ca435b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/3ca435b1f8e70677f0d5d818892ed508189b694a))

## v0.6.1 (2024-12-06)

### Features

- **no-explicit-generics**: removed from `strict` configuration due to known issue. ([#78](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/78)) ([c97c29f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c97c29fd8ab6c363eb1b7c62360d69fc6f8e0c97))

## v0.6.0 (2024-12-04)

### Breaking Changes

- **no-subscribe-in-pipe**: added to recommended and strict configurations. ([#59](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/59)) ([26fe38b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/26fe38b38af9dcacc9f5c8d4c5db2c4c2c4480f9))
- TypeScript >= 4.8.4 is required ([#68](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/68)) ([7e412aa](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/7e412aa08f93d303c664b22d09360c48d53513fc))

### Features

- **no-subscribe-in-pipe**: new rule to forbid calling `subscribe` within `pipe`. ([#59](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/59)) ([26fe38b](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/26fe38b38af9dcacc9f5c8d4c5db2c4c2c4480f9))

## v0.5.1 (2024-12-03)

### Features

- **no-misused-observables**: new rule similar to `@typescript-eslint/no-misused-promises`. ([#58](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/58)) ([41c7be8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/41c7be8976b3941b4a9f3e9bb4aa6105978509b6))
  - enabled in the strict configuration.
- add `name` to each configuration. ([#75](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/75)) ([c3b3b33](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c3b3b33e42235936ad2b6e49231c579088acc52c))

## v0.5.0 (2024-11-28)

### Breaking Changes

- **no-ignored-observable**: rule removed. Use `no-floating-observables` instead. ([#55](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/55)) ([1268dc8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/1268dc86741a37a71d5b1994b8702a8c3874db4d))
- RxJS ^7.2.0 is required ([#56](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/56)) ([ada5d55](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ada5d55ef29aa07ece11a72a0322dc58c686498a))

### Features

- **no-floating-observables**: new rule which replaces and improves upon `no-ignored-observable`. Adds `ignoreVoid` option which defaults to `true`. ([#55](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/55)) ([1268dc8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/1268dc86741a37a71d5b1994b8702a8c3874db4d))
- Enabled four more rules in the recommended configuration. ([#56](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/56)) ([ada5d55](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ada5d55ef29aa07ece11a72a0322dc58c686498a))
  - `no-topromise`
  - `prefer-observer`
  - `prefer-root-operators`
  - `throw-error`

## v0.4.1 (2024-11-26)

First (pre)release with provenance.

## v0.4.0 (2024-11-24)

### Breaking Changes

- **no-implicit-any-catch**: default to allow explicit `any` ([#42](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/42)) ([93ef8e8](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/93ef8e8c7a0d3d93142e901dabb17db78a84a2cd))

### Features

- add a strict configuration: ([#41](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/41)) ([f2bf3fa](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/f2bf3fadcbe72dfec5c69db8ec683dc2b7a62a2a))

## v0.3.2 (2024-11-21)

### Features

- **prefer-root-operators**: new rule for migrating from `rxjs/operators` to `rxjs` ([#34](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/34)) ([e3b8090](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/e3b8090a6f2ad346ddeaedb9f5d46543c497f323))
- **no-topromise**: suggest `lastValueFrom` or `firstValueFrom` ([#38](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/38)) ([cec2d60](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/cec2d604931a2862aff38a3d4354dea8a7b66ada))

### Chores

- **no-compat**: deprecated ([#32](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/32)) ([05862a3](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/05862a334ea6e7139fa8f809a6da0c008d4af2e6))

## v0.3.1 (2024-11-16)

### Bug Fixes

- **no-ignored-error**: fix observer objects not getting checked for `error` property ([#27](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/27)) ([46e105f](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/46e105fde371a2013713f5e141b2c67ab039bd07))

## v0.3.0 (2024-11-15)

### Breaking Changes

- **ban-operators**: improve type checking of banned operators, report error at usage instead of in import statement ([#25](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/25)) ([994ff25](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/994ff25391cc4efbb2f2cfa99c323c7280e9d1b5))
- **throw-error**: stop linting regular `throw` statements ([#22](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/22)) ([02fdffd](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/02fdffde6b9376621b902d2ebbae4fb8080d29f1))

### Features

- **no-ignored-default-value**: new rule for enforcing `defaultValue` ([#15](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/15)) ([9bd896e](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/9bd896e0acb87cce2931ecda8b683fb5e9a8837c))

## v0.2.4 (2024-11-09)

### Features

- **macro**: deprecated ([#13](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/13)) ([39be258](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/39be258ad359bd1e79f057302d7ffe12954f9c14))

## v0.2.3 (2024-11-08)

### Bug Fixes

- **no-ignored-replay-buffer**: check config bufferSize ([#12](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/12)) ([ef2f886](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ef2f8866684ed6f918eb8c465e90a1de8982186a))

### Chores

- change `rxjs` to an optional peer dependency ([90b03e6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/90b03e6a01e0357603eb6426638ca43e0f392dca))

## v0.2.2 (2024-11-07)

### Breaking Changes

- TypeScript >=4.7.4 is required

### Bug Fixes

- fix broken imports in ESM configs using TypeScript versions lower than 5.5 ([#11](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/11)) ([1693df0](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/1693df0423acb1eb7cef237620ed31d2ee5520fa))

## v0.2.1 (2024-11-07)

### Chores

- decrease minimum `typescript-eslint` version to ^8.1.0 ([#10](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/10)) ([e7d0d70](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/e7d0d7078b50d1ef72c48318159a80ce481ef73c))

## v0.2.0 (2024-11-05)

### Breaking Changes

- improve CommonJS typing to avoid needing `.default` ([#4](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/4)) ([0b47390](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/0b473900c141403a1eb45e5a44fd2f2b43ebb6d5))

### Documentation

- add options documentation to rule docs ([#6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/6)) ([ee705d2](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/ee705d23efe7c779bfabb855e82130c664ba35c4))

## v0.1.0 (2024-11-04)

### Breaking Changes

- TypeScript >=4.2.0 is required
- `tslib` ^2.1.0 is required

### Chores

- drop dependencies `tsutils` and `tsutils-etc`, add dependency `ts-api-utils` ([#3](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/3)) ([c64f9f6](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/c64f9f6bd810f7d114c9dac9f6ab72df1b2d2e31))

## v0.0.2 (2024-11-01)

### Bug Fixes

- fix wrong types for CommonJS ([#2](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/pull/2)) ([2d330aa](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x/commit/2d330aa943f31bbb7831607c0573b9c8e41d8268))

## v0.0.1 (2024-11-01)

Initial prerelease version.

### Breaking Changes

- `eslint` ^8.57.0 || 9.0.0 is required
- `typescript-eslint` ^8 is required
- Node.js ^18.18.0 || ^20.9.0 || >= 21.1.0 is required

### Bug Fixes

- **no-implicit-any-catch**: fix `typeAnnotation` bug breaking linting.

### Chores

- drop dependency `eslint-etc`
- drop dependency `requireindex`
- add `rxjs` >=7 as peer dependency
- add `requiresTypeChecking` to `meta.docs` of relevant rules
- switch from mocha to vitest
