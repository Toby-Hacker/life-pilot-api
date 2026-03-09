import { MigrationInterface, QueryRunner } from "typeorm";

export class Init1710000000000 implements MigrationInterface {
  name = "Init1710000000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto"`);
    await queryRunner.query(`CREATE TYPE "goal_priority_enum" AS ENUM('low','medium','high')`);
    await queryRunner.query(`CREATE TYPE "goal_status_enum" AS ENUM('active','paused','completed','archived')`);
    await queryRunner.query(`CREATE TYPE "work_status_enum" AS ENUM('todo','doing','done','blocked')`);
    await queryRunner.query(`CREATE TYPE "task_source_type_enum" AS ENUM('manual','ai_breakdown','daily_plan')`);
    await queryRunner.query(`CREATE TYPE "day_plan_status_enum" AS ENUM('draft','active','completed')`);
    await queryRunner.query(`CREATE TYPE "day_plan_item_status_enum" AS ENUM('planned','in_progress','done','skipped')`);

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "email" character varying NOT NULL,
        "password_hash" character varying NOT NULL,
        "name" character varying NOT NULL,
        "timezone" character varying NOT NULL DEFAULT 'UTC',
        "planning_time" character varying,
        "checkin_time" character varying,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_users_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_users_email" UNIQUE ("email")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "goals" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "title" character varying NOT NULL,
        "description" text,
        "target_date" date,
        "priority" "goal_priority_enum" NOT NULL DEFAULT 'medium',
        "status" "goal_status_enum" NOT NULL DEFAULT 'active',
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_goals_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_goals_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "milestones" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "goal_id" uuid NOT NULL,
        "title" character varying NOT NULL,
        "description" text,
        "due_date" date,
        "order_index" integer NOT NULL DEFAULT 0,
        "status" "goal_status_enum" NOT NULL DEFAULT 'active',
        CONSTRAINT "PK_milestones_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_milestones_goal" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "projects" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "goal_id" uuid NOT NULL,
        "milestone_id" uuid,
        "title" character varying NOT NULL,
        "description" text,
        "status" "goal_status_enum" NOT NULL DEFAULT 'active',
        CONSTRAINT "PK_projects_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_projects_goal" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_projects_milestone" FOREIGN KEY ("milestone_id") REFERENCES "milestones"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "tasks" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "goal_id" uuid,
        "project_id" uuid,
        "title" character varying NOT NULL,
        "description" text,
        "estimated_minutes" integer NOT NULL DEFAULT 30,
        "due_date" date,
        "priority" "goal_priority_enum" NOT NULL DEFAULT 'medium',
        "status" "work_status_enum" NOT NULL DEFAULT 'todo',
        "source_type" "task_source_type_enum" NOT NULL DEFAULT 'manual',
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_tasks_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_tasks_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_tasks_goal" FOREIGN KEY ("goal_id") REFERENCES "goals"("id") ON DELETE SET NULL,
        CONSTRAINT "FK_tasks_project" FOREIGN KEY ("project_id") REFERENCES "projects"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "day_plans" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "date" date NOT NULL,
        "available_minutes" integer NOT NULL,
        "status" "day_plan_status_enum" NOT NULL DEFAULT 'draft',
        CONSTRAINT "PK_day_plans_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_day_plans_user_date" UNIQUE ("user_id", "date"),
        CONSTRAINT "FK_day_plans_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "day_plan_items" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "day_plan_id" uuid NOT NULL,
        "task_id" uuid,
        "order_index" integer NOT NULL DEFAULT 0,
        "planned_minutes" integer NOT NULL DEFAULT 30,
        "planned_start" TIMESTAMPTZ,
        "planned_end" TIMESTAMPTZ,
        "status" "day_plan_item_status_enum" NOT NULL DEFAULT 'planned',
        CONSTRAINT "PK_day_plan_items_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_day_plan_items_day_plan" FOREIGN KEY ("day_plan_id") REFERENCES "day_plans"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_day_plan_items_task" FOREIGN KEY ("task_id") REFERENCES "tasks"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "checkins" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "date" date NOT NULL,
        "wins" text,
        "blockers" text,
        "mood" integer,
        "energy" integer,
        "notes" text,
        CONSTRAINT "PK_checkins_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_checkins_user_date" UNIQUE ("user_id", "date"),
        CONSTRAINT "FK_checkins_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "weekly_reviews" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "week_start" date NOT NULL,
        "summary" text,
        "wins" text,
        "blockers" text,
        "next_week_priorities" text,
        CONSTRAINT "PK_weekly_reviews_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_weekly_reviews_user_week" UNIQUE ("user_id", "week_start"),
        CONSTRAINT "FK_weekly_reviews_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE "event_logs" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "user_id" uuid NOT NULL,
        "type" character varying NOT NULL,
        "payload" jsonb NOT NULL DEFAULT '{}',
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT now(),
        CONSTRAINT "PK_event_logs_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_event_logs_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "event_logs"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "weekly_reviews"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "checkins"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "day_plan_items"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "day_plans"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "tasks"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "projects"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "milestones"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "goals"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);

    await queryRunner.query(`DROP TYPE IF EXISTS "day_plan_item_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "day_plan_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "task_source_type_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "work_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "goal_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "goal_priority_enum"`);
  }
}
