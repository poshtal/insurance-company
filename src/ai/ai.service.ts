import { Injectable } from '@nestjs/common';
import { GeminiClient } from './clients/gemini.client';
import { AiChatRequestDto } from './dto/ai-chat-request.dto';

@Injectable()
export class AiService {
  constructor(private readonly geminiClient: GeminiClient) {}

  async generateResponse(chatRequestDto: AiChatRequestDto): Promise<string> {
    return this.geminiClient.generateContent(chatRequestDto.message)
  }
}