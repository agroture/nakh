import type {
  AttachmentData,
  FetchBeforeResults,
  MessageData,
  MessageDataDB,
} from '../generics';
import { getDb } from '../utils';
import { Attachment } from './attachment';

type MessageWithAttachments = MessageData & {
  attachments: AttachmentData[];
};

export class Message {
  public id?: number;
  public sender: string;
  public content: string;
  public timestamp: number;
  public replyId: number | null;
  public topicId: number;

  private _attachments?: Attachment[];

  constructor({
    id,
    sender,
    content,
    timestamp,
    replyId,
    topicId,
  }: MessageData) {
    this.id = id;
    this.sender = sender;
    this.content = content;
    this.timestamp = timestamp;
    this.topicId = topicId;
    this.replyId = replyId;
  }

  /* =========================
     Persistence
     ========================= */

  public async save(): Promise<void> {
    const db = await getDb();

    if (!this.id) {
      const result = await db.run(
        `
        INSERT INTO messages (sender, content, timestamp, reply_id, topic_id)
        VALUES (?, ?, ?, ?, ?)
        `,
        this.sender,
        this.content,
        this.timestamp,
        this.replyId,
        this.topicId,
      );

      this.id = result.lastID as number;
      return;
    }

    await db.run(
      `
      UPDATE messages
      SET sender = ?, content = ?, timestamp = ?, reply_id = ?, topic_id = ?
      WHERE id = ?
      `,
      this.sender,
      this.content,
      this.timestamp,
      this.replyId,
      this.topicId,
      this.id,
    );
  }

  /* =========================
        Attachments (lazy)
     ========================= */

  public async attachments(): Promise<Attachment[]> {
    if (!this.id) return [];

    if (!this._attachments) {
      this._attachments = await Attachment.findByMessageId(this.id);
    }

    return this._attachments;
  }

  /* =========================
          Fetch helpers
     ========================= */

  private static parseAttachments(raw: string): AttachmentData[] {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
    } catch {
      return [];
    }
  }

  /* =========================
           Fetch AFTER
     ========================= */

  public static async fetchAfter(
    lastId: number,
    topicId: number,
  ): Promise<MessageWithAttachments[]> {
    const db = await getDb();

    const rows = await db.all<MessageDataDB[]>(
      `
      SELECT
        m.*,
        COALESCE(
          json_group_array(
            json_object(
              'id', a.id,
              'filename', a.filename,
              'originalName', a.original_name,
              'mimeType', a.mime_type,
              'size', a.size,
              'createdAt', a.created_at
            )
          ) FILTER (WHERE a.id IS NOT NULL),
          '[]'
        ) AS attachments
      FROM messages m
      LEFT JOIN attachments a ON a.message_id = m.id
      WHERE m.id > ? AND m.topic_id = ?
      GROUP BY m.id
      ORDER BY m.id ASC
      `,
      lastId,
      topicId,
    );

    return rows.map(r => ({
      id: r.id,
      sender: r.sender,
      content: r.content,
      timestamp: r.timestamp,
      replyId: r.reply_id,
      topicId: r.topic_id,
      attachments: Message.parseAttachments(r.attachments),
    }));
  }

  /* =========================
           Fetch BEFORE
     ========================= */

  public static async fetchBefore(
    beforeId: number,
    limit: number,
    topicId: number,
  ): Promise<FetchBeforeResults & { messages: MessageWithAttachments[] }> {
    const db = await getDb();

    const rows = await db.all<MessageDataDB[]>(
      `
      SELECT
        m.*,
        COALESCE(
          json_group_array(
            json_object(
              'id', a.id,
              'filename', a.filename,
              'originalName', a.original_name,
              'mimeType', a.mime_type,
              'size', a.size,
              'createdAt', a.created_at
            )
          ) FILTER (WHERE a.id IS NOT NULL),
          '[]'
        ) AS attachments
      FROM messages m
      LEFT JOIN attachments a ON a.message_id = m.id
      WHERE m.id < ? AND m.topic_id = ?
      GROUP BY m.id
      ORDER BY m.id DESC
      LIMIT ?
      `,
      beforeId,
      topicId,
      limit,
    );

    const messages = rows.reverse().map(r => ({
      id: r.id,
      sender: r.sender,
      content: r.content,
      timestamp: r.timestamp,
      replyId: r.reply_id,
      topicId: r.topic_id,
      attachments: Message.parseAttachments(r.attachments),
    }));

    const prevId = messages.length ? messages[0].id : beforeId;

    return { messages, prevId };
  }

  /* =========================
           Find by ID
     ========================= */

  public static async findById(
    id: number,
  ): Promise<MessageWithAttachments | null> {
    const db = await getDb();

    const row = await db.get<MessageDataDB>(
      `
      SELECT
        m.*,
        COALESCE(
          json_group_array(
            json_object(
              'id', a.id,
              'filename', a.filename,
              'originalName', a.original_name,
              'mimeType', a.mime_type,
              'size', a.size,
              'createdAt', a.created_at
            )
          ) FILTER (WHERE a.id IS NOT NULL),
          '[]'
        ) AS attachments
      FROM messages m
      LEFT JOIN attachments a ON a.message_id = m.id
      WHERE m.id = ?
      GROUP BY m.id
      `,
      id,
    );

    if (!row) return null;

    return {
      id: row.id,
      sender: row.sender,
      content: row.content,
      timestamp: row.timestamp,
      replyId: row.reply_id,
      topicId: row.topic_id,
      attachments: Message.parseAttachments(row.attachments),
    };
  }

  /* =========================
          Delete By ID
     ========================= */

  public static async deleteById(id: number): Promise<boolean> {
    const db = await getDb();
    await db.run('BEGIN IMMEDIATE');

    try {
      const { changes } = await db.run(`DELETE FROM messages WHERE id = ?`, id);

      if (changes === 0) return false;

      await db.run(
        `UPDATE messages SET reply_id = NULL WHERE reply_id = ?`,
        id,
      );

      await db.run('COMMIT');
      return true;
    } catch (err) {
      await db.run('ROLLBACK');
      throw err;
    }
  }
}
