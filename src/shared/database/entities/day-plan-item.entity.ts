import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from "typeorm";
import { DayPlanItemStatus } from "../../types/enums";
import { DayPlan } from "./day-plan.entity";
import { Task } from "./task.entity";

@Entity("day_plan_items")
export class DayPlanItem {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "day_plan_id", type: "uuid" })
  dayPlanId!: string;

  @ManyToOne(() => DayPlan, (dayPlan) => dayPlan.items, { onDelete: "CASCADE" })
  @JoinColumn({ name: "day_plan_id" })
  dayPlan!: DayPlan;

  @Column({ name: "task_id", type: "uuid", nullable: true })
  taskId!: string | null;

  @ManyToOne(() => Task, (task) => task.dayPlanItems, { onDelete: "SET NULL" })
  @JoinColumn({ name: "task_id" })
  task!: Task | null;

  @Column({ name: "order_index", type: "int", default: 0 })
  orderIndex!: number;

  @Column({ name: "planned_minutes", type: "int", default: 30 })
  plannedMinutes!: number;

  @Column({ name: "planned_start", type: "timestamptz", nullable: true })
  plannedStart!: Date | null;

  @Column({ name: "planned_end", type: "timestamptz", nullable: true })
  plannedEnd!: Date | null;

  @Column({ type: "enum", enum: DayPlanItemStatus, default: DayPlanItemStatus.PLANNED })
  status!: DayPlanItemStatus;
}
