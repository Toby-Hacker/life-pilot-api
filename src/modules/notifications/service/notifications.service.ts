export class NotificationsService {
  getSettings(): { planningReminderEnabled: boolean; checkinReminderEnabled: boolean } {
    return {
      planningReminderEnabled: true,
      checkinReminderEnabled: true
    };
  }

  updateSettings(input: {
    planningReminderEnabled?: boolean;
    checkinReminderEnabled?: boolean;
  }): { planningReminderEnabled: boolean; checkinReminderEnabled: boolean } {
    return {
      planningReminderEnabled: input.planningReminderEnabled ?? true,
      checkinReminderEnabled: input.checkinReminderEnabled ?? true
    };
  }
}

export const notificationsService = new NotificationsService();
