import { Controller, Get, Put, Body, UseGuards, Request } from "@nestjs/common";
import { UsersService } from "./users.service";
import { JwtGuard } from "../auth/jwt.guard";

@Controller("users")
@UseGuards(JwtGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get("profile")
  async getProfile(@Request() req) {
    const userId = req.user.sub;
    return this.usersService.findByEmail(req.user.email);
  }

  @Put("profile")
  async updateProfile(@Request() req, @Body() body: { name: string }) {
    const userId = req.user.sub;
    return this.usersService.updateProfile(userId, body.name);
  }

  @Put("password")
  async updatePassword(@Request() req, @Body() body: { newPassword: string }) {
    const userId = req.user.sub;
    return this.usersService.updatePassword(userId, body.newPassword);
  }
}
