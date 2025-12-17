import { Injectable } from '@nestjs/common';

@Injectable()
export class SettingsService {
  environment: 'Production' | 'Test' = 'Test';

  documentTypeVersion = '1.0';
  activityCode = '0000';

  issuerId = '';
  issuerName = '';
}
