import {
  IsEmail,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class RegistrationEmailDto {
  @ApiProperty({
    example: 'user.registered',
    description: 'Тип события',
  })
  @IsString()
  @IsNotEmpty()
  event: string;

  @ApiProperty({
    example: 42,
    description: 'Идентификатор пользователя',
    minimum: 1,
  })
  @IsInt()
  @Min(1)
  userId: number;

  @ApiProperty({
    example: 'test@example.com',
    description: 'Email получателя',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'reader',
    description: 'Имя пользователя',
  })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({
    example: '2026-11-22T14:00:00.000Z',
    description: 'Дата регистрации пользователя',
  })
  @IsDateString()
  createdAt: string;
}
