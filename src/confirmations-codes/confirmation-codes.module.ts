import { Module } from '@nestjs/common';
import { ConfirmationCodesService } from './confirmation-codes.service';
import { ConfirmationCodeRepository } from './confirmation-code.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfirmationCode } from './confirmation-code.entity';

@Module({
  providers: [ConfirmationCodesService,ConfirmationCodeRepository],
  imports: [TypeOrmModule.forFeature([ConfirmationCode])],
  exports: [ConfirmationCodesService],
})
export class ConfirmationCodesModule {}
