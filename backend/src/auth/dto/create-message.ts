import {
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateMessageDto {
  @IsString()
  @MaxLength(20)
  author!: string;

  @IsString()
  @MaxLength(120)
  message!: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  x?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  y?: number;

  @IsOptional()
  @IsNumber()
  @Min(-10)
  @Max(10)
  rotation?: number;

  @IsOptional()
  @IsString()
  color?: string;
}