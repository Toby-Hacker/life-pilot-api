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
import { Milestone } from "./milestone.entity";
import { Task } from "./task.entity";

@Entity("projects")
export class Project {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "goal_id" })
  goalId!: string;

  @ManyToOne(() => Goal, (goal) => goal.projects, { onDelete: "CASCADE" })
  @JoinColumn({ name: "goal_id" })
  goal!: Goal;

  @Column({ name: "milestone_id", nullable: true })
  milestoneId!: string | null;

  @ManyToOne(() => Milestone, (milestone) => milestone.projects, { onDelete: "SET NULL" })
  @JoinColumn({ name: "milestone_id" })
  milestone!: Milestone | null;

  @Column()
  title!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  @Column({ type: "enum", enum: GoalStatus, default: GoalStatus.ACTIVE })
  status!: GoalStatus;

  @OneToMany(() => Task, (task) => task.project)
  tasks!: Task[];
}
