import { useQuery } from '@tanstack/react-query';
import { scheduleQueryKeys } from '@/features/schedule/application/query-keys';
import { scheduleApi } from '@/features/schedule/infrastructure/schedule-api';

export const SchedulePage = () => {
  const scheduleQuery = useQuery({
    queryKey: scheduleQueryKeys.list(),
    queryFn: scheduleApi.list,
  });

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">Protected schedule surface placeholder.</p>
      </header>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">Schedules</h2>
        <pre className="mt-3 overflow-auto rounded-md bg-slate-950 p-4 text-sm text-slate-100">
          {JSON.stringify(scheduleQuery.data ?? [], null, 2)}
        </pre>
      </div>
    </section>
  );
};
