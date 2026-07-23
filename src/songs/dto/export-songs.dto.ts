import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class ExportSongsDto {
  @ApiProperty({
    description: 'Lista de IDs de canciones a exportar',
    example: [1, 2, 3],
  })
  @IsArray()
  @IsNumber({}, { each: true })
  songIds: number[];

  @ApiPropertyOptional({
    description: 'Título principal del cancionero/documento',
    example: 'Cancionero Misa Dominical',
  })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({
    description:
      'Incluir acordes (true por defecto). Si es false, se limpian los acordes de la letra.',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  chords?: boolean = true;
}
