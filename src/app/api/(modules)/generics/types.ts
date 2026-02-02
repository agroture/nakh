export interface MessageData {
  id?: number;
  sender: string;
  content: string;
  timestamp: number;
  topicId: number;
  replyId: number | null;
}

export interface AttachmentData {
  id?: number;
  messageId: number;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  createdAt: number;
}

export interface FetchBeforeResults {
  messages: MessageData[];
  prevId: number;
}

export interface UserInfo {
  [authName: string]: {
    name: string;
    lastseen: number;
  };
}

export interface AllTopic {
  [id: number]: {
    name: string;
  };
}

// ------------- DB Types ---------------

export interface MessageDataDB {
  id: number;
  sender: string;
  content: string;
  timestamp: number;
  topic_id: number;
  reply_id: number | null;
  attachments: string;
}

export interface AttachmentDataDB {
  id: number;
  message_id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size: number;
  created_at: number;
}

export type UserInfoDB = Array<{
  auth_key: string;
  name: string;
  lastseen: number;
}>;

export type TopicDB = {
  id: number;
  name: string;
  created_at: number;
};
