import { httpClient } from '@/shared/lib/http/http-client';

export interface ScheduleItem {
  id: string;
  title: string;
  startsAt: string;
}

export const scheduleApi = {
  list: (): Promise<ScheduleItem[]> => {
    return httpClient.get<ScheduleItem[]>('/schedules');
  },
};
