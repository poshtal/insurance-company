import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { ConfirmationCode } from './confirmation-code.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ConfirmationCodeRepository{
  constructor(
    @InjectRepository(ConfirmationCode)
    private readonly repositoy: Repository<ConfirmationCode>,
  ) {
  }
  async save(confirmationCode: ConfirmationCode): Promise<ConfirmationCode> {
    return this.repositoy.save(confirmationCode);
  }
}