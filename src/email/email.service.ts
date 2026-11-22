import { Injectable, Logger } from '@nestjs/common';
import nodemailer, { Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly transporter: Transporter;

  constructor() {
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASSWORD;

    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === 'true',

      ...(user && pass
        ? {
            auth: {
              user,
              pass,
            },
          }
        : {}),
    });
  }

  async sendEmail(to: string, subject: string, text: string, html?: string) {
    const result = await this.transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      text,
      html,
    });

    this.logger.log(`Email sent to ${to}. Message ID: ${result.messageId}`);

    return result;
  }
}
