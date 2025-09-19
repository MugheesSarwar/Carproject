import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/schema.prisma";

@Injectable()
export class CarService {
  constructor(private prisma: PrismaService) {}

  async create(data: {
    model: string;
    color: string;
    make: string;
    registrationNumber: string;
    categoryId: string;
    userId: string;
  }) {
    return this.prisma.car.create({ data });
  }

  async findAllByCategory(categoryId: string, userId: string) {
    return this.prisma.car.findMany({ where: { categoryId, userId } });
  }

  async findOne(id: string, userId: string) {
    return this.prisma.car.findFirst({ where: { id, userId } });
  }

  async update(
    id: string,
    userId: string,
    data: {
      model?: string;
      color?: string;
      make?: string;
      registrationNumber?: string;
      categoryId?: string;
    }
  ) {
    return this.prisma.car.updateMany({
      where: { id, userId },
      data,
    });
  }

  async remove(id: string, userId: string) {
    return this.prisma.car.deleteMany({ where: { id, userId } });
  }
}
