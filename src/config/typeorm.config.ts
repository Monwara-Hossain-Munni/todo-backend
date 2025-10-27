import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { Task } from "../tasks/tasks.entity";
import { User } from "../users/user.entity";
import * as dotenv from "dotenv";
dotenv.config();

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: "mysql",
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT ?? "3306", 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: [Task, User],
  synchronize: true,
  logging: true,
  //connectorPackage: "mysql2",
};
