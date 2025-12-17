import { Injectable } from '@nestjs/common';
import mysql from 'mysql2/promise';

@Injectable()
export class MySqlProvider {
  async query(config: any, sql: string) {
    const conn = await mysql.createConnection(config);
    const [rows] = await conn.execute(sql);
    return rows;
  }
}
