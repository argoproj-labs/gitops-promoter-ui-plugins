# gitops-promoter-ui-plugins

Example **external** UI plugins for [GitOps Promoter](https://github.com/argoproj-labs/gitops-promoter),
each built and bundled entirely outside the promoter repo and loaded into it at
runtime — proving out the promoter's external plugin-loading mechanism, the
way `argocd-example-extension` does for ArgoCD UI extensions.

For the plugin authoring contract and how plugins register with the Argo CD
extension, see the promoter repo's
[Commit status UI plugins](https://github.com/argoproj-labs/gitops-promoter/blob/main/docs/contributing/developing-the-argocd-extension.md#commit-status-ui-plugins)
docs.

## Registering a plugin

A plugin registers against the group, version and kind of a commit status
manager. This replaces the built-in plugin for every `TimedCommitStatus`:

```ts
window.promoterPluginsAPI.registerCommitStatusPlugin(plugin, {
  group: 'promoter.argoproj.io',
  version: 'v1alpha1',
  kind: 'TimedCommitStatus',
});
```

To apply a plugin only to specific resources, add an `annotation` value to the
registration:

```ts
window.promoterPluginsAPI.registerCommitStatusPlugin(plugin, {
  group: 'promoter.argoproj.io',
  version: 'v1alpha1',
  kind: 'WebRequestCommitStatus',
  annotation: 'change-management',
});
```

and set the same value in the `promoter.argoproj.io/ui-plugin` annotation on
each resource that should use it:

```yaml
apiVersion: promoter.argoproj.io/v1alpha1
kind: WebRequestCommitStatus
metadata:
  name: change-management-approval
  annotations:
    promoter.argoproj.io/ui-plugin: change-management
```

A matching annotation registration takes precedence over a plain kind
registration, which takes precedence over the promoter's built-in plugin.

Each example builds a single `extension-plugin-<name>.js` bundle, which loads
in both the Argo CD extension and the standalone dashboard.

## Examples

- [`examples/timed-commit-status`](examples/timed-commit-status) — an
  alternate design of the built-in `TimedCommitStatus` plugin for both the
  history cells and the details drawer, registered at runtime to override the
  built-in plugin of the same kind.

Each example is a standalone npm project with its own `package.json` and
build. There is no shared workspace root.
