import { Injectable } from '@nestjs/common';
// For Access, typically use ODBC via node-odbc or a bridge service
@Injectable()
export class AccessProvider {
  async query(_: any, __: string) {
    throw new Error('Access provider requires ODBC bridge configuration.');
  }
}
