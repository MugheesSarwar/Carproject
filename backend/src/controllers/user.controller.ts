import { Controller, Get, Request, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../jwt/jwt-auth.guard";
import { UserService } from "../models/user.service";

@Controller("user")
export class UserController {
  constructor(private userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get("profile")
  async getProfile(@Request() req) {
    const user = await this.userService.findOne(req.user.userId);
    const { password, ...result } = user;
    return result;
  }
}
