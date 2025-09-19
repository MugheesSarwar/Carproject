import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from "@nestjs/common";
import { CarService } from "../models/car.service";
import { JwtAuthGuard } from "../auth/jwt.strategy";

@Controller("car")
@UseGuards(JwtAuthGuard)
export class CarController {
  constructor(private readonly carService: CarService) {}

  @Post()
  create(
    @Body()
    createCarDto: {
      model: string;
      color: string;
      make: string;
      registrationNumber: string;
      categoryId: string;
    },
    @Request() req
  ) {
    return this.carService.create({ ...createCarDto, userId: req.user.userId });
  }

  @Get(":categoryId")
  findAllByCategory(@Param("categoryId") categoryId: string, @Request() req) {
    return this.carService.findAllByCategory(categoryId, req.user.userId);
  }

  @Get("car-by-id/:id")
  findOne(@Param("id") id: string, @Request() req) {
    return this.carService.findOne(id, req.user.userId);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body()
    updateCarDto: {
      model?: string;
      color?: string;
      make?: string;
      registrationNumber?: string;
      categoryId?: string;
    },
    @Request() req
  ) {
    return this.carService.update(id, req.user.userId, updateCarDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Request() req) {
    return this.carService.remove(id, req.user.userId);
  }
}
