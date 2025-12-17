import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Setting } from '../entities/setting.entity';

@Injectable()
export class SettingsRepo {
  constructor(@InjectRepository(Setting) private repo: Repository<Setting>) {}

  async get(key: string) {
    return (await this.repo.findOne({ where: { key } }))?.value;
  }

  async set(key: string, value: string) {
    await this.repo.save({ key, value });
  }
}
