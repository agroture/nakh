import { FeatureName } from '@panel/types';
import { FEATURE_FLAGS } from '@panel/utils';

interface Props {
  featureName: FeatureName;
  children: React.ReactNode;
}

export function FlagProvider({ featureName, children }: Props) {
  return FEATURE_FLAGS[featureName] && children;
}
