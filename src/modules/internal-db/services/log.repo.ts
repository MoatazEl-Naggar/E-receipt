import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Log } from '../entities/log.entity';

@Injectable()
export class LogRepo {
  constructor(@InjectRepository(Log) private repo: Repository<Log>) {}

  info(msg: string) {
    return this.repo.save({ type: 'INFO', message: msg });
  }

  error(msg: string) {
    return this.repo.save({ type: 'ERROR', message: msg });
  }
}
