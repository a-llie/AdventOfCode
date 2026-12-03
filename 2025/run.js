import { execSync } from 'child_process';
import { emptyDirSync } from 'fs-extra';

const file = process.argv[2];

if (!file) {
  console.log('Please provide a file name without the ts extension(e.g., 1).');
  process.exit(1);
}

emptyDirSync('dist');
execSync(`tsx --max-old-space-size=8192 src/day/${file}.js src/assets/${file}.txt`, { stdio: 'inherit' });