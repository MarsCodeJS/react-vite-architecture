export const scheduleQueryKeys = {
  all: ['schedule'] as const,
  list: () => [...scheduleQueryKeys.all, 'list'] as const,
};
