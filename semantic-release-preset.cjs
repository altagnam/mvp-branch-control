const conventionalCommits = require('conventional-changelog-conventionalcommits');

const TYPE_CONFIG = [
  { type: 'feat', section: 'Novas Funcionalidades' },
  { type: 'fix', section: 'Correções' },
  { type: 'docs', section: 'Documentação', hidden: true },
  { type: 'style', section: 'Estilização' },
  { type: 'refactor', section: 'Refatoração', hidden: true },
  { type: 'perf', section: 'Performance' },
  { type: 'test', section: 'Testes', hidden: true },
  { type: 'build', section: 'Build System', hidden: true },
  { type: 'chore', section: 'Tarefas', hidden: true },
  { type: 'revert', section: 'Reversões', hidden: true },
  { type: 'ci', section: 'Continuous Integration', hidden: true },
  { type: 'fixqa', section: 'Correções de QA', hidden: true },
  { type: 'wip', section: 'Atividade em Andamento', hidden: true }
];

const CONVENTIONAL_PREFIX = /^[a-z]+(?:\([^)]*\))?!?:\s*/i;

const HIDDEN_TYPES = new Set(TYPE_CONFIG.filter(i => i.hidden).map(i => i.type));

function cloneArray(items) {
  return Array.isArray(items) ? items.map((item) => ({ ...item })) : [];
}

module.exports = async () => {
  const preset = await conventionalCommits({ types: TYPE_CONFIG });
  const baseTransform = preset.writerOpts?.transform;

  let history = {};

  preset.writerOpts = preset.writerOpts || {};
  preset.writerOpts.transform = (commit, context) => {
    const repeated = history[commit.type] !== undefined && history[commit.type].includes(`[${commit.scope}] ${commit.subject}`);

    // Filtra os commits que não devem ser exibidos no changelog
    if (HIDDEN_TYPES.has(commit.type) || repeated) {
      return;
    }

    if (history[commit.type] === undefined) {
      history[commit.type] = [];
    }

    // Guarda histórico para evitar repetição
    history[commit.type].push(`[${commit.scope}] ${commit.subject}`)

    const baseInput = {
      ...commit,
      notes: cloneArray(commit.notes),
      references: cloneArray(commit.references),
    };

    const baseResult = baseTransform ? baseTransform(baseInput, context) : baseInput;

    if (!baseResult) {
      return baseResult;
    }

    const mutable = {
      ...baseResult,
      notes: cloneArray(baseResult.notes),
      references: cloneArray(baseResult.references),
    };

    if (mutable.scope === '*' || mutable.scope == null) {
      mutable.scope = 'Outros';
    }

    if (typeof mutable.subject === 'string') {
      mutable.subject = mutable.subject.replace(CONVENTIONAL_PREFIX, '');
    }

    if (typeof mutable.header === 'string') {
      mutable.header = mutable.header.replace(CONVENTIONAL_PREFIX, '');
    }

    return mutable;
  };

  preset.conventionalChangelog.writerOpts.headerPartial = `## Versão [{{version}}]({{host}}/{{owner}}/{{repository}}/compare/{{previousTag}}...{{currentTag}})\n#### 🏷️ <small>[{{currentTag}}]({{host}}/{{owner}}/{{repository}}/tags/{{currentTag}}) ({{date}})</small>\n\n`;
  preset.conventionalChangelog.writerOpts.commitPartial = `* **{{scope}}:** {{subject}}\n`;

  return {
    ...preset,
    writerOpts: preset.writerOpts,
    writer: preset.writerOpts
  };
};
