import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { User } from "../users/user.entity";

@Entity("tasks")
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  // src/tasks/tasks.entity.ts
  @ManyToOne(() => User, (user) => user.tasks, { eager: true }) // ✅ relation
  user: User;

  @Column({ length: 255 })
  title: string;

  @Column({ default: false })
  completed: boolean;

  @Column({ type: "text", nullable: true })
  description: string | null;

  @Column({ type: "enum", enum: ["low", "normal", "high"], default: "normal" })
  priority: "low" | "normal" | "high";

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
}
