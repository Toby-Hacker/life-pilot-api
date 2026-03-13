import "reflect-metadata";
import { AppDataSource } from "./data-source";
import { CheckIn, DayPlan, DayPlanItem, Goal, Task, User } from "./entities";
import { DayPlanStatus, GoalPriority, GoalStatus, TaskSourceType, WorkStatus } from "../types/enums";
import { hashPassword } from "../utils/password";

const seed = async (): Promise<void> => {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);
  const goalRepo = AppDataSource.getRepository(Goal);
  const taskRepo = AppDataSource.getRepository(Task);
  const dayPlanRepo = AppDataSource.getRepository(DayPlan);
  const dayPlanItemRepo = AppDataSource.getRepository(DayPlanItem);
  const checkinRepo = AppDataSource.getRepository(CheckIn);

  let user = await userRepo.findOne({ where: { email: "demo@lifepilot.app" } });
  if (!user) {
    user = await userRepo.save(
      userRepo.create({
        email: "demo@lifepilot.app",
        passwordHash: await hashPassword("Password123"),
        name: "Demo User",
        timezone: "Africa/Lagos",
        planningTime: "07:00",
        checkinTime: "20:30"
      })
    );
  }

  let goal = await goalRepo.findOne({ where: { userId: user.id, title: "Launch Life Pilot MVP" } });
  if (!goal) {
    goal = await goalRepo.save(
      goalRepo.create({
        userId: user.id,
        title: "Launch Life Pilot MVP",
        description: "Ship a usable MVP with onboarding, daily planning, and weekly review.",
        targetDate: "2026-04-30",
        priority: GoalPriority.HIGH,
        status: GoalStatus.ACTIVE
      })
    );
  }

  const existingTasks = await taskRepo.find({ where: { userId: user.id, goalId: goal.id } });
  if (existingTasks.length === 0) {
    await taskRepo.save([
      taskRepo.create({
        userId: user.id,
        goalId: goal.id,
        title: "Define onboarding flow",
        description: "Map the first-run experience and required profile fields.",
        estimatedMinutes: 90,
        dueDate: "2026-03-15",
        priority: GoalPriority.HIGH,
        status: WorkStatus.TODO,
        sourceType: TaskSourceType.MANUAL
      }),
      taskRepo.create({
        userId: user.id,
        goalId: goal.id,
        title: "Build daily plan screen",
        description: "Implement plan list, scheduling blocks, and completion states.",
        estimatedMinutes: 120,
        dueDate: "2026-03-16",
        priority: GoalPriority.HIGH,
        status: WorkStatus.DOING,
        sourceType: TaskSourceType.MANUAL
      }),
      taskRepo.create({
        userId: user.id,
        goalId: goal.id,
        title: "Write API smoke tests",
        description: "Cover auth, goals, tasks, and plan generation.",
        estimatedMinutes: 60,
        dueDate: "2026-03-17",
        priority: GoalPriority.MEDIUM,
        status: WorkStatus.TODO,
        sourceType: TaskSourceType.MANUAL
      })
    ]);
  }

  const tasks = await taskRepo.find({
    where: { userId: user.id, goalId: goal.id },
    order: { createdAt: "ASC" }
  });

  let dayPlan = await dayPlanRepo.findOne({ where: { userId: user.id, date: "2026-03-13" } });
  if (!dayPlan) {
    const createdDayPlan = dayPlanRepo.create({
      userId: user.id,
      date: "2026-03-13",
      availableMinutes: 180,
      status: DayPlanStatus.ACTIVE
    });
    dayPlan = await dayPlanRepo.save(createdDayPlan);

    await dayPlanItemRepo.save(
      tasks.slice(0, 2).map((task, index) =>
        dayPlanItemRepo.create({
          dayPlanId: dayPlan!.id,
          taskId: task.id,
          orderIndex: index,
          plannedMinutes: task.estimatedMinutes
        })
      )
    );
  }

  const existingCheckin = await checkinRepo.findOne({ where: { userId: user.id, date: "2026-03-13" } });
  if (!existingCheckin) {
    await checkinRepo.save(
      checkinRepo.create({
        userId: user.id,
        date: "2026-03-13",
        wins: "Defined the MVP workflow clearly.",
        blockers: "Need a tighter API validation test loop.",
        mood: 7,
        energy: 6,
        notes: "Best work window is 7am to 10am."
      })
    );
  }

  console.log("Seed complete");
  console.log("email: demo@lifepilot.app");
  console.log("password: Password123");

  await AppDataSource.destroy();
};

void seed().catch(async (error) => {
  console.error("Seed failed", error);
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
  process.exit(1);
});
