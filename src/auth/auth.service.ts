import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcrypt";
import { UsersService } from "../users/users.service";
import { randomBytes } from "crypto";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { log } from "console";
//import { MailerService } from "../common/mailer.service"; // ensure this exists and is provided in module

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    //private readonly mailer: MailerService,
  ) {}

  async register(
    registerDto: RegisterDto,
  ): Promise<{ success: boolean; message: string; user: any }> {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new BadRequestException("Email already registered");
    }

    const user = await this.usersService.createUser(
      registerDto.name,
      registerDto.email,
      registerDto.password,
    );

    return { success: true, message: "User registered successfully", user };
  }

  // Add this missing method
  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);

    if (user && (await bcrypt.compare(password, user.password))) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id };
    return {
      accessToken: this.jwtService.sign(payload), // ✅ rename key
      user: { id: user.id, name: user.name, email: user.email },
    };
  }
}
