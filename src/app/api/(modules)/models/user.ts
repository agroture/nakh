import type { UserInfo, UserInfoDB } from '../generics';
import { getDb } from '../utils';

interface Props {
  authKey: string;
  name: string;
  lastseen?: number;
}

export class User {
  public authKey: string;
  public name: string;
  public lastseen?: number;

  constructor({ authKey, name, lastseen }: Props) {
    this.authKey = authKey;
    this.name = name;
    this.lastseen = lastseen;
  }

  /**
   * Saves the user (creates new or updata existing)
   */
  public async save(): Promise<void> {
    const db = await getDb();
    const exists = await db.get<{ cnt: number }>(
      `SELECT COUNT(1) AS cnt FROM users WHERE auth_key = ?`,
      this.authKey,
    );

    if (exists?.cnt) {
      /* ------------------------  UPDATE  ------------------------ */
      const selectedUser = await User.findByAuthKey(this.authKey);

      const stmt = `
        UPDATE users
        SET name = ?, lastseen = ?
        WHERE auth_key = ?
      `;

      await db.run(stmt, [this.name, selectedUser?.lastseen, this.authKey]);
    } else {
      /* ------------------------  INSERT  ------------------------ */
      const stmt = `
        INSERT INTO users (auth_key, name, lastseen)
        VALUES (?, ?, ?)
      `;

      await db.run(stmt, [this.authKey, this.name, -1]);
    }
  }

  public static async updateLastSeen(authKey: string): Promise<void> {
    const db = await getDb();
    const now = new Date().getTime();

    const exists = await db.get<{ cnt: number }>(
      `SELECT COUNT(1) AS cnt FROM users WHERE auth_key = ?`,
      authKey,
    );

    if (exists?.cnt) {
      await db.run(
        `UPDATE users SET lastseen = ? WHERE auth_key = ?`,
        now,
        authKey,
      );
    }
  }

  /**
   * Fetches all allUserInfo
   */
  public static async fetchAll(): Promise<
    Record<string, { name: string; lastseen: number }>
  > {
    const db = await getDb();

    const rows = await db.all<UserInfoDB>(
      `SELECT auth_key, name, lastseen FROM users`,
    );

    const result: UserInfo = {};

    for (const row of rows) {
      result[row.auth_key] = { name: row.name, lastseen: row.lastseen };
    }

    return result;
  }

  /**
   * Finds a user by Name
   */
  public static async findByAuthKey(authKey: string): Promise<User | null> {
    const db = await getDb();

    const row = await db.get<UserInfoDB[number] | undefined>(
      `SELECT auth_key, name, lastseen FROM users WHERE auth_key = ?`,
      authKey,
    );

    if (!row) return null;

    return new User({
      authKey,
      name: row.name,
      lastseen: row.lastseen,
    });
  }

  /**
   * Delete a user by authKey
   */
  public static async deleteByAuthKey(
    authKey: string,
    cascade: boolean = false,
  ): Promise<boolean> {
    const db = await getDb();

    const exists = await db.get<{ cnt: number }>(
      `SELECT COUNT(1) AS cnt FROM users WHERE auth_key = ?`,
      authKey,
    );

    if (!exists?.cnt) return false;

    await db.run('BEGIN TRANSACTION');

    try {
      if (cascade) {
        await db.run(`DELETE FROM messages WHERE auth_key = ?`, authKey);
      }

      await db.run(`DELETE FROM users WHERE auth_key = ?`, authKey);

      await db.run('COMMIT');
      return true;
    } catch (err) {
      await db.run('ROLLBACK');
      throw err;
    }
  }
}
