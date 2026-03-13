import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from "typeorm";
import { DayPlanStatus } from "../../types/enums";
import { DayPlanItem } from "./day-plan-item.entity";
import { User } from "./user.entity";

@Entity("day_plans")
@Index(["userId", "date"], { unique: true })
export class DayPlan {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @ManyToOne(() => User, (user) => user.dayPlans, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "date" })
  date!: string;

  @Column({ name: "available_minutes", type: "int" })
  availableMinutes!: number;

  @Column({ type: "enum", enum: DayPlanStatus, default: DayPlanStatus.DRAFT })
  status!: DayPlanStatus;

  @OneToMany(() => DayPlanItem, (item) => item.dayPlan, { cascade: true })
  items!: DayPlanItem[];
}
