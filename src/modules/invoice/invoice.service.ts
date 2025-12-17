import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { DocumentBuilderService } from './builder/document-builder.service';
import { CmsSignService } from '../../shared/utils/cms-sign.service';
import { InvoiceExternal } from '../../shared/models/invoice-external.model';
import { Signature } from './dto/signature.dto';

@Injectable()
export class InvoiceService {
  constructor(
    private readonly builder: DocumentBuilderService,
    private readonly cms: CmsSignService,
  ) {}

  build(invoices: InvoiceExternal[]) {
    return this.builder.buildDocument(invoices);
  }

  sign(document: any) {
    // Canonical JSON (sorted keys, stable)
    const canonical = JSON.stringify(document, Object.keys(document).sort());

    const cmsSignature = this.cms.createCmsSignature(canonical);

    const sig: Signature = {
      signatureType: 'I',
      value: cmsSignature,
    };

    document.signatures = [sig];
    return document;
  }

  async submit(signedDocument: any) {
    const url = `${process.env.ETA_BASE_URL}/api/v1/documentsubmissions`;

    const res = await axios.post(
      url,
      { documents: [signedDocument] },
      {
        headers: {
          Authorization: `Bearer ${process.env.ETA_TOKEN}`,
          'Content-Type': 'application/json',
        },
      },
    );

    return res.data;
  }
}
