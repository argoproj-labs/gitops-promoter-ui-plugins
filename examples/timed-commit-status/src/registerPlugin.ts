import type { CommitStatusPlugin, PluginTarget } from './types';

declare global {
  interface Window {
    promoterPluginsAPI?: {
      registerCommitStatusPlugin: (plugin: CommitStatusPlugin, target: PluginTarget) => () => void;
    };
  }
}

const MAX_ATTEMPTS = 50;
const RETRY_INTERVAL_MS = 100;

// On the ArgoCD extension surface, this file and extension-promoter.js (which installs
// promoterPluginsAPI) are separate files that ArgoCD's server concatenates live, per request,
// in a lexical directory-walk order that isn't guaranteed to put extension-promoter.js first.
// Poll instead of assuming the API already exists.
export function registerWhenReady(
  plugin: CommitStatusPlugin,
  target: PluginTarget,
  attempts = 0,
): void {
  if (window.promoterPluginsAPI) {
    window.promoterPluginsAPI.registerCommitStatusPlugin(plugin, target);
    return;
  }
  if (attempts >= MAX_ATTEMPTS) {
    console.error(`promoterPluginsAPI not available after ${attempts} attempts; giving up`);
    return;
  }
  setTimeout(() => registerWhenReady(plugin, target, attempts + 1), RETRY_INTERVAL_MS);
}
