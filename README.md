# gitops-promoter-ui-plugins

Example **external** UI plugins for [GitOps Promoter](https://github.com/argoproj-labs/gitops-promoter),
each built and bundled entirely outside the promoter repo and loaded into it at
runtime — proving out the promoter's external plugin-loading mechanism, the
way `argocd-example-extension` does for ArgoCD UI extensions.

For the plugin authoring contract, registration, and all supported loading
paths (build-time dashboard embed, runtime dashboard `--plugins-dir`, and
build-time ArgoCD extension concatenation), see the promoter repo's own docs:
[`docs/contributing/developing-ui-plugins.md`](https://github.com/argoproj-labs/gitops-promoter/blob/main/docs/contributing/developing-ui-plugins.md)
and
[`docs/contributing/developing-the-argocd-extension.md`](https://github.com/argoproj-labs/gitops-promoter/blob/main/docs/contributing/developing-the-argocd-extension.md).

## Examples

- [`examples/timed-commit-status`](examples/timed-commit-status) — an
  alternate design of the built-in `TimedCommitStatus` row, registered at
  runtime to override the first-class internal plugin of the same kind.

Each example is a standalone npm project with its own `package.json`, build,
and README — there is no shared workspace root.

## Using an image volume

Each release also publishes every example as an OCI image,
`ghcr.io/argoproj-labs/gitops-promoter-ui-plugins/<example>:<release tag>`. The
image holds just the built plugin files (`plugin-<name>.js` and
`extension-plugin-<name>.js`) at its root, so you can mount it straight into
`argocd-server` as an
[image volume](https://kubernetes.io/docs/tasks/configure-pod-container/image-volumes/)
with no init container. You can also mirror, pin by digest and scan it like
any other image. Image volumes need the Kubernetes `ImageVolume` feature and a
container runtime that supports it.

Argo CD loads every `extension*.js` it finds under `/tmp/extensions/`, so mount
the plugin in its own subdirectory, next to the GitOps Promoter extension
itself, which provides the `promoterPluginsAPI` the plugin registers with:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: argocd-server
spec:
  template:
    spec:
      containers:
        - name: argocd-server
          volumeMounts:
            - name: extensions
              mountPath: /tmp/extensions/
            - name: timed-commit-status
              mountPath: /tmp/extensions/timed-commit-status/
      volumes:
        - name: extensions
          emptyDir: {}
        - name: timed-commit-status
          image:
            reference: ghcr.io/argoproj-labs/gitops-promoter-ui-plugins/timed-commit-status:v0.1.0
            pullPolicy: IfNotPresent
```

The images are signed with [cosign](https://github.com/sigstore/cosign)
keyless signing. To verify one:

```shell
cosign verify ghcr.io/argoproj-labs/gitops-promoter-ui-plugins/timed-commit-status:v0.1.0 \
  --certificate-identity-regexp 'https://github.com/argoproj-labs/gitops-promoter-ui-plugins/.github/workflows/release.yaml@.*' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```
