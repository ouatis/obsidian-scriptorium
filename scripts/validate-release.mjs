import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;

/**
 * Verify that the Git tag, manifest.json, package.json, and package-lock.json
 * agree on a single stable x.y.z version and minAppVersion.
 */
export function validateReleaseMetadata(tag, manifest, packageJson, packageLock) {
  const errors = [];
  const version = manifest?.version;
  if (typeof version !== 'string' || !semver.test(version)) {
    errors.push('manifest.json must declare a stable x.y.z version.');
  } else {
    if (tag !== version) errors.push(`Git tag "${tag}" must exactly match manifest version "${version}" (without a v prefix).`);
    if (packageJson?.version !== version) errors.push(`package.json version "${packageJson?.version ?? ''}" must match manifest version "${version}".`);
    const lockVersion = packageLock?.packages?.['']?.version ?? packageLock?.version;
    if (lockVersion !== version) errors.push(`package-lock.json version "${lockVersion ?? ''}" must match manifest version "${version}".`);
    if (typeof manifest.minAppVersion !== 'string' || !semver.test(manifest.minAppVersion)) {
      errors.push('manifest.json must declare a stable x.y.z minAppVersion.');
    }
  }
  if (errors.length > 0) throw new Error(errors.join('\n'));
  return version;
}

function readJson(root, file) {
  try {
    return JSON.parse(readFileSync(path.join(root, file), 'utf8'));
  } catch (error) {
    throw Object.assign(new Error(`Could not read ${file}: ${error instanceof Error ? error.message : String(error)}`), { cause: error });
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const tag = process.argv[2] ?? '';
  try {
    const version = validateReleaseMetadata(
      tag,
      readJson(root, 'manifest.json'),
      readJson(root, 'package.json'),
      readJson(root, 'package-lock.json'),
    );
    process.stdout.write(`Release metadata is consistent for ${version}.\n`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
