import { SchedulePage } from '@/features/schedule/ui/schedule-page';

export const DashboardPage = () => {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <SchedulePage />
      </div>
    </main>
  );
};
