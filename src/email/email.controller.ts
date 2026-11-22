import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';

import {
  ApiBody,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

import { EmailProcessor } from './email.processor';
import { RegistrationEmailDto } from './dto/registration-email.dto';

@ApiTags('Email')
@Controller('email')
export class EmailController {
  constructor(private readonly emailProcessor: EmailProcessor) {}

  @Post('registration')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Отправить приветственное письмо',
    description: 'Отправляет письмо пользователю после регистрации.',
  })
  @ApiBody({
    type: RegistrationEmailDto,
  })
  @ApiOkResponse({
    description: 'Письмо успешно отправлено',
    schema: {
      example: {
        success: true,
        message: 'Registration email sent successfully',
      },
    },
  })
  @ApiInternalServerErrorResponse({
    description: 'Ошибка при отправке письма',
  })
  async sendRegistrationEmail(@Body() data: RegistrationEmailDto) {
    await this.emailProcessor.processRegistrationEmail(data);

    return {
      success: true,
      message: 'Registration email sent successfully',
    };
  }
}
