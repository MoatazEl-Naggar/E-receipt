import { Injectable } from '@nestjs/common';
import { Receiver } from '../dto/receiver.dto';
import { InvoiceExternal } from '../../../shared/models/invoice-external.model';

@Injectable()
export class ReceiverService {
  buildReceiver(totalAmount: number, header: InvoiceExternal): Receiver | null {
    if (totalAmount < 0) return null;

    return {
      address: {
        country: 'EG',
        governate: 'Egypt',
        regionCity: 'City',
        street: 'Street',
        buildingNumber: '',
        postalCode: '',
        floor: '',
        room: '',
        landmark: '',
        additionalInformation: '',
      },
      type: 'P',
      id: '', // fill from header if available
      name: '',
    };
  }
}
