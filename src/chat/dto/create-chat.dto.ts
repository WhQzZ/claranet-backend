import { IsNotEmpty, IsNumber, IsOptional, IsString, IsIn } from 'class-validator';

export class CreateChatDto {
    @IsString()
    @IsNotEmpty()
    prompt: string;

    @IsNumber()
    @IsOptional()
    temperature?: number;

    @IsNumber()
    @IsOptional()
    max_tokens?: number;

    @IsString()
    @IsOptional()
    @IsIn(['text', 'json'])
    response_format?: 'text' | 'json';
}
