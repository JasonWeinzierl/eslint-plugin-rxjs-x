import { stripIndent } from 'common-tags';
import { justRule } from '../../src/rules/just';
import { fromFixture } from '../etc';
import { ruleTester } from '../rule-tester';

ruleTester({ types: true }).run('just', justRule, {
  valid: [
    {
      name: 'non-RxJS of',
      code: stripIndent`
        function foo(): void {
          function of(): void {}
          of();
        }

        function bar(of: Function): void {
          of();
        }

        function baz(): void {
          const of = () => {};
          of();
        }
      `,
    },
    {
      name: 'aliased as bar',
      code: stripIndent`
        import { of as bar } from "rxjs";

        const a = bar("a");
      `,
    },
    {
      name: 'aliased as of',
      code: stripIndent`
        import { of as of } from "rxjs";

        const a = of("a");
      `,
    },
    {
      name: 'import under a disable comment',
      code: stripIndent`
        // eslint-disable-next-line
        import { of } from "rxjs";

        const a = of("a");
      `,
    },
    {
      name: 'other RxJS import',
      code: stripIndent`
        import { map } from "rxjs";

        const a = map(x => x);
      `,
    },
    {
      name: 'of imported from another module',
      code: stripIndent`
        import { of } from "./other";

        const a = of(1);
      `,
    },
  ],
  invalid: [
    fromFixture(
      'imported of',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        const a = of("a");
        const b = of("b");
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          const a = just("a");
          const b = just("b");
        `,
      },
    ),
    fromFixture(
      'imported of with non-RxJS of',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        function foo(): void {
          function of(): void {}
          of();
        }

        function bar(of: Function): void {
          of();
        }

        function baz(): void {
          const of = () => {};
          of();
        }
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          function foo(): void {
            function of(): void {}
            of();
          }

          function bar(of: Function): void {
            of();
          }

          function baz(): void {
            const of = () => {};
            of();
          }
        `,
      },
    ),
    fromFixture(
      'shorthand property keeps its key',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        export const factories = { of };
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          export const factories = { of: just };
        `,
      },
    ),
    fromFixture(
      'export specifier keeps its exported name',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        export { of };
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          export { just as of };
        `,
      },
    ),
    fromFixture(
      'aliased export specifier keeps its alias',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        export { of as x };
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          export { just as x };
        `,
      },
    ),
    fromFixture(
      'typeof query on a type-only import',
      stripIndent`
        import { type of } from "rxjs";
                 ~~~~~~~ [forbidden]

        type Of = typeof of;
      `,
      {
        output: stripIndent`
          import { type of as just } from "rxjs";

          type Of = typeof just;
        `,
      },
    ),
    fromFixture(
      'no fix when just is bound at module scope',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        const just = 1;
        const a = of(just);
      `,
    ),
    fromFixture(
      'no fix when just is bound at module scope and of is unused',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        const just = 1;
      `,
    ),
    fromFixture(
      'renamed when just is bound only in a scope that never uses of',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        function f(just: number) { return just; }
        const a = of(1);
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          function f(just: number) { return just; }
          const a = just(1);
        `,
      },
    ),
    fromFixture(
      'imported of among other specifiers',
      stripIndent`
        import { of, map } from "rxjs";
                 ~~ [forbidden]

        const a = of(1).pipe(map(x => x));
      `,
      {
        output: stripIndent`
          import { of as just, map } from "rxjs";

          const a = just(1).pipe(map(x => x));
        `,
      },
    ),
    fromFixture(
      'non-shorthand property value',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        const o = { a: of };
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          const o = { a: just };
        `,
      },
    ),
    fromFixture(
      'no fix when just is bound in the scope of the first usage',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        function f(just: number) { return of(just); }
        const a = of(1);
      `,
    ),
    fromFixture(
      'no fix when just is bound in the scope of the last usage',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        const a = of(1);
        function f(just: number) { return of(just); }
      `,
    ),
    fromFixture(
      'no fix when just is bound in a scope enclosing a usage',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        function f(just: number) { return () => of(just); }
      `,
    ),
    fromFixture(
      'no fix when an undeclared just is referenced after another undeclared name',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        foo();
        const a = of(1);
        const b = just;
      `,
    ),
    fromFixture(
      'no fix when an undeclared just is referenced before another undeclared name',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        const b = just;
        const a = of(1);
        foo();
      `,
    ),
    fromFixture(
      'deliberate limit: no fix when a type named just is declared, although the rename would be safe',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        type just = number;
        const a = of(1);
      `,
    ),
    fromFixture(
      'no fix when of is assigned by an array pattern with a default',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        let x: any;
        [of = 1] = x;
      `,
    ),
    fromFixture(
      'no fix when of is assigned',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        of = 1;
      `,
    ),
    fromFixture(
      'known limit: just from a merged namespace is not detected',
      stripIndent`
        import { of } from "rxjs";
                 ~~ [forbidden]

        export namespace N { export const just = 1; }
        export namespace N { export function f() { return of(1); } }
      `,
      {
        output: stripIndent`
          import { of as just } from "rxjs";

          export namespace N { export const just = 1; }
          export namespace N { export function f() { return just(1); } }
        `,
      },
    ),
  ],
});
