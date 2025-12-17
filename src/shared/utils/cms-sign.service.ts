import { Injectable } from '@nestjs/common';

@Injectable()
export class CmsSignService {
  createCmsSignature(_: string): string {
    return 'DUMMY_SIGNATURE';
  }
}
