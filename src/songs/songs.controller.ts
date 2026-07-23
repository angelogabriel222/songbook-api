import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  Query,
  Res,
  StreamableFile,
} from '@nestjs/common';
import type { Response } from 'express';
import { SongsService } from './songs.service';
import { ExporterService } from './exporter.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { ExportSongsDto } from './dto/export-songs.dto';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Songs')
@Controller('songs')
export class SongsController {
  constructor(
    private readonly songsService: SongsService,
    private readonly exporterService: ExporterService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva canción con o sin etiquetas' })
  create(@Body() createSongDto: CreateSongDto) {
    return this.songsService.create(createSongDto);
  }

  @Get()
  @ApiOperation({
    summary:
      'Listar canciones, opcionalmente filtradas por tags (separados por comas)',
  })
  @ApiQuery({
    name: 'tags',
    required: false,
    type: String,
    description: 'Ej: navideña,criolla',
  })
  findAll(@Query('tags') tags?: string) {
    return this.songsService.findAll(tags);
  }

  @Post('export/md')
  @ApiOperation({
    summary:
      'Exportar una lista de canciones seleccionadas a un archivo Markdown (.md)',
  })
  async exportMd(
    @Body() exportSongsDto: ExportSongsDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<string> {
    const filename = exportSongsDto.title
      ? `${exportSongsDto.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.md`
      : 'cancionero.md';

    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    return this.exporterService.exportToMarkdown(exportSongsDto);
  }

  @Post('export/docx')
  @ApiOperation({
    summary:
      'Exportar una lista de canciones a Word (.docx) en formato 2 columnas con título principal',
  })
  async exportDocx(
    @Body() exportSongsDto: ExportSongsDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<StreamableFile> {
    const filename = exportSongsDto.title
      ? `${exportSongsDto.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.docx`
      : 'cancionero.docx';

    const buffer = await this.exporterService.exportToDocx(exportSongsDto);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    );
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

    return new StreamableFile(buffer);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener detalle de una canción' })
  @ApiQuery({
    name: 'chords',
    required: false,
    type: Boolean,
    description: 'True por defecto. Si es false, se limpian los acordes.',
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('chords') chords?: string,
  ) {
    const withChords = chords !== 'false';
    return this.songsService.findOne(id, withChords);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar canción (letra o etiquetas)' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateSongDto: UpdateSongDto,
  ) {
    return this.songsService.update(id, updateSongDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una canción' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.songsService.remove(id);
  }
}
