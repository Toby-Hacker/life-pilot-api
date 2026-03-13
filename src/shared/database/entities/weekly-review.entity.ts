import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from "typeorm";
import { User } from "./user.entity";

@Entity("weekly_reviews")
@Index(["userId", "weekStart"], { unique: true })
export class WeeklyReview {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @ManyToOne(() => User, (user) => user.weeklyReviews, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ name: "week_start", type: "date" })
  weekStart!: string;

  @Column({ type: "text", nullable: true })
  summary!: string | null;

  @Column({ type: "text", nullable: true })
  wins!: string | null;

  @Column({ type: "text", nullable: true })
  blockers!: string | null;

  @Column({ name: "next_week_priorities", type: "text", nullable: true })
  nextWeekPriorities!: string | null;
}
