export const FEATURE_FLAGS = {
  entityView: process.env['NEXT_PUBLIC_ENTITY_VIEW_FEATURE_FLAG'] == 'true',
} as const;
