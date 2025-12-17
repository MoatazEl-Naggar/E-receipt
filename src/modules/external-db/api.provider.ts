import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class ApiProvider {
  async fetch(url: string, headers?: any) {
    const res = await axios.get(url, { headers });
    return res.data;
  }
}
