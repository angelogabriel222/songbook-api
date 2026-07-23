import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { ChordProParser } from '../common/utils/chordpro.parser';

import { Prisma } from '@prisma/client';

@Injectable()
export class SongsService {
  constructor(private prisma: PrismaService) {}

  create(createSongDto: CreateSongDto) {
    const { tagIds, ...songData } = createSongDto;

    return this.prisma.song.create({
      data: {
        ...songData,
        tags: tagIds
          ? {
              create: tagIds.map((id) => ({ tag: { connect: { id } } })),
            }
          : undefined,
      },
      include: { tags: { include: { tag: true } } },
    });
  }

  findAll(tags?: string) {
    const whereClause: Prisma.SongWhereInput = {};
    if (tags) {
      const tagList = tags.split(',').map((t) => t.trim());
      whereClause.tags = {
        some: {
          tag: {
            name: { in: tagList },
          },
        },
      };
    }
    return this.prisma.song.findMany({
      where: whereClause,
      include: { tags: { include: { tag: true } } },
      orderBy: { title: 'asc' },
    });
  }

  async findOne(id: number, withChords: boolean = true) {
    const song = await this.prisma.song.findUnique({
      where: { id },
      include: {
        tags: { include: { tag: true } },
        media: true,
      },
    });

    if (!song) {
      throw new NotFoundException(`Canción con ID ${id} no encontrada.`);
    }

    if (!withChords) {
      song.content = ChordProParser.stripChords(song.content);
    }

    return song;
  }

  async update(id: number, updateSongDto: UpdateSongDto) {
    await this.findOne(id);
    const { tagIds, ...songData } = updateSongDto;

    return this.prisma.song.update({
      where: { id },
      data: {
        ...songData,
        ...(tagIds
          ? {
              tags: {
                deleteMany: {}, // Remover existentes
                create: tagIds.map((tagId) => ({
                  tag: { connect: { id: tagId } },
                })),
              },
            }
          : {}),
      },
      include: { tags: { include: { tag: true } } },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.song.delete({ where: { id } });
  }
}
