import { SERVICES_PORT } from '@app/common';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `Api Gateway is running  on ${SERVICES_PORT.AUTH_SERVICE}`;
  }
}
