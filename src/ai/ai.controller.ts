import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiChatRequestDto } from './dto/ai-chat-request.dto';
import { Public } from '../auth/types/auth.decorators';

@Controller('ai')
export class AiController {
  constructor(private readonly service: AiService) {}

  @Public()
  @Post()
  async askAi(@Body() chatRequestDto: AiChatRequestDto): Promise<string> {
    return this.service.generateResponse(chatRequestDto);
  }
}