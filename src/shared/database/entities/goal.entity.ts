import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from "typeorm";
import { GoalPriority, GoalStatus } from "../../types/enums";
import { Milestone } from "./milestone.entity";
import { Project } from "./project.entity";
import { Task } from "./task.entity";
import { User } from "./user.entity";

@Entity("goals")
export class Goal {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @ManyToOne(() => User, (user) => user.goals, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ name: "target_date", type: "date", nullable: true })
  targetDate!: string | null;

  @Column({
    type: "enum",
    enum: GoalPriority,
    default: GoalPriority.MEDIUM
  })
  priority!: GoalPriority;

  @Column({
    type: "enum",
    enum: GoalStatus,
    default: GoalStatus.ACTIVE
  })
  status!: GoalStatus;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @OneToMany(() => Milestone, (milestone) => milestone.goal, { cascade: true })
  milestones!: Milestone[];

  @OneToMany(() => Project, (project) => project.goal, { cascade: true })
  projects!: Project[];

  @OneToMany(() => Task, (task) => task.goal)
  tasks!: Task[];
}
