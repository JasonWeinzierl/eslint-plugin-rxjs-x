import { ASTUtils, TSESTree as es } from '@typescript-eslint/utils';
import { isExportSpecifier, isProperty } from '../etc';
import { ruleCreator } from '../utils';

function replacementFor(reference: es.Identifier | es.JSXIdentifier): string {
  const { parent } = reference;
  if (isProperty(parent) && parent.shorthand) {
    return 'of: just';
  }
  if (isExportSpecifier(parent)) {
    const isExportedAsOf = parent.exported.range[0] === parent.local.range[0];
    if (isExportedAsOf) {
      return 'just as of';
    }
  }
  return 'just';
}

export const justRule = ruleCreator({
  defaultOptions: [],
  meta: {
    docs: {
      description: 'Require the use of `just` instead of `of`.',
    },
    fixable: 'code',
    messages: {
      forbidden: 'Use just alias.',
    },
    schema: [],
    type: 'problem',
  },
  name: 'just',
  create: (context) => {
    return {
      'ImportDeclaration[source.value=\'rxjs\'] > ImportSpecifier[imported.name=\'of\']':
        (node: es.ImportSpecifier) => {
          const isAliased = node.local.range[0] !== node.imported.range[0];
          if (isAliased) {
            return;
          }

          const [{ references }] = context.sourceCode.getDeclaredVariables(node);
          const importScope = context.sourceCode.getScope(node);
          const justIsDeclared = [importScope, ...references.map(ref => ref.from)]
            .some(scope => ASTUtils.findVariable(scope, 'just'));
          const justIsUsedUndeclared = importScope.through
            .some(ref => ref.identifier.name === 'just');
          const ofIsAssigned = references.some(ref => ref.isWrite());

          context.report({
            messageId: 'forbidden',
            node,
            fix: justIsDeclared || justIsUsedUndeclared || ofIsAssigned
              ? null
              : fixer => [
                fixer.insertTextAfter(node, ' as just'),
                ...references.map(ref =>
                  fixer.replaceText(ref.identifier, replacementFor(ref.identifier))),
              ],
          });
        },
    };
  },
});
