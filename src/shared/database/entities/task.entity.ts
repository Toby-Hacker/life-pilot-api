import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from "typeorm";
import { GoalPriority, TaskSourceType, WorkStatus } from "../../types/enums";
import { DayPlanItem } from "./day-plan-item.entity";
import { Goal } from "./goal.entity";
import { Project } from "./project.entity";
import { User } from "./user.entity";

@Entity("tasks")
export class Task {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @ManyToOne(() => User, (user) => user.tasks, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ name: "goal_id", type: "uuid", nullable: true })
  goalId!: string | null;

  @ManyToOne(() => Goal, (goal) => goal.tasks, { onDelete: "SET NULL" })
  @JoinColumn({ name: "goal_id" })
  goal!: Goal | null;

  @Column({ name: "project_id", type: "uuid", nullable: true })
  projectId!: string | null;

  @ManyToOne(() => Project, (project) => project.tasks, { onDelete: "SET NULL" })
  @JoinColumn({ name: "project_id" })
  project!: Project | null;

  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ name: "estimated_minutes", type: "int", default: 30 })
  estimatedMinutes!: number;

  @Column({ name: "due_date", type: "date", nullable: true })
  dueDate!: string | null;

  @Column({ type: "enum", enum: GoalPriority, default: GoalPriority.MEDIUM })
  priority!: GoalPriority;

  @Column({ type: "enum", enum: WorkStatus, default: WorkStatus.TODO })
  status!: WorkStatus;

  @Column({
    name: "source_type",
    type: "enum",
    enum: TaskSourceType,
    default: TaskSourceType.MANUAL
  })
  sourceType!: TaskSourceType;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @OneToMany(() => DayPlanItem, (item) => item.task)
  dayPlanItems!: DayPlanItem[];
}
