#!/usr/bin/env node

const { spawnSync } = require('node:child_process');

function getArg(name, fallback) {
  const match = process.argv.find((arg) => arg.startsWith(`--${name}=`));
  return match ? match.split('=')[1] : fallback;
}

const tenant = getArg('tenant', 'tenantA');
const platform = getArg('platform', 'all');
const command = getArg('command', 'export');

if (!['tenantA', 'tenantB'].includes(tenant)) {
  // eslint-disable-next-line no-console
  console.error(`Invalid tenant "${tenant}". Use tenantA or tenantB.`);
  process.exit(1);
}

if (!['ios', 'android', 'all'].includes(platform)) {
  // eslint-disable-next-line no-console
  console.error(`Invalid platform "${platform}". Use ios, android, or all.`);
  process.exit(1);
}

if (!['export', 'prebuild'].includes(command)) {
  // eslint-disable-next-line no-console
  console.error(`Invalid command "${command}". Use export or prebuild.`);
  process.exit(1);
}

const env = {
  ...process.env,
  EXPO_APP_ENV: tenant,
};

// eslint-disable-next-line no-console
console.log(`Preparing ${command} for ${tenant} (${platform})`);

const config = spawnSync('npx', ['expo', 'config', '--type', 'public'], {
  env,
  stdio: 'inherit',
});

if (config.status !== 0) {
  process.exit(config.status ?? 1);
}

const args = ['expo', command];

if (command === 'export' && platform !== 'all') {
  args.push('--platform', platform);
}

if (command === 'prebuild' && platform !== 'all') {
  args.push('--platform', platform);
}

if (command === 'prebuild') {
  args.push('--clean');
}

const build = spawnSync('npx', args, {
  env,
  stdio: 'inherit',
});

process.exit(build.status ?? 1);

