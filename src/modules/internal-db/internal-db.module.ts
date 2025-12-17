import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Setting } from './entities/setting.entity';
import { Log } from './entities/log.entity';
import { Company } from './entities/company.entity';
import { SettingsRepo } from './services/settings.repo';
import { LogRepo } from './services/log.repo';

@Module({
  imports: [TypeOrmModule.forFeature([Setting, Log, Company])],
  providers: [SettingsRepo, LogRepo],
  exports: [SettingsRepo, LogRepo],
})
export class InternalDbModule {}
