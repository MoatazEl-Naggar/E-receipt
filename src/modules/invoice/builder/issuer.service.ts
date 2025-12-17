import { Injectable } from '@nestjs/common';
import { Issuer } from '../dto/issuer.dto';
import { SettingsService } from '../../settings/settings.service';
import { InvoiceExternal } from '../../../shared/models/invoice-external.model';

@Injectable()
export class IssuerService {
  constructor(private readonly settings: SettingsService) {}

  buildIssuer(_: InvoiceExternal): Issuer {
    return {
        address: {
        branchID: '0',
        country: 'EG',
        governate: 'الغربية',
        regionCity: 'طنطا',
        street: 'طنطا',
        buildingNumber: '0',
        postalCode: '0',
        floor: '0',
        room: '0',
        landmark: 'طنطا',
        additionalInformation: 'EG',
      },
      type: 'B',
      id: '200015265',
      name: 'مركز طنطا للاشعه طنطا سكان',
    };
  }
}
