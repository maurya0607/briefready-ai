import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function ProjectTable({ projects }) {
  if (!projects || projects.length === 0) {
    return (
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center shadow-sm">
        <span className="material-symbols-outlined text-[32px] text-light-outline mb-2" aria-hidden="true">
          folder_off
        </span>
        <p className="font-body text-title-md text-light-on-surface">No projects yet</p>
        <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
          Start a new analysis to see your projects here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
            <tr>
              <th scope="col" className="px-4 py-3.5 font-body text-label-md text-light-on-surface-variant">
                Project name
              </th>
              <th scope="col" className="px-4 py-3.5 font-body text-label-md text-light-on-surface-variant">
                Client
              </th>
              <th scope="col" className="px-4 py-3.5 font-body text-label-md text-light-on-surface-variant">
                Status
              </th>
              <th scope="col" className="px-4 py-3.5 font-body text-label-md text-light-on-surface-variant">
                Last updated
              </th>
              <th scope="col" className="px-4 py-3.5 text-right font-body text-label-md text-light-on-surface-variant">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant">
            {projects.map((project) => (
              <tr
                key={project.id}
                className="hover:bg-light-surface-container-low/60 transition-colors duration-state-change"
              >
                <td className="px-4 py-4 font-body text-title-md text-light-on-surface">
                  {project.projectName}
                </td>
                <td className="px-4 py-4 font-body text-body-md text-light-on-surface-variant">
                  {project.clientName}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <StatusBadge label={project.status} variant={project.statusVariant} />
                </td>
                <td className="px-4 py-4 font-body text-body-sm text-light-outline tabular-nums whitespace-nowrap">
                  {project.lastUpdated}
                </td>
                <td className="px-4 py-4 text-right whitespace-nowrap">
                  <Link
                    to={project.actionRoute || `/analysis-results/${project.id}`}
                    className="font-body text-label-md text-light-primary hover:underline whitespace-nowrap"
                  >
                    {project.actionLabel || 'Open'}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
