import { Injectable, Logger } from '@nestjs/common';

import { EmailService } from './email.service';
import { RegistrationEmailDto } from './dto/registration-email.dto';

@Injectable()
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(private readonly emailService: EmailService) {}

  async processRegistrationEmail(data: RegistrationEmailDto) {
    this.logger.log(`Processing registration email for user ${data.userId}`);

    const subject = 'Добро пожаловать!';

    const text = `
Привет, ${data.username}!

Ваш аккаунт был успешно создан!

Мы рады, что Вы присоединились к нашему сообществу!

С наилучшеми пожеланиями, команда Books
    `.trim();

    const html = `
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8">
        </head>
        <body>
          <h1>Привет, ${this.escapeHtml(data.username)}!</h1>
          <p>Ваш аккаунт был успешно создан!</p>
          <p>Мы рады, что Вы присоединились к нашему сообществу!</p>
          <p>С наилучшеми пожеланиями, <br>команда Books</p>
        </body>
      </html>
    `;

    await this.emailService.sendEmail(data.email, subject, text, html);

    this.logger.log(`Registration email processed for user ${data.userId}`);
  }

  private escapeHtml(value: string): string {
    return value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
