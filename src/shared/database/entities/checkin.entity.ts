import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from "typeorm";
import { User } from "./user.entity";

@Entity("checkins")
@Index(["userId", "date"], { unique: true })
export class CheckIn {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @ManyToOne(() => User, (user) => user.checkins, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: User;

  @Column({ type: "date" })
  date!: string;

  @Column({ type: "text", nullable: true })
  wins!: string | null;

  @Column({ type: "text", nullable: true })
  blockers!: string | null;

  @Column({ type: "int", nullable: true })
  mood!: number | null;

  @Column({ type: "int", nullable: true })
  energy!: number | null;

  @Column({ type: "text", nullable: true })
  notes!: string | null;
}
