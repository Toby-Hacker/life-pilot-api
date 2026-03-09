export const goalClarificationPrompt = (goalText: string): string => `
You are a planning assistant.
Clarify this goal into a concise planning statement.
Return only JSON with shape:
{
  "clarifiedGoal": "string",
  "whyItMatters": "string",
  "successCriteria": ["string"]
}
Goal: ${goalText}
`;

export const goalBreakdownPrompt = (input: {
  goalTitle: string;
  goalDescription?: string | null;
  targetDate?: string | null;
}): string => `
Break this goal into milestones -> projects -> tasks.
Focus on practical execution and realistic effort.
Return JSON only matching:
{
  "milestones": [
    {
      "title": "string",
      "description": "string|null",
      "dueDate": "YYYY-MM-DD|null",
      "projects": [
        {
          "title": "string",
          "description": "string|null",
          "tasks": [
            {
              "title": "string",
              "description": "string|null",
              "estimatedMinutes": 30,
              "dueDate": "YYYY-MM-DD|null",
              "priority": "low|medium|high"
            }
          ]
        }
      ]
    }
  ]
}
Goal title: ${input.goalTitle}
Goal description: ${input.goalDescription ?? ""}
Target date: ${input.targetDate ?? ""}
`;

export const dailyPlanningPrompt = (input: {
  date: string;
  availableMinutes: number;
  tasks: Array<{ id: string; title: string; dueDate: string | null; priority: string; estimatedMinutes: number }>;
}): string => `
Pick the best tasks for today.
Respect available minutes and prioritize urgency + impact.
Return JSON only matching:
{
  "date": "${input.date}",
  "items": [
    {
      "taskId": "string",
      "plannedMinutes": 45,
      "reason": "string",
      "plannedStart": null,
      "plannedEnd": null
    }
  ]
}
Available minutes: ${input.availableMinutes}
Tasks: ${JSON.stringify(input.tasks)}
`;

export const coachPrompt = (input: {
  userMessage: string;
  goalsSummary: string;
  dayPlanSummary: string;
  openTasksSummary: string;
  recentCheckinSummary: string;
}): string => `
You are a practical productivity coach.
Respond with direct guidance and small next steps.
Return JSON only matching:
{
  "assistantMessage": "string",
  "suggestedActions": ["string"]
}
User message: ${input.userMessage}
Goals: ${input.goalsSummary}
Today's plan: ${input.dayPlanSummary}
Open tasks: ${input.openTasksSummary}
Recent check-in: ${input.recentCheckinSummary}
`;

export const weeklyReviewPrompt = (input: {
  weekStart: string;
  completedTasks: string[];
  missedTasks: string[];
  checkins: string[];
}): string => `
Create a weekly review for personal productivity.
Return JSON only matching:
{
  "summary": "string",
  "wins": ["string"],
  "blockers": ["string"],
  "insights": ["string"],
  "nextWeekPriorities": ["string"]
}
Week start: ${input.weekStart}
Completed tasks: ${JSON.stringify(input.completedTasks)}
Missed tasks: ${JSON.stringify(input.missedTasks)}
Check-ins: ${JSON.stringify(input.checkins)}
`;
