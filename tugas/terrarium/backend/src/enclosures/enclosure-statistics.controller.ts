import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('statistics/enclosures')
export class EnclosureStatisticsController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async byBiome() {
    const groups = await this.prisma.enclosure.groupBy({
      by: ['type'],
      _count: { _all: true },
      orderBy: { type: 'asc' },
    });
    return groups.map(({ type, _count }) => ({ type, count: _count._all }));
  }
}
