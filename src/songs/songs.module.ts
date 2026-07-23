import { Module } from '@nestjs/common';
import { SongsController } from './songs.controller';
import { SongsService } from './songs.service';
import { ExporterService } from './exporter.service';

@Module({
  controllers: [SongsController],
  providers: [SongsService, ExporterService],
  exports: [SongsService, ExporterService],
})
export class SongsModule {}
