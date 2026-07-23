import {
  Controller,
  Post,
  Param,
  Delete,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  Body,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MediaService } from './media.service';
import { ApiTags, ApiOperation, ApiConsumes, ApiBody } from '@nestjs/swagger';

@ApiTags('Media')
@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('song/:songId')
  @ApiOperation({ summary: 'Subir archivo de audio o video para una canción' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
        type: {
          type: 'string',
          enum: ['AUDIO', 'VIDEO'],
          example: 'AUDIO',
        },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  uploadFile(
    @Param('songId', ParseIntPipe) songId: number,
    @UploadedFile() file: Express.Multer.File,
    @Body('type') type: 'AUDIO' | 'VIDEO',
  ) {
    if (!file) {
      throw new BadRequestException('El archivo es obligatorio');
    }
    if (type !== 'AUDIO' && type !== 'VIDEO') {
      throw new BadRequestException('El tipo debe ser AUDIO o VIDEO');
    }
    return this.mediaService.create(songId, file, type);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un archivo multimedia' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.mediaService.remove(id);
  }
}
