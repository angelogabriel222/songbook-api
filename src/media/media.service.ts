import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async create(
    songId: number,
    file: Express.Multer.File,
    type: 'AUDIO' | 'VIDEO',
  ) {
    // Validar que la canción existe
    const song = await this.prisma.song.findUnique({ where: { id: songId } });
    if (!song) {
      throw new NotFoundException(`Canción con ID ${songId} no encontrada.`);
    }

    return this.prisma.media.create({
      data: {
        songId,
        type,
        filePath: file.path,
        fileName: file.filename,
        mimeType: file.mimetype,
      },
    });
  }

  async remove(id: number) {
    const media = await this.prisma.media.findUnique({ where: { id } });
    if (!media) {
      throw new NotFoundException(`Media con ID ${id} no encontrado.`);
    }
    // Opcional: Aquí se podría usar fs.unlink para borrar el archivo físico
    return this.prisma.media.delete({ where: { id } });
  }
}
