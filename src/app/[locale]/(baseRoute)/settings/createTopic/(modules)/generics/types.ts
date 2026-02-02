import type { UseFormReturn } from 'react-hook-form';

export type CraeteTopicForm = UseFormReturn<{
  newName: string;
}>;

export enum TopicNameLength {
  MIN = 2,
  MAX = 30,
}
