import type { AllTopic, TopicDB } from '../generics';
import { getDb } from '../utils';

interface TopicType {
  id?: number;
  name: string;
  createdAt: number;
}

export class Topic {
  public id?: number;
  public name: string;
  public createdAt: number;

  constructor({ id, name, createdAt }: TopicType) {
    this.id = id;
    this.name = name;
    this.createdAt = createdAt;
  }

  /**
   * Saves the Topic(creates new or updata existing)
   */
  public async save(): Promise<void> {
    const db = await getDb();

    if (!this.id) {
      const stmt = `
        INSERT INTO topics (name, created_at)
        VALUES (?, ?)
      `;
      const result = await db.run(stmt, [this.name, this.createdAt]);
      this.id = result.lastID as number;
      return;
    }

    const stmt = `
      UPDATE topics
      SET name = ?, created_at = ?
      WHERE id = ?
    `;
    await db.run(stmt, [this.name, this.createdAt, this.id]);
  }

  /**
   * Finds a Topic by ID
   */
  public static async findById(id: number): Promise<Topic | null> {
    const db = await getDb();

    const row = await db.get<TopicDB>(`SELECT * FROM topics WHERE id = ?`, [
      id,
    ]);

    return row
      ? new Topic({ id: row.id, name: row.name, createdAt: row.created_at })
      : null;
  }

  /**
   * Fetches all Topics with lastMSG
   */
  public static async fetchAllWithMsg(): Promise<AllTopic> {
    const db = await getDb();

    const rows = await db.all<
      Array<{
        topic_id: number; // t.id
        name: string;
        msg_id: number | null; // m.id
        sender: string | null;
        content: string | null;
        timestamp: number | null;
        reply_id: number | null;
        topic_id_msg: number | null; // m.topic_id (یکسان با topic_id)
      }>
    >(
      `
    SELECT
      t.id                         AS topic_id,
      t.name,
      m.id                         AS msg_id,
      m.sender,
      m.content,
      m.timestamp,
      m.reply_id,
      m.topic_id                  AS topic_id_msg
    FROM topics AS t
    LEFT JOIN (
        SELECT
          topic_id,
          MAX(timestamp) AS max_ts
        FROM messages
        GROUP BY topic_id
    ) AS last_msg
      ON t.id = last_msg.topic_id
    LEFT JOIN messages AS m
      ON m.topic_id = t.id
     AND m.timestamp = last_msg.max_ts
    ORDER BY t.id ASC;
    `,
    );

    const result: AllTopic = {};

    for (const row of rows) {
      const topicInfo = {
        name: row.name,
        id: row.msg_id ?? null,
        sender: row.sender! ?? null,
        content: row.content! ?? null,
        timestamp: row.timestamp! ?? null,
        replyId: row.reply_id ?? null,
        topicId: row.topic_id_msg! ?? null,
      };

      result[row.topic_id] = topicInfo;
    }

    return result;
  }

  /**
   * Fetches all Topics with lastMSG
   */
  public static async fetchAll(): Promise<AllTopic> {
    const db = await getDb();

    const rows = await db.all<TopicDB[]>(
      `SELECT * FROM topics ORDER BY id ASC`,
    );

    const result: AllTopic = {};

    for (const row of rows) {
      result[row.id] = { name: row.name };
    }

    return result;
  }

  /**
   * Delete a Topic by ID
   */
  public static async deleteById(
    id: number,
    cascade: boolean = true,
  ): Promise<boolean> {
    const db = await getDb();

    const exists = await db.get<{ cnt: number }>(
      `SELECT COUNT(1) AS cnt FROM topics WHERE id = ?`,
      id,
    );
    if (!exists?.cnt) return false;

    await db.run('BEGIN TRANSACTION');

    try {
      if (cascade) {
        await db.run(`DELETE FROM messages WHERE topic_id = ?`, id);
      }

      await db.run(`DELETE FROM topics WHERE id = ?`, id);

      await db.run('COMMIT');
      return true;
    } catch (err) {
      await db.run('ROLLBACK');
      throw err;
    }
  }
}
