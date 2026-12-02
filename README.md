# gitops-promoter-ui-plugins

Example **external** UI plugins for [GitOps Promoter](https://github.com/argoproj-labs/gitops-promoter),
each built and bundled entirely outside the promoter repo and loaded into it at
runtime — proving out the promoter's external plugin-loading mechanism, the
way `argocd-example-extension` does for ArgoCD UI extensions.

For the plugin authoring contract and how plugins register with the Argo CD
extension, see the promoter repo's
[Commit status UI plugins](https://github.com/argoproj-labs/gitops-promoter/blob/main/docs/contributing/developing-the-argocd-extension.md#commit-status-ui-plugins)
docs.

## Examples

- [`examples/timed-commit-status`](examples/timed-commit-status) — an
  alternate design of the built-in `TimedCommitStatus` plugin for both the
  history cells and the details drawer, registered at runtime to override the
  built-in plugin of the same kind.

Each example is a standalone npm project with its own `package.json` and
build. There is no shared workspace root.
