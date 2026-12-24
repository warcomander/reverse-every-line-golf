import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync(('/input/' + readdirSync('/input')).replace(/in/g, 'out'), readFileSync('/input/' + readdirSync('/input'), 'utf8').replace(/[^\n]$/, '$&\n').split('\n').map((line) => [...line].reverse().join('')).join('\n'));
