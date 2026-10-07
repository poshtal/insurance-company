import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ConfirmationCodesService } from '../confirmations-codes/confirmation-codes.service';
import { ConfigService } from '@nestjs/config';
import { User } from '../users/user.entity';

@Injectable()
export class EmailService {
  constructor(
    private readonly mailerService: MailerService,
    private readonly confirmationCodesService: ConfirmationCodesService,
    private readonly configService: ConfigService,
  ) {}

  async sendConfirmationEmail(user: User): Promise<void> {
    const codeValue: string =  await this.confirmationCodesService.generateConfirmationCode(user);

    const link: string = this.buildConfirmationLink(codeValue);

    await this.mailerService.sendMail({
      to: user.email,
      subject: 'Confirm your registration',
      text: `Hello, ${user.name}!\nTo confirm your registration click the link - ${link}`,
    });
  }
  // http://localhost:3001/users/confirm/qwerasdf-zxcv
  private buildConfirmationLink(codeValue: string): string {
    const host: string = this.configService.getOrThrow('SERVER_HOST');
    const port: string = this.configService.getOrThrow('SERVER_PORT');

    return `https://${host}:${port}/users/confirm/${codeValue}`;
  }
}