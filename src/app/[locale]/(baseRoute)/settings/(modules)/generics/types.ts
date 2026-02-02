export type SettingItem = 'create' | 'edit' | 'delete';
export type SettingType = 'user' | 'topic';

export type UserDetail = {
  name: string;
  status: number;
  authKey: string;
};
