import { spawnSync } from 'node:child_process';
import { copyFileSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

const git = (args) => {
  const result = spawnSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  if (result.status !== 0) throw new Error('Git inspection failed.');
  return result.stdout;
};

const scan = (label, args) => {
  const result = spawnSync('gitleaks', [
    ...args, '--config', '.gitleaks.toml', '--redact=100', '--no-banner', '--exit-code', '17',
  ], { stdio: 'ignore' });
  if (result.error?.code === 'ENOENT') throw new Error('Gitleaks is required on PATH.');
  if (result.status === 17) throw new Error(`${label}: potential sensitive data detected.`);
  if (result.status !== 0) throw new Error(`${label}: scanner failed.`);
  console.log(`${label}: passed.`);
};

function verifyBuildInventory() {
  const expected = new Set(['index.html', 'en/index.html', 'controller.jpg', 'mark.png', '_headers', '404.html', 'research/rx400h/index.html', 'en/research/rx400h/index.html', 'research/rx400h/road-pairs.csv']);
  const entries = readdirSync('dist', { recursive: true, withFileTypes: true });
  for (const entry of entries) {
    const path = join(entry.parentPath, entry.name).replaceAll('\\', '/').replace(/^dist\//, '');
    if (entry.isDirectory() && ['_astro', 'en', 'research', 'research/rx400h', 'en/research', 'en/research/rx400h'].includes(path)) continue;
    if (entry.isFile() && (expected.delete(path) || /^_astro\/[\w.-]+\.css$/.test(path))) continue;
    throw new Error('Build output contains an unapproved entry.');
  }
  if (expected.size > 0) throw new Error('Build output is missing an expected entry.');
  console.log('Build inventory: passed.');
}

try {
  if (git(['rev-parse', '--is-shallow-repository']).trim() === 'true') {
    throw new Error('A full Git checkout is required for history scanning.');
  }
  const staging = mkdtempSync(join(tmpdir(), 'liskin-source-'));
  try {
    const paths = new Set(git(['ls-files', '-z', '--cached', '--others', '--exclude-standard']).split('\0').filter(Boolean));
    for (const path of paths) {
      const entry = lstatSync(path, { throwIfNoEntry: false });
      if (!entry) continue;
      if (!entry.isFile()) throw new Error('Source scan requires regular files.');
      const destination = join(staging, path);
      mkdirSync(dirname(destination), { recursive: true });
      copyFileSync(path, destination);
    }
    scan('Source', ['dir', staging]);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }

  if (git(['diff', '--cached', '--name-only', '-z'])) {
    scan('Git index', ['git', '--staged', '.']);
  }

  const hasHead = spawnSync('git', ['rev-parse', '--verify', '--quiet', 'HEAD'], { stdio: 'ignore' }).status === 0;
  const refs = hasHead ? '--all HEAD' : '--all';
  if (git(['rev-list', '--count', ...refs.split(' ')]).trim() === '0') {
    console.log('Git history: no commits.');
  } else {
    scan('Git history', ['git', '--log-opts', refs, '.']);
  }

  verifyBuildInventory();
  scan('Build', ['dir', 'dist']);
} catch (error) {
  const message = error instanceof Error && !('code' in error) ? error.message : 'Security checks could not complete.';
  console.error(message);
  process.exitCode = 1;
}
