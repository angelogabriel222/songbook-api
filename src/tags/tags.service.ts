import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

@Injectable()
export class TagsService {
  constructor(private prisma: PrismaService) {}

  async create(createTagDto: CreateTagDto) {
    const existing = await this.prisma.tag.findUnique({
      where: { name: createTagDto.name },
    });
    if (existing) {
      throw new ConflictException(
        `La etiqueta '${createTagDto.name}' ya existe.`,
      );
    }
    return this.prisma.tag.create({ data: createTagDto });
  }

  findAll() {
    return this.prisma.tag.findMany({ orderBy: { name: 'asc' } });
  }

  async findOne(id: number) {
    const tag = await this.prisma.tag.findUnique({ where: { id } });
    if (!tag) {
      throw new NotFoundException(`Etiqueta con ID ${id} no encontrada.`);
    }
    return tag;
  }

  async update(id: number, updateTagDto: UpdateTagDto) {
    await this.findOne(id); // Validar existencia
    if (updateTagDto.name) {
      const existing = await this.prisma.tag.findUnique({
        where: { name: updateTagDto.name },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(
          `La etiqueta '${updateTagDto.name}' ya existe.`,
        );
      }
    }
    return this.prisma.tag.update({
      where: { id },
      data: updateTagDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.tag.delete({ where: { id } });
  }
}
