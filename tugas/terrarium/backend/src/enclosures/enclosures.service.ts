import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEnclosureDto } from './dto/create-enclosure.dto';
import { UpdateEnclosureDto } from './dto/update-enclosure.dto';

@Injectable()
export class EnclosuresService {
  constructor(private readonly prisma: PrismaService) {}

  private handleError(error: unknown, id?: number, name?: string): never {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        throw new ConflictException(
          `Enclosure dengan nama "${name}" sudah terdaftar.`,
        );
      }
      if (error.code === 'P2025') {
        throw new NotFoundException(
          `Enclosure dengan ID #${id} tidak ditemukan.`,
        );
      }
    }
    throw error;
  }

  async create(dto: CreateEnclosureDto) {
    try {
      return await this.prisma.enclosure.create({ data: dto });
    } catch (error) {
      this.handleError(error, undefined, dto.name);
    }
  }

  findAll() {
    return this.prisma.enclosure.findMany({ orderBy: { id: 'asc' } });
  }

  async findOne(id: number) {
    try {
      return await this.prisma.enclosure.findUniqueOrThrow({ where: { id } });
    } catch (error) {
      this.handleError(error, id);
    }
  }

  async update(id: number, dto: UpdateEnclosureDto) {
    try {
      return await this.prisma.enclosure.update({ where: { id }, data: dto });
    } catch (error) {
      this.handleError(error, id, dto.name);
    }
  }

  async remove(id: number) {
    try {
      const deleted = await this.prisma.enclosure.delete({ where: { id } });
      return {
        message: `Enclosure "${deleted.name}" (ID #${id}) berhasil dihapus.`,
        deleted,
      };
    } catch (error) {
      this.handleError(error, id);
    }
  }
}
