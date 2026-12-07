// Producao: roda na branch "main" (main = PRD) e gera a serie de tags prd-vX.Y.Z
// (mesmo modelo do pdbank-app/release.config.prd.cjs)
module.exports = {
  branches: ['main'],
  tagFormat: 'prd-v${version}',
  plugins: [
    ['@semantic-release/commit-analyzer', { preset: 'conventionalcommits' }],
    ['@semantic-release/release-notes-generator', {
      config: './semantic-release-preset.cjs'
    }],
    ['@semantic-release/changelog', { changelogFile: 'CHANGELOG.md', changelogTitle: '# Changelog (PRD)' }],
    ['@semantic-release/git', {
      assets: ['CHANGELOG.md'],
      message: 'chore(release): ${nextRelease.version} [skip ci]'
    }],
  ]
};
