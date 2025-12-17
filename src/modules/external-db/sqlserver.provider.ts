import { Injectable } from '@nestjs/common';
import * as mssql from 'mssql';

@Injectable()
export class SqlServerProvider {
  async query(config: mssql.config, sql: string) {
    const pool = await mssql.connect(config);
    const result = await pool.request().query(sql);
    return result.recordset;
  }
}
