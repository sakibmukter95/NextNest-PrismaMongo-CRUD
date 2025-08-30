import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({ example: 'My First Post' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'This is the content of my first post.' })
  @IsString()
  content: string;

  @ApiProperty({ example: false })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}

export class UpdatePostDto {
  @ApiProperty({ example: 'Updated Post Title' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 'Updated content of the post.' })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiProperty({ example: true })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}

export class QueryPostDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
