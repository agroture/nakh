import { Message } from '../models';
import { getDb } from '../utils';
import { saveAttachments } from './attachmentService';

type CreateMessageInput = {
  sender: string;
  content: string;
  topicId: number;
  replyId?: number | null;
  files?: File[];
};

export async function createMessageWithAttachments(
  data: CreateMessageInput,
): Promise<Message> {
  const db = await getDb();
  await db.run('BEGIN');

  try {
    const message = new Message({
      sender: data.sender,
      content: data.content,
      timestamp: Date.now(),
      topicId: data.topicId,
      replyId: data.replyId ?? null,
    });

    await message.save();

    if (data.files?.length) {
      await saveAttachments(message.id!, data.files);
    }

    await db.run('COMMIT');
    return message;
  } catch (err) {
    await db.run('ROLLBACK');
    throw err;
  }
}
