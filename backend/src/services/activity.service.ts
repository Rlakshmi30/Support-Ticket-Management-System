
import * as activityRepository from '../repositories/activity.repository.js';

export const logActivity = (
  ticketId: string,
  userId: string,
  eventType: string,
  description: string
) => {
  return activityRepository.createActivityLog(
    ticketId,
    userId,
    eventType,
    description
  );
};

export const getActivityService = (ticketId: string) => {
  return activityRepository.getActivityLogs(ticketId);
};
