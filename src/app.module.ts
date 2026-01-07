import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfigModule } from './config/app-config.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatModule } from './chat/chat.module';

@Module({
    imports: [ConfigModule.forRoot({ isGlobal: true }), ChatModule, AppConfigModule],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
