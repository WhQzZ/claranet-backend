import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
    constructor(private configService: ConfigService) { }

    get clovisApiUrl(): string {
        return this.configService.getOrThrow<string>('CLOVIS_API_URL');
    }

    get clovisApiKey(): string {
        return this.configService.getOrThrow<string>('CLOVIS_API_KEY');
    }

    get defaultTemperature(): number {
        return this.configService.get<number>('DEFAULT_TEMPERATURE') ?? 0.7;
    }

    get defaultMaxTokens(): number {
        return this.configService.get<number>('DEFAULT_MAX_TOKENS') ?? 1000;
    }
}
