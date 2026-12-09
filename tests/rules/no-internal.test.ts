import { stripIndent } from 'common-tags';
import { noInternalRule } from '../../src/rules/no-internal';
import { fromFixture } from '../etc';
import { ruleTester } from '../rule-tester';

ruleTester({ types: false }).run('no-internal', noInternalRule, {
  valid: [
    {
      name: 'no internal double quote',
      code: stripIndent`
        import { concat } from "rxjs";
        import { map } from "rxjs/operators";
      `,
    },
    {
      name: 'no internal single quote',
      code: stripIndent`
        import { concat } from 'rxjs';
        import { map } from 'rxjs/operators';
      `,
    },
  ],
  invalid: [
    fromFixture(
      'internal double quote',
      stripIndent`
        import { concat } from "rxjs/internal/observable/concat";
                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest 0]
        import { map } from "rxjs/internal/operators/map";
                            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest 1]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { concat } from "rxjs";
              import { map } from "rxjs/internal/operators/map";
            `,
          },
          {
            messageId: 'suggest',
            output: stripIndent`
              import { concat } from "rxjs/internal/observable/concat";
              import { map } from "rxjs/operators";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal single quote',
      stripIndent`
        import { concat } from 'rxjs/internal/observable/concat';
                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest 0]
        import { map } from 'rxjs/internal/operators/map';
                            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest 1]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { concat } from 'rxjs';
              import { map } from 'rxjs/internal/operators/map';
            `,
          },
          {
            messageId: 'suggest',
            output: stripIndent`
              import { concat } from 'rxjs/internal/observable/concat';
              import { map } from 'rxjs/operators';
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal observable ajax',
      stripIndent`
        import { ajax } from "rxjs/internal/observable/ajax/ajax";
                             ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { ajax } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal ajax',
      stripIndent`
        import { ajax } from "rxjs/internal/ajax";
                             ~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { ajax } from "rxjs/ajax";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal fetch',
      stripIndent`
        import { fromFetch } from "rxjs/internal/observable/dom/fetch";
                                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { fromFetch } from "rxjs/fetch";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal webSocket',
      stripIndent`
        import { webSocket } from "rxjs/internal/observable/dom/webSocket";
                                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { webSocket } from "rxjs/webSocket";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal observable',
      stripIndent`
        import { concat } from "rxjs/internal/observable/concat";
                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { concat } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal operator',
      stripIndent`
        import { map } from "rxjs/internal/operators/map";
                            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { map } from "rxjs/operators";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal scheduled',
      stripIndent`
        import { scheduled } from "rxjs/internal/scheduled/scheduled";
                                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { scheduled } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal scheduler',
      stripIndent`
        import { asap } from "rxjs/internal/scheduler/asap";
                             ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { asap } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal testing',
      stripIndent`
        import { TestScheduler } from "rxjs/internal/testing/TestScheduler";
                                      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { TestScheduler } from "rxjs/testing";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal top-level module',
      stripIndent`
        import { Observable } from "rxjs/internal/Observable";
                                   ~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { Observable } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal types',
      stripIndent`
        import { OperatorFunction } from "rxjs/internal/types";
                                         ~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { OperatorFunction } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal operator module with root-only exports: timeout',
      stripIndent`
        import { timeout, TimeoutError } from "rxjs/internal/operators/timeout";
                                              ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { timeout, TimeoutError } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal operator module with root-only exports: groupBy',
      stripIndent`
        import { groupBy, GroupedObservable } from "rxjs/internal/operators/groupBy";
                                                   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { groupBy, GroupedObservable } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal operator module with root-only exports: onErrorResumeNextWith',
      stripIndent`
        import { onErrorResumeNextWith } from "rxjs/internal/operators/onErrorResumeNextWith";
                                              ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { onErrorResumeNextWith } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'internal unknown',
      stripIndent`
        import { getSymbolIterator } from "rxjs/internal/symbol/iterator";
                                          ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden]
      `,
    ),
    // #region wrong suggestions
    fromFixture(
      'wrong suggestion: module is not public',
      stripIndent`
        import { OperatorSubscriber } from "rxjs/internal/operators/OperatorSubscriber";
                                           ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { OperatorSubscriber } from "rxjs/operators";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'wrong suggestion: creation helper is not public',
      stripIndent`
        import { innerFrom } from "rxjs/internal/observable/innerFrom";
                                  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { innerFrom } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'wrong suggestion: scheduler class is not public',
      stripIndent`
        import { AsyncAction } from "rxjs/internal/scheduler/AsyncAction";
                                    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { AsyncAction } from "rxjs";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'wrong suggestion: testing class is not public',
      stripIndent`
        import { ColdObservable } from "rxjs/internal/testing/ColdObservable";
                                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { ColdObservable } from "rxjs/testing";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'wrong suggestion: name comes from a different operator',
      stripIndent`
        import { map } from "rxjs/internal/operators/filter";
                            ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { map } from "rxjs/operators";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'wrong suggestion: namespace import becomes the whole entry point',
      stripIndent`
        import * as mapModule from "rxjs/internal/operators/map";
                                   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import * as mapModule from "rxjs/operators";
            `,
          },
        ],
      },
    ),
    fromFixture(
      'wrong suggestion: name in a top-level module is not public',
      stripIndent`
        import { isSubscription } from "rxjs/internal/Subscription";
                                       ~~~~~~~~~~~~~~~~~~~~~~~~~~~~ [forbidden suggest]
      `,
      {
        suggestions: [
          {
            messageId: 'suggest',
            output: stripIndent`
              import { isSubscription } from "rxjs";
            `,
          },
        ],
      },
    ),
    // #endregion wrong suggestions
  ],
});
