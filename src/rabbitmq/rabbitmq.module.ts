import { Module } from '@nestjs/common';

import { RabbitMQConsumer } from './rabbitmq.consumer';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [EmailModule],
  providers: [RabbitMQConsumer],
})
export class RabbitMQModule {}
