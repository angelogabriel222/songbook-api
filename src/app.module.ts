import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TagsModule } from './tags/tags.module';
import { SongsModule } from './songs/songs.module';
import { MediaModule } from './media/media.module';

@Module({
  imports: [PrismaModule, TagsModule, SongsModule, MediaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
