import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({ example: '123 Main St, Apt 4B, Austin, TX 78701' })
  @IsString()
  @MinLength(5)
  @MaxLength(500)
  shippingAddress: string;
}
