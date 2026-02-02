import type { useDeleteMessage, useSendMessages } from '@chat/services';
import type { InfiniteData } from '@tanstack/react-query';

import { UseFormReturn } from 'react-hook-form';

import type { AllMessageDTO } from './schema';

export type InfiniteAllMessageDTO = {
  messages: AllMessageDTO;
  nextId: number;
}[];

export type MessagesBeforeInfinite = InfiniteData<{
  messages: AllMessageDTO;
  prevId: number;
}>;

export type AttachmentPreview = {
  id: string;
  file: File;
  url: string;
  isImage: boolean;
};

export type SelectedMessage = {
  id: number | null;
  type: 'reply' | 'edit' | null;
};

export type UserStatus = { status: number };

export type AllUsersStatus = { name: string; status: number }[];

export type MessageForm = UseFormReturn<{ files?: FileList; content: string }>;

export type MutateSendMessage = ReturnType<
  typeof useSendMessages
>['mutateAsync'];

export type MutateDeleteMessage = ReturnType<
  typeof useDeleteMessage
>['mutateAsync'];

export type AttachedFile = {
  url: string;
  fileIndex?: number | undefined;
} | null;

export type OnMessageReplyCB = (id: number) => void;
export type OnLongPressMessageCB = (id: number) => void;
export type OnDeleteMassageCB = (id: number) => void;
