import { Module } from '@nestjs/common';

import { EmailController } from './email.controller';
import { EmailProcessor } from './email.processor';
import { EmailService } from './email.service';

@Module({
  controllers: [EmailController],
  providers: [EmailService, EmailProcessor],
  exports: [EmailProcessor, EmailService],
})
export class EmailModule {}
