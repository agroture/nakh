import type { AttachmentData, AttachmentDataDB } from '../generics';
import { getDb } from '../utils';

export class Attachment {
  public id?: number;
  public messageId: number;
  public filename: string;
  public originalName: string;
  public mimeType: string;
  public size: number;
  public createdAt: number;

  constructor(data: AttachmentData) {
    this.id = data.id;
    this.messageId = data.messageId;
    this.filename = data.filename;
    this.originalName = data.originalName;
    this.mimeType = data.mimeType;
    this.size = data.size;
    this.createdAt = data.createdAt;
  }

  public async save(): Promise<void> {
    const db = await getDb();

    const result = await db.run(
      `
      INSERT INTO attachments
      (message_id, filename, original_name, mime_type, size, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
      `,
      this.messageId,
      this.filename,
      this.originalName,
      this.mimeType,
      this.size,
      this.createdAt,
    );

    this.id = result.lastID as number;
  }

  /**
   * Find attachment by ID (used for download)
   */
  public static async findById(id: number): Promise<Attachment | null> {
    const db = await getDb();

    const row = await db.get<AttachmentDataDB>(
      `SELECT * FROM attachments WHERE id = ?`,
      id,
    );

    if (!row) return null;

    return new Attachment({
      id: row.id,
      messageId: row.message_id,
      filename: row.filename,
      originalName: row.original_name,
      mimeType: row.mime_type,
      size: row.size,
      createdAt: row.created_at,
    });
  }

  /**
   * Get all attachments for a message
   */
  public static async findByMessageId(
    messageId: number,
  ): Promise<Attachment[]> {
    const db = await getDb();

    const rows = await db.all<AttachmentDataDB[]>(
      `SELECT * FROM attachments WHERE message_id = ?`,
      messageId,
    );

    return rows.map(
      r =>
        new Attachment({
          id: r.id,
          messageId: r.message_id,
          filename: r.filename,
          originalName: r.original_name,
          mimeType: r.mime_type,
          size: r.size,
          createdAt: r.created_at,
        }),
    );
  }
}
