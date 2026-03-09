export enum GoalPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high"
}

export enum GoalStatus {
  ACTIVE = "active",
  PAUSED = "paused",
  COMPLETED = "completed",
  ARCHIVED = "archived"
}

export enum WorkStatus {
  TODO = "todo",
  DOING = "doing",
  DONE = "done",
  BLOCKED = "blocked"
}

export enum DayPlanStatus {
  DRAFT = "draft",
  ACTIVE = "active",
  COMPLETED = "completed"
}

export enum DayPlanItemStatus {
  PLANNED = "planned",
  IN_PROGRESS = "in_progress",
  DONE = "done",
  SKIPPED = "skipped"
}

export enum TaskSourceType {
  MANUAL = "manual",
  AI_BREAKDOWN = "ai_breakdown",
  DAILY_PLAN = "daily_plan"
}

export enum EventType {
  TASK_COMPLETED = "task_completed",
  GOAL_CREATED = "goal_created",
  PLAN_GENERATED = "plan_generated",
  CHECKIN_SUBMITTED = "checkin_submitted",
  REVIEW_GENERATED = "review_generated"
}
