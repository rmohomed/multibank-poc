#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');

const files = [
  ['tenantA', path.join(process.cwd(), 'tenants/tenantA/sslPins.ts')],
  ['tenantB', path.join(process.cwd(), 'tenants/tenantB/sslPins.ts')],
];

let failed = false;

for (const [tenant, filePath] of files) {
  if (!fs.existsSync(filePath)) {
    failed = true;
    // eslint-disable-next-line no-console
    console.error(`${tenant}: file missing (${filePath})`);
    continue;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  const hasHost = content.includes('api.');
  const hasPin = content.includes('publicKeyHashes') && content.includes('sha256/');

  if (!hasHost || !hasPin) {
    failed = true;
    // eslint-disable-next-line no-console
    console.error(`${tenant}: invalid pin schema`);
    continue;
  }

  // eslint-disable-next-line no-console
  console.log(`${tenant}: pin schema looks valid`);
}

if (failed) {
  process.exit(1);
}

// eslint-disable-next-line no-console
console.log('SSL pin verification passed.');

