#!/usr/bin/env node

const { spawnSync } = require('node:child_process');

function getArg(name, fallback) {
  const match = process.argv.find((arg) => arg.startsWith(`--${name}=`));
  return match ? match.split('=')[1] : fallback;
}

function run(command, args, env) {
  const result = spawnSync(command, args, {
    env,
    stdio: 'inherit',
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

const tenant = getArg('tenant', 'tenantA');
const platform = getArg('platform', 'android');

if (!['tenantA', 'tenantB'].includes(tenant)) {
  // eslint-disable-next-line no-console
  console.error(`Invalid tenant "${tenant}". Use tenantA or tenantB.`);
  process.exit(1);
}

if (platform !== 'android') {
  // eslint-disable-next-line no-console
  console.error(`Invalid platform "${platform}". This script currently supports android only.`);
  process.exit(1);
}

const env = {
  ...process.env,
  EXPO_APP_ENV: tenant,
};

// eslint-disable-next-line no-console
console.log(`Running clean tenant build for ${tenant} (${platform})`);

run('npx', ['expo', 'config', '--type', 'public'], env);
run('npx', ['expo', 'prebuild', '--clean', '--platform', platform], env);
run('npx', ['expo', 'run:android', '--no-build-cache'], env);
