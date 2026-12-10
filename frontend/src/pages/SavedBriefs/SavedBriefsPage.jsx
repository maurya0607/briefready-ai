import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext';
import Header from '../../components/Header';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import DemoBanner from '../../components/DemoBanner';

const STATUS_FILTERS = ['All', 'Brief Ready', 'Clarifications', 'Completed', 'Needs Review'];

export default function SavedBriefsPage() {
  const { projects, deleteProject } = useWorkspace();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = projects.filter((proj) => {
    const matchesStatus = statusFilter === 'All' || proj.status === statusFilter;
    const query = search.trim().toLowerCase();
    const matchesQuery =
      !query ||
      proj.projectName.toLowerCase().includes(query) ||
      proj.clientName.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="max-w-[1120px] mx-auto flex flex-col gap-gutter-lg">
      <Header
        title="Saved Briefs"
        subtitle="Open, edit, or export your generated project briefs and requirement analyses."
        actions={
          <Button to="/new-analysis" variant="primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>New Analysis</span>
          </Button>
        }
      />

      <DemoBanner message="Briefs are persisted locally in browser storage (Demo Mode) until backend database persistence is connected." />

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <span
            className="material-symbols-outlined text-[18px] text-light-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project or client name..."
            aria-label="Search saved briefs"
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-3 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded font-body text-label-md transition-colors duration-state-change cursor-pointer ${
                statusFilter === status
                  ? 'bg-light-primary-tint text-light-on-primary-tint'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Brief Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center shadow-sm">
          <span className="material-symbols-outlined text-[32px] text-light-outline mb-2" aria-hidden="true">
            folder_open
          </span>
          <p className="font-body text-title-md text-light-on-surface">
            No matching briefs found
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
            Try clearing your filter or create a new project analysis.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-body text-label-md text-light-outline">
                    {proj.clientName} · <span className="font-mono">{proj.version || 'v1.0'}</span>
                  </p>
                  <h2 className="font-headline text-headline-md text-light-on-surface mt-0.5 truncate">
                    {proj.projectName}
                  </h2>
                </div>
                <StatusBadge label={proj.status} variant={proj.statusVariant} />
              </div>

              <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-2">
                {proj.briefSections?.[0]?.content || proj.requirementsText}
              </p>

              <footer className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant">
                <span className="font-body text-body-sm text-light-outline tabular-nums">
                  Updated {proj.lastUpdated}
                </span>

                <div className="flex items-center gap-3">
                  <Link
                    to={`/analysis-results/${proj.id}`}
                    className="font-body text-label-md text-light-on-surface-variant hover:text-light-primary"
                  >
                    Analysis
                  </Link>
                  <Link
                    to={`/generated-brief/${proj.id}`}
                    className="font-body text-label-md text-light-primary hover:underline"
                  >
                    Open Brief
                  </Link>
                  {projects.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteProject(proj.id)}
                      aria-label={`Delete ${proj.projectName}`}
                      className="text-light-outline hover:text-light-error transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        delete_outline
                      </span>
                    </button>
                  )}
                </div>
              </footer>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
