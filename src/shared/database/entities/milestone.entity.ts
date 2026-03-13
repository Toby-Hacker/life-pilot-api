import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from "typeorm";
import { GoalStatus } from "../../types/enums";
import { Goal } from "./goal.entity";
import { Project } from "./project.entity";

@Entity("milestones")
export class Milestone {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "goal_id", type: "uuid" })
  goalId!: string;

  @ManyToOne(() => Goal, (goal) => goal.milestones, { onDelete: "CASCADE" })
  @JoinColumn({ name: "goal_id" })
  goal!: Goal;

  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ name: "due_date", type: "date", nullable: true })
  dueDate!: string | null;

  @Column({ name: "order_index", type: "int", default: 0 })
  orderIndex!: number;

  @Column({ type: "enum", enum: GoalStatus, default: GoalStatus.ACTIVE })
  status!: GoalStatus;

  @OneToMany(() => Project, (project) => project.milestone)
  projects!: Project[];
}
