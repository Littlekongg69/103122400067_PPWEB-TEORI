import { EnclosureStatisticsController } from './enclosure-statistics.controller';
import { PrismaService } from '../prisma/prisma.service';
import { Module } from '@nestjs/common';
import { EnclosuresService } from './enclosures.service';
import { EnclosuresController } from './enclosures.controller';

@Module({
  controllers: [EnclosuresController, EnclosureStatisticsController],
  providers: [EnclosuresService, PrismaService],
})
export class EnclosuresModule {}
