import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn
} from "typeorm";
import { CheckIn } from "./checkin.entity";
import { DayPlan } from "./day-plan.entity";
import { EventLog } from "./event-log.entity";
import { Goal } from "./goal.entity";
import { Task } from "./task.entity";
import { WeeklyReview } from "./weekly-review.entity";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ name: "password_hash", type: "varchar" })
  passwordHash!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", default: "UTC" })
  timezone!: string;

  @Column({ name: "planning_time", type: "varchar", nullable: true })
  planningTime!: string | null;

  @Column({ name: "checkin_time", type: "varchar", nullable: true })
  checkinTime!: string | null;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt!: Date;

  @OneToMany(() => Goal, (goal) => goal.user)
  goals!: Goal[];

  @OneToMany(() => Task, (task) => task.user)
  tasks!: Task[];

  @OneToMany(() => DayPlan, (dayPlan) => dayPlan.user)
  dayPlans!: DayPlan[];

  @OneToMany(() => CheckIn, (checkIn) => checkIn.user)
  checkins!: CheckIn[];

  @OneToMany(() => WeeklyReview, (review) => review.user)
  weeklyReviews!: WeeklyReview[];

  @OneToMany(() => EventLog, (event) => event.user)
  eventLogs!: EventLog[];
}
