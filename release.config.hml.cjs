// Homologacao: roda na branch "hml" e gera a serie de tags hml-vX.Y.Z
// (mesmo modelo do pdbank-app/release.config.hml.cjs)
module.exports = {
  branches: ['hml'],
  tagFormat: 'hml-v${version}',
  plugins: [
    ['@semantic-release/commit-analyzer', { preset: 'conventionalcommits' }],
    ['@semantic-release/release-notes-generator', {
      config: './semantic-release-preset.cjs'
    }],
    ['@semantic-release/changelog', { changelogFile: 'CHANGELOG.HML.md', changelogTitle: '# Changelog (HML)' }],
    ['@semantic-release/git', {
      assets: ['CHANGELOG.HML.md'],
      message: 'chore(release): ${nextRelease.version} [skip ci]'
    }],
  ]
};
