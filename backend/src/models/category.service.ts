import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/schema.prisma";

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async create(data: { name: string; userId: string }) {
    return this.prisma.category.create({ data });
  }

  async findAll(userId: string) {
    return this.prisma.category.findMany({ where: { userId } });
  }

  async findOne(id: string, userId: string) {
    return this.prisma.category.findFirst({ where: { id, userId } });
  }

  async update(id: string, userId: string, data: { name?: string }) {
    return this.prisma.category.updateMany({
      where: { id, userId },
      data,
    });
  }

  async remove(id: string, userId: string) {
    return this.prisma.category.deleteMany({ where: { id, userId } });
  }
}
