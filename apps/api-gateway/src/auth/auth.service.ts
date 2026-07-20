import { AuthResponse, SERVICES_PORT, UserProfileResponse } from '@app/common';
import { HttpException, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { RegisterDto, LoginDto } from '@app/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuthService {
  private readonly authServiceUrl = `http://localhost:${SERVICES_PORT.AUTH_SERVICE}`;

  constructor(private readonly http: HttpService) {}

  async register(body: RegisterDto) {
    try {
      const response = await firstValueFrom(
        this.http.post<UserProfileResponse>(
          `${this.authServiceUrl}/auth/register`,
          body,
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async login(body: LoginDto) {
    try {
      const response = await firstValueFrom(
        this.http.post<AuthResponse>(`${this.authServiceUrl}/auth/login`, body),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getProfile(token: string) {
    try {
      const response = await firstValueFrom(
        this.http.get<UserProfileResponse>(
          `${this.authServiceUrl}/auth/profile`,
          {
            headers: {
              Authorization: token,
            },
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
