import { CheckIn } from "./checkin.entity";
import { DayPlanItem } from "./day-plan-item.entity";
import { DayPlan } from "./day-plan.entity";
import { EventLog } from "./event-log.entity";
import { Goal } from "./goal.entity";
import { Milestone } from "./milestone.entity";
import { Project } from "./project.entity";
import { Task } from "./task.entity";
import { User } from "./user.entity";
import { WeeklyReview } from "./weekly-review.entity";

export const entities = [
  User,
  Goal,
  Milestone,
  Project,
  Task,
  DayPlan,
  DayPlanItem,
  CheckIn,
  WeeklyReview,
  EventLog
];

export {
  CheckIn,
  DayPlan,
  DayPlanItem,
  EventLog,
  Goal,
  Milestone,
  Project,
  Task,
  User,
  WeeklyReview
};
