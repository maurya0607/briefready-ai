import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext';
import Header from '../../components/Header';
import Button from '../../components/Button';
import DemoBanner from '../../components/DemoBanner';

export default function AnalysisResultsPage() {
  const { projectId } = useParams();
  const { getProjectById, activeProjectId, addActivity } = useWorkspace();
  const project = getProjectById(projectId || activeProjectId);
  const [copiedId, setCopiedId] = useState('');

  if (!project || !project.analysis) {
    return (
      <div className="max-w-[1120px] mx-auto flex flex-col gap-gutter-lg">
        <Header
          title="Analysis Results"
          subtitle="Review confirmed scope, ambiguities, and missing client details."
        />
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center shadow-sm flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-[36px] text-light-outline" aria-hidden="true">
            fact_check
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            No analysis found yet
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Submit client requirements or load a sample request to view extracted scope and clarification questions.
          </p>
          <Button to="/new-analysis" variant="primary" className="mt-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Start New Analysis</span>
          </Button>
        </div>
      </div>
    );
  }

  const { confirmed = [], unclear = [], missing = [], clarificationQuestions = [], completenessScore = 0 } =
    project.analysis;

  const handleCopy = async (text, id) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCopyAllQuestions = async () => {
    const formatted = clarificationQuestions
      .map((q, idx) => `${idx + 1}. ${q.question}`)
      .join('\n');
    await handleCopy(formatted, 'all');
    addActivity(
      `Copied ${clarificationQuestions.length} clarification questions for`,
      project.clientName
    );
  };

  return (
    <div className="max-w-[1120px] mx-auto flex flex-col gap-gutter-lg">
      {/* Contextual Header */}
      <Header
        breadcrumb={
          <div className="flex items-center gap-2 text-light-on-surface-variant">
            <Link to="/dashboard" className="font-body text-label-md hover:text-light-primary">
              Projects
            </Link>
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              chevron_right
            </span>
            <span className="font-body text-label-md text-light-on-surface">
              {project.clientName}
            </span>
          </div>
        }
        title={`${project.projectName} — Analysis`}
        actions={
          <>
            <Button
              to={`/clarification-questions/${project.id}`}
              variant="secondary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                quiz
              </span>
              <span>Clarification Questions ({clarificationQuestions.length})</span>
            </Button>
            <Button to={`/generated-brief/${project.id}`} variant="primary">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                article
              </span>
              <span>View Project Brief</span>
            </Button>
          </>
        }
      />

      {project.isDemo && (
        <DemoBanner message="This analysis was generated in Demo Mode for preview purposes while backend AI integration is pending." />
      )}

      {/* Completeness Indicator Card */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md mb-4">
          <div>
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Brief Completeness Score
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5">
              {completenessScore}% of critical project details were captured from the client&apos;s message. Resolve {missing.length} missing {missing.length === 1 ? 'item' : 'items'} to reach 100%.
            </p>
          </div>
          <div className="flex items-baseline gap-2 shrink-0">
            <span className="font-headline text-display-md text-light-primary tabular-nums">
              {completenessScore}%
            </span>
            <span className="font-body text-label-md text-light-outline">available</span>
          </div>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden"
          role="progressbar"
          aria-valuenow={completenessScore}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Brief completeness ${completenessScore} percent`}
        >
          <div
            className="h-full bg-light-primary rounded-full transition-all duration-300"
            style={{ width: `${completenessScore}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg mt-4 pt-4 border-t border-light-outline-variant">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
            <span className="font-body text-label-md text-light-on-surface tabular-nums">
              {confirmed.length} Confirmed
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-warning" aria-hidden="true" />
            <span className="font-body text-label-md text-light-on-surface tabular-nums">
              {unclear.length} Unclear
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-light-error" aria-hidden="true" />
            <span className="font-body text-label-md text-light-on-surface tabular-nums">
              {missing.length} Missing
            </span>
          </div>
        </div>
      </section>

      {/* Three Organized Analysis Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-start">
        {/* 1. Confirmed Requirements */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-success" aria-hidden="true">
                check_circle
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Confirmed Requirements
              </h2>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-mono text-mono-sm tabular-nums">
              {confirmed.length}
            </span>
          </header>

          {confirmed.length === 0 ? (
            <p className="font-body text-body-sm text-light-outline py-2">
              No confirmed requirements identified yet.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {confirmed.map((item) => (
                <li
                  key={item.id}
                  className="p-3 rounded bg-light-surface-container-low/70 border border-light-outline-variant/60"
                >
                  <p className="font-body text-title-md text-light-on-surface">{item.title}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 2. Unclear Requirements / Ambiguities */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-warning" aria-hidden="true">
                help
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Unclear Requirements
              </h2>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container font-mono text-mono-sm tabular-nums">
              {unclear.length}
            </span>
          </header>

          {unclear.length === 0 ? (
            <p className="font-body text-body-sm text-light-outline py-2">
              No ambiguities detected in this request.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {unclear.map((item) => (
                <li
                  key={item.id}
                  className="p-3 rounded bg-warning-container/25 border border-warning/20"
                >
                  <p className="font-body text-title-md text-light-on-surface">{item.title}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 3. Missing Information */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-error" aria-hidden="true">
                error_outline
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Missing Information
              </h2>
            </div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-mono text-mono-sm tabular-nums">
              {missing.length}
            </span>
          </header>

          {missing.length === 0 ? (
            <p className="font-body text-body-sm text-light-outline py-2">
              All core project details are present.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {missing.map((item) => (
                <li
                  key={item.id}
                  className="p-3 rounded bg-light-error-container/30 border border-light-error/20"
                >
                  <p className="font-body text-title-md text-light-on-surface">{item.title}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 4. Client Clarification Questions Preview & Copy Section */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-light-outline-variant">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-[20px] text-light-primary" aria-hidden="true">
              quiz
            </span>
            <div>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Client Clarification Questions
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Copy questions to send to {project.clientName} or open the full checklist editor.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {clarificationQuestions.length > 0 && (
              <Button variant="tint" onClick={handleCopyAllQuestions} className="px-3 py-1.5 text-label-md">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {copiedId === 'all' ? 'check' : 'content_copy'}
                </span>
                <span>{copiedId === 'all' ? 'Copied all' : 'Copy All Questions'}</span>
              </Button>
            )}
            <Link
              to={`/clarification-questions/${project.id}`}
              className="font-body text-label-md text-light-primary hover:underline px-2 py-1"
            >
              Open full editor
            </Link>
          </div>
        </header>

        {clarificationQuestions.length === 0 ? (
          <p className="font-body text-body-sm text-light-outline">
            No pending clarification questions for this project.
          </p>
        ) : (
          <ul className="divide-y divide-light-outline-variant">
            {clarificationQuestions.map((q, index) => (
              <li key={q.id} className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-body text-title-md text-light-on-surface">
                    <span className="font-mono text-mono-sm text-light-outline mr-2">
                      0{index + 1}
                    </span>
                    <span className={q.resolved ? 'line-through text-light-on-surface-variant' : ''}>
                      {q.question}
                    </span>
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                    {q.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(q.question, q.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary-tint text-light-on-primary-tint font-body text-label-md hover:bg-light-surface-variant transition-colors duration-state-change shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {copiedId === q.id ? 'check' : 'content_copy'}
                  </span>
                  <span>{copiedId === q.id ? 'Copied' : 'Copy'}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
