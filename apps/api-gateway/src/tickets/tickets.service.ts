import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import {
  PurchaseTicketDto,
  TicketResponse,
  SERVICES_PORT,
  EventResponse,
  CheckInTicketDto,
} from '@app/common';

@Injectable()
export class TicketsService {
  private readonly ticketsServiceUrl =
    process.env.TICKETS_SERVICE_URL ||
    `http://localhost:${SERVICES_PORT.TICKETS_SERVICE}`;

  constructor(private readonly httpService: HttpService) {}

  async purchase(
    data: PurchaseTicketDto,
    userId: string,
  ): Promise<TicketResponse | undefined> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<TicketResponse>(
          `${this.ticketsServiceUrl}/purchase`,
          data,
          {
            headers: { 'x-user-id': userId },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findMyTickets(userId: string): Promise<TicketResponse[] | undefined> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<TicketResponse[]>(
          `${this.ticketsServiceUrl}/my-tickets`,
          {
            headers: { 'x-user-id': userId },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findOne(
    id: string,
    userId: string,
  ): Promise<TicketResponse | undefined> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<TicketResponse>(
          `${this.ticketsServiceUrl}/${id}`,
          {
            headers: { 'x-user-id': userId },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async cancel(
    id: string,
    userId: string,
  ): Promise<TicketResponse | undefined> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<TicketResponse>(
          `${this.ticketsServiceUrl}/${id}/cancel`,
          {},
          {
            headers: { 'x-user-id': userId },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async checkIn(
    checkInDto: CheckInTicketDto,
    organizerId: string,
  ): Promise<EventResponse | undefined> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<EventResponse>(
          `${this.ticketsServiceUrl}/check-in`,
          checkInDto,
          {
            headers: { 'x-user-id': organizerId },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findEventTickets(
    eventId: string,
    organizerId: string,
  ): Promise<TicketResponse[] | undefined> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<TicketResponse[]>(
          `${this.ticketsServiceUrl}/event/${eventId}`,
          {
            headers: { 'x-user-id': organizerId },
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any) {
    if (error.response) {
      throw new HttpException(error.response.data, error.response.status);
    }
    throw new HttpException('Service Unavailable', 503);
  }
}
