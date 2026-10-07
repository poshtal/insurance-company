import { Injectable } from '@nestjs/common';
import { ConfirmationCodeRepository } from './confirmation-code.repository';
import { User } from '../users/user.entity';
import { ConfirmationCode } from './confirmation-code.entity';
import { randomUUID } from 'node:crypto';

@Injectable()
export class ConfirmationCodesService {
  constructor(private readonly repository: ConfirmationCodeRepository) {}

  async generateConfirmationCode(user: User): Promise<string> {
      const codeValue: string = randomUUID();
      const now: number = Date.now();
      const expiration: Date = new Date(now + 24 * 60 * 60 * 1000);

      const codeEntity: ConfirmationCode = new ConfirmationCode();
      codeEntity.value = codeValue;
      codeEntity.expiration = expiration;
      codeEntity.user = user;

      await this.repository.save(codeEntity);

      return codeValue;
    }
}