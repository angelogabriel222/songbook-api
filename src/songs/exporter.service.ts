import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ExportSongsDto } from './dto/export-songs.dto';
import { ChordProParser } from '../common/utils/chordpro.parser';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from 'docx';
import { Prisma } from '@prisma/client';

type SongWithTags = Prisma.SongGetPayload<{
  include: { tags: { include: { tag: true } } };
}>;

@Injectable()
export class ExporterService {
  constructor(private prisma: PrismaService) {}

  private async getSongsForExport(
    dto: ExportSongsDto,
  ): Promise<SongWithTags[]> {
    const { songIds, chords = true } = dto;
    if (!songIds || songIds.length === 0) {
      return [];
    }

    const songsMap = new Map<number, SongWithTags>();
    const fetchedSongs = await this.prisma.song.findMany({
      where: { id: { in: songIds } },
      include: { tags: { include: { tag: true } } },
    });

    fetchedSongs.forEach((s) => songsMap.set(s.id, s));

    // Mantener el orden de IDs solicitado
    const songs: SongWithTags[] = songIds
      .map((id) => songsMap.get(id))
      .filter((s): s is SongWithTags => !!s);

    if (!chords) {
      songs.forEach((s) => {
        s.content = ChordProParser.stripChords(s.content);
      });
    }

    return songs;
  }

  async exportToMarkdown(dto: ExportSongsDto): Promise<string> {
    const songs = await this.getSongsForExport(dto);
    const mainTitle = dto.title || 'Cancionero';

    let md = `# ${mainTitle}\n\n`;

    songs.forEach((song, idx) => {
      md += `## ${idx + 1}. ${song.title}${song.artist ? ` - ${song.artist}` : ''}\n`;
      if (song.tags && song.tags.length > 0) {
        const tagNames = song.tags.map((t) => t.tag.name).join(', ');
        md += `*Etiquetas: ${tagNames}*\n\n`;
      } else {
        md += `\n`;
      }
      md += `${song.content}\n\n`;
      md += `---\n\n`;
    });

    return md;
  }

  async exportToDocx(dto: ExportSongsDto): Promise<Buffer> {
    const songs = await this.getSongsForExport(dto);
    const mainTitle = dto.title || 'Cancionero';

    const headerChildren: Paragraph[] = [
      new Paragraph({
        text: mainTitle,
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 },
      }),
    ];

    const bodyChildren: Paragraph[] = [];

    songs.forEach((song, idx) => {
      // Título de la canción
      const titleText = `${idx + 1}. ${song.title}${song.artist ? ` - ${song.artist}` : ''}`;
      bodyChildren.push(
        new Paragraph({
          text: titleText,
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
        }),
      );

      if (song.tags && song.tags.length > 0) {
        const tagNames = song.tags.map((t) => t.tag.name).join(', ');
        bodyChildren.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `Etiquetas: ${tagNames}`,
                italics: true,
                size: 18, // 9pt
                color: '666666',
              }),
            ],
            spacing: { after: 120 },
          }),
        );
      }

      // Líneas de contenido de la canción
      const lines = song.content.split('\n');
      lines.forEach((line) => {
        bodyChildren.push(
          new Paragraph({
            children: [
              new TextRun({
                text: line || ' ',
                font: 'Consolas',
                size: 20, // 10pt
              }),
            ],
            spacing: { after: 40 },
          }),
        );
      });

      // Separación entre canciones
      bodyChildren.push(
        new Paragraph({
          text: '',
          spacing: { after: 240 },
        }),
      );
    });

    const doc = new Document({
      sections: [
        {
          properties: {},
          children: headerChildren,
        },
        {
          properties: {
            column: {
              count: 2,
              space: 720, // 0.5 pulgadas de espacio entre columnas
            },
          },
          children: bodyChildren,
        },
      ],
    });

    return await Packer.toBuffer(doc);
  }
}
