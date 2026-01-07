import { Controller, Post, Body } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateChatDto } from './dto/create-chat.dto';
import { chatView } from './views/chat.view';

@Controller('api/chat')
export class ChatController {
    constructor(private readonly chatService: ChatService) { }

    @Post()
    async chat(@Body() createChatDto: CreateChatDto) {
        const response = await this.chatService.sendPrompt(createChatDto);
        return chatView(response);
    }
}
