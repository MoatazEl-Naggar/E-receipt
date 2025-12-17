import { Module } from '@nestjs/common';
import { SqlServerProvider } from './sqlserver.provider';
import { MySqlProvider } from './mysql.provider';
import { AccessProvider } from './access.provider';
import { ApiProvider } from './api.provider';

@Module({
  providers: [
    SqlServerProvider,
    MySqlProvider,
    AccessProvider,
    ApiProvider,
  ],
  exports: [
    SqlServerProvider,
    MySqlProvider,
    AccessProvider,
    ApiProvider,
  ],
})
export class ExternalDbModule {}
