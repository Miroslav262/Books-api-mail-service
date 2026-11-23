import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';

import amqp, { Channel, ChannelModel, ConsumeMessage } from 'amqplib';

import { EmailProcessor } from '../email/email.processor';
import { RegistrationEmailDto } from '../email/dto/registration-email.dto';

@Injectable()
export class RabbitMQConsumer implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RabbitMQConsumer.name);

  private connection: ChannelModel | null = null;
  private channel: Channel | null = null;

  private readonly exchange = process.env.RABBITMQ_EXCHANGE || 'email_exchange';

  private readonly queue = process.env.RABBITMQ_QUEUE || 'email_queue';

  private readonly routingKey =
    process.env.RABBITMQ_ROUTING_KEY || 'email.register';

  constructor(private readonly emailProcessor: EmailProcessor) {}

  async onModuleInit(): Promise<void> {
    await this.connect();
  }

  private async connect(): Promise<void> {
    const url = process.env.RABBITMQ_URL || 'amqp://localhost:5672';

    const connection = await amqp.connect(url);
    const channel = await connection.createChannel();

    this.connection = connection;
    this.channel = channel;

    await channel.assertExchange(this.exchange, 'direct', {
      durable: true,
    });

    await channel.assertQueue(this.queue, {
      durable: true,
    });

    await channel.bindQueue(this.queue, this.exchange, this.routingKey);

    await channel.prefetch(1);

    await channel.consume(this.queue, async (message) => {
      if (!message) {
        return;
      }

      await this.handleMessage(message);
    });

    this.logger.log('Connected to RabbitMQ');
    this.logger.log(`Listening queue: ${this.queue}`);
  }

  private async handleMessage(message: ConsumeMessage): Promise<void> {
    try {
      const event = JSON.parse(message.content.toString());

      if (event.event === 'user.registered') {
        await this.emailProcessor.processRegistrationEmail(<RegistrationEmailDto>{
          userId: event.userId,
          email: event.email,
          username: event.username,
          createdAt: event.createdAt,
        });

        this.logger.log(`Registration email sent to ${event.email}`);
      }

      this.channel?.ack(message);
    } catch (error) {
      this.logger.error(
        'Failed to process RabbitMQ message',
        error instanceof Error ? error.stack : String(error),
      );

      this.channel?.nack(message, false, false);
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.channel?.close();
    await this.connection?.close();

    this.logger.log('RabbitMQ connection closed');
  }
}
