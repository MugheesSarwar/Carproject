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
import { CategoryService } from "../models/category.service";
import { JwtAuthGuard } from "../jwt/jwt-auth.guard";

@Controller("category")
@UseGuards(JwtAuthGuard)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  create(@Body() createCategoryDto: { name: string }, @Request() req) {
    return this.categoryService.create({
      ...createCategoryDto,
      userId: req.user.userId,
    });
  }

  @Get()
  findAll(@Request() req) {
    return this.categoryService.findAll(req.user.userId);
  }

  @Get(":id")
  findOne(@Param("id") id: string, @Request() req) {
    return this.categoryService.findOne(id, req.user.userId);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateCategoryDto: { name: string },
    @Request() req
  ) {
    return this.categoryService.update(id, req.user.userId, updateCategoryDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string, @Request() req) {
    return this.categoryService.remove(id, req.user.userId);
  }
}
