import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Query } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Songs')
@Controller('songs')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva canción con o sin etiquetas' })
  create(@Body() createSongDto: CreateSongDto) {
    return this.songsService.create(createSongDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar canciones, opcionalmente filtradas por tags (separados por comas)' })
  @ApiQuery({ name: 'tags', required: false, type: String, description: 'Ej: navideña,criolla' })
  findAll(@Query('tags') tags?: string) {
    return this.songsService.findAll(tags);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener detalle de una canción' })
  @ApiQuery({ name: 'chords', required: false, type: Boolean, description: 'True por defecto. Si es false, se limpian los acordes.' })
  findOne(@Param('id', ParseIntPipe) id: number, @Query('chords') chords?: string) {
    const withChords = chords !== 'false';
    return this.songsService.findOne(id, withChords);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar canción (letra o etiquetas)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateSongDto: UpdateSongDto) {
    return this.songsService.update(id, updateSongDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una canción' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.songsService.remove(id);
  }
}
