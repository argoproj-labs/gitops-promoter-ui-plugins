import TimedCommitStatus from './TimedCommitStatus';
import { registerWhenReady } from './registerPlugin';

registerWhenReady(TimedCommitStatus, {
  group: 'promoter.argoproj.io',
  version: 'v1alpha1',
  kind: 'TimedCommitStatus',
});
