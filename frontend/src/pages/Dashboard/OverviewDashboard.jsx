import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import Header from '../../components/Header';
import Button from '../../components/Button';
import MetricCard from '../../components/MetricCard';
import ProjectTable from '../../components/ProjectTable';
import DemoBanner from '../../components/DemoBanner';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function OverviewDashboard() {
  const { user } = useAuth();
  const { projects, activity, metrics } = useWorkspace();

  const firstName = (user?.name || 'Alex Rivera').split(/\s+/)[0];

  return (
    <div className="max-w-[1120px] mx-auto flex flex-col gap-section">
      {/* Page Header */}
      <Header
        title={`${getGreeting()}, ${firstName}`}
        subtitle="Turn unclear requests into clear project briefs."
        actions={
          <Button to="/new-analysis" variant="primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>New Analysis</span>
          </Button>
        }
      />

      <DemoBanner message="Showing sample & locally saved workspace data. Backend AI and database sync will activate once API endpoints are ready." />

      {/* Summary Metric Cards */}
      <section aria-label="Project summary metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <MetricCard
          title="Total Projects"
          value={metrics.totalProjects}
          subtitle="+4 added this month"
          icon="folder_open"
          iconColorClass="text-light-primary"
        />
        <MetricCard
          title="Briefs Generated"
          value={metrics.briefsGenerated}
          subtitle="79% brief completion rate"
          icon="article"
          iconColorClass="text-light-primary"
        />
        <MetricCard
          title="Pending Clarifications"
          value={metrics.pendingClarifications}
          subtitle={`${metrics.openQuestionsCount} open client questions`}
          icon="help_outline"
          iconColorClass="text-warning"
        />
        <MetricCard
          title="Completed Projects"
          value={metrics.completedProjects}
          subtitle="Avg. 2.4 days to sign-off"
          icon="task_alt"
          iconColorClass="text-success"
        />
      </section>

      {/* Recent Projects Table + Right Column (Quick Action & Activity) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        {/* Recent Projects Table */}
        <section className="xl:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Recent Projects
            </h2>
            <Link
              to="/saved-briefs"
              className="font-body text-label-md text-light-primary hover:underline"
            >
              View all briefs
            </Link>
          </div>

          <ProjectTable projects={projects.slice(0, 6)} />
        </section>

        {/* Quick Action & Recent Activity */}
        <aside className="xl:col-span-4 flex flex-col gap-gutter-lg">
          {/* Quick Action Card */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-light-primary-tint text-light-on-primary-tint flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  post_add
                </span>
              </div>
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Start a new analysis
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Paste an email, Slack thread, or RFP.
                </p>
              </div>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              BriefReady flags missing scope details, drafts client clarification questions, and structures a 12-section brief in seconds.
            </p>
            <Button to="/new-analysis" variant="primary" className="w-full">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span>New Project Analysis</span>
            </Button>
          </div>

          {/* Recent Activity Section */}
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Recent Activity
            </h2>
            <ul className="flex flex-col gap-gutter-md divide-y divide-light-outline-variant">
              {activity.slice(0, 5).map((item, idx) => (
                <li
                  key={item.id}
                  className={`flex items-start gap-3 ${idx === 0 ? 'pt-0' : 'pt-3'}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${item.dotColor || 'bg-light-primary'} mt-2 shrink-0`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-body text-body-md text-light-on-surface">
                      {item.text} <span className="font-medium">{item.project}</span>
                    </p>
                    <p className="font-body text-body-sm text-light-outline mt-0.5 tabular-nums">
                      {item.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
