import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "../prisma/schema.prisma";
import { AuthModule } from "./models/auth.service";
import { UserModule } from "./models/user.service";
import { CategoryModule } from "./models/category.service";
import { CarModule } from "./models/car.service";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UserModule,
    CategoryModule,
    CarModule,
  ],
})
export class AppModule {}
