import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsArray,
  IsNumber,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSongDto {
  @ApiProperty({ example: 'Noche de Paz', description: 'Título de la canción' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'Franz Gruber',
    description: 'Artista o autor',
    required: false,
  })
  @IsString()
  @IsOptional()
  artist?: string;

  @ApiProperty({
    example: '[C]Noche de [G]paz',
    description: 'Contenido de la letra en formato ChordPro',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    type: [Number],
    description: 'Arreglo de IDs de etiquetas',
    required: false,
  })
  @IsArray()
  @IsOptional()
  @IsNumber({}, { each: true })
  tagIds?: number[];
}
