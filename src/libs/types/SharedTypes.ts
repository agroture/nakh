import type { useToast } from '@panel/context';
import { FEATURE_FLAGS, languages } from '@panel/utils';

/* 
###########################
##   Translation Types   ##
###########################
*/

export type Language = keyof typeof languages;

/* 
###########################
##      Misc Types       ##
###########################
*/

type Enumerate<
  N extends number,
  Acc extends number[] = [],
> = Acc['length'] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc['length']]>;

export type IntRange<F extends number, T extends number> = Exclude<
  Enumerate<T>,
  Enumerate<F>
>;

export type ModifiedToast = ReturnType<typeof useToast>['toast'];

export type LocalStoragePreferences = {
  devices: {
    ids: number[];
  };
  sensors: {
    ids: string[];
  };
};

export type FeatureName = keyof typeof FEATURE_FLAGS;
