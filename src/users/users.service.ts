import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import * as bcrypt from "bcrypt";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async createUser(
    name: string,
    email: string,
    password: string,
  ): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = this.repo.create({ name, email, password: hashedPassword });
    return this.repo.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ 
      where: { email },
      select: ['id', 'name', 'email', 'password'] 
    });
  }

  async findById(id: number): Promise<User | null> {
    return this.repo.findOne({ 
      where: { id },
      select: ['id', 'name', 'email', 'password']
    });
  }

  async updatePassword(userId: number, newPassword: string): Promise<User> {
    const user = await this.repo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException("User not found");
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user!.password = hashedPassword;
    return this.repo.save(user);
  }

  async updateProfile(userId: number, name: string): Promise<User> {
    const user = await this.repo.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException("User not found");
    }
    user.name = name;
    return this.repo.save(user);
  }

  async setResetToken(email: string, token: string): Promise<void> {
    const user = await this.repo.findOne({ where: { email } });
    if (!user) {
      throw new NotFoundException("User not found");
    }
    user.resetToken = token;
    await this.repo.save(user);
  }

  async resetPassword(token: string, newPassword: string): Promise<User> {
    const user = await this.repo.findOne({ where: { resetToken: token } });
    if (!user) {
      throw new NotFoundException("Invalid reset token");
    }
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    user.resetToken = null;
    return this.repo.save(user);
  }
}
