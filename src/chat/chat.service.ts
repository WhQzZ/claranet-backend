import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { AppConfigService } from '../config/app-config.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

@Injectable()
export class ChatService {
    constructor(
        private appConfigService: AppConfigService,
        private httpService: HttpService,
    ) { }

    async sendPrompt(createChatDto: CreateChatDto) {
        // 1. Get date from request
        const { prompt, temperature, max_tokens, response_format } = createChatDto;
        const messages = [{ role: 'user', content: prompt }];
        const model = 'ClovisLLM';

        // 2. Build payload
        const payload: any = {
            model,
            messages,
            temperature: temperature ?? this.appConfigService.defaultTemperature,
            max_tokens: max_tokens ?? this.appConfigService.defaultMaxTokens,
        };

        if (response_format === 'json') {
            payload.response_format = { type: 'json_object' };
        }

        // 3. Send request to Clovis
        try {
            const API_KEY = this.appConfigService.clovisApiKey;
            const API_URL = this.appConfigService.clovisApiUrl;
            const start = Date.now();
            const response$ = this.httpService.post(API_URL, payload, {
                headers: {
                    'Authorization': `Bearer ${API_KEY}`,
                    'Content-Type': 'application/json',
                },
            });
            const response = await firstValueFrom(response$);
            const end = Date.now();
            const latency = end - start;

            return { response, latency };
        } catch (error: any) {
            if (error instanceof AxiosError) {
                const status = error.response?.status || 500;
                switch (status) {
                    case 401:
                        throw new HttpException('Invalid API key', HttpStatus.UNAUTHORIZED);
                    case 404:
                        throw new HttpException('Model not found', HttpStatus.NOT_FOUND);
                    case 429:
                        throw new HttpException('Rate limit reached', HttpStatus.TOO_MANY_REQUESTS);
                    default:
                        throw new HttpException('Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
                }
            }

            throw new HttpException('Internal Server Error', HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
