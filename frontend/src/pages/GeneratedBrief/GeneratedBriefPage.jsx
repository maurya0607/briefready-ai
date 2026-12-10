import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useWorkspace } from '../../context/WorkspaceContext';
import { buildDemoAnalysis } from '../../services/demoData';
import Button from '../../components/Button';
import DemoBanner from '../../components/DemoBanner';

export default function GeneratedBriefPage() {
  const { projectId } = useParams();
  const { user } = useAuth();
  const {
    getProjectById,
    activeProjectId,
    updateProjectBrief,
    addActivity,
  } = useWorkspace();

  const project = getProjectById(projectId || activeProjectId);
  const [sections, setSections] = useState([]);
  const [editingSectionId, setEditingSectionId] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  useEffect(() => {
    if (project?.briefSections) {
      setSections(structuredClone(project.briefSections));
      setEditingSectionId(null);
    }
  }, [project?.id, project?.briefSections]);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center">
        <p className="font-headline text-headline-md text-light-on-surface">
          No project brief selected
        </p>
        <p className="font-body text-body-md text-light-on-surface-variant mt-1">
          Create a new analysis or select a saved brief to view and edit it.
        </p>
        <div className="flex justify-center gap-3 mt-4">
          <Button to="/dashboard" variant="secondary">
            Back to Dashboard
          </Button>
          <Button to="/new-analysis" variant="primary">
            New Analysis
          </Button>
        </div>
      </div>
    );
  }

  const showFeedback = (msg) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(''), 2600);
  };

  const handleSectionChange = (id, value) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, content: value } : sec))
    );
  };

  const handleSaveBrief = () => {
    updateProjectBrief(project.id, sections);
    setEditingSectionId(null);
    showFeedback('Brief saved to Saved Briefs');
  };

  const handleCopyBrief = async () => {
    const text = [
      `${project.projectName} — Project Brief`,
      `Client: ${project.clientName} (${project.version || 'v1.0'})`,
      '',
      ...sections.map((s) => `${s.title}\n${s.content}\n`),
    ].join('\n');

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      showFeedback('Full brief copied to clipboard');
    } catch {
      showFeedback('Unable to access clipboard');
    }
  };

  const handleExportPdf = () => {
    addActivity('Exported PDF brief for', project.projectName);
    showFeedback('Opening print / Save as PDF dialog...');
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const handleRegenerateBrief = () => {
    const regenerated = buildDemoAnalysis({
      projectName: project.projectName,
      clientName: project.clientName,
      requirementsText: project.requirementsText || '',
      uploadedFileName: project.uploadedFileName,
    });
    setSections(regenerated.briefSections);
    setEditingSectionId(null);
    showFeedback('Brief refreshed from latest analysis');
  };

  const authorName = user?.name || 'Alex Rivera';

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg">
      {/* Contextual Header & Document Actions */}
      <header className="no-print flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-light-on-surface-variant mb-1">
              <Link
                to={`/analysis-results/${project.id}`}
                className="font-body text-label-md hover:text-light-primary inline-flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Analysis</span>
              </Link>
              <span className="text-light-outline">·</span>
              <span className="font-body text-label-md text-light-on-surface">
                {project.clientName}
              </span>
              <span className="text-light-outline">·</span>
              <span className="font-mono text-mono-sm text-light-outline tabular-nums">
                {project.version || 'v1.0'}
              </span>
            </div>
            <h1 className="font-headline text-display-md text-light-on-surface text-balance">
              {project.projectName} — Project Brief
            </h1>
          </div>

          {feedbackMsg && (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success-container text-on-success-container font-body text-label-md shrink-0"
              role="status"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                check_circle
              </span>
              <span>{feedbackMsg}</span>
            </span>
          )}
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm p-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <Button variant="primary" onClick={handleSaveBrief} className="py-2">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>Save Brief</span>
            </Button>
            <Button variant="secondary" onClick={handleExportPdf} className="px-3.5 py-2">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                picture_as_pdf
              </span>
              <span>Export PDF</span>
            </Button>
            <Button variant="secondary" onClick={handleCopyBrief} className="px-3.5 py-2">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                content_copy
              </span>
              <span>Copy Brief</span>
            </Button>
          </div>
          <Button variant="ghost" onClick={handleRegenerateBrief} className="px-3.5 py-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              refresh
            </span>
            <span>Regenerate Brief</span>
          </Button>
        </div>

        <DemoBanner message="Edits are saved locally in your browser (Demo Mode). Export PDF uses your browser's print-to-PDF engine." />
      </header>

      {/* Document-Style Editable Brief */}
      <article
        id="brief-document"
        className="print-only-document bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-xl"
      >
        {/* Document Metadata Header */}
        <div className="pb-6 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <p className="font-body text-label-md text-light-primary uppercase tracking-wide">
              PROJECT BRIEF · {project.clientName}
            </p>
            <p className="font-body text-body-sm text-light-outline mt-1 tabular-nums">
              Prepared by {authorName} · Updated {project.lastUpdated} · Click any section below to edit
            </p>
          </div>
          <span className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint font-body text-label-md">
            Editable Document
          </span>
        </div>

        {sections.map((section) => {
          const isEditing = editingSectionId === section.id;
          return (
            <section key={section.id} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  {section.title}
                </h2>
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => setEditingSectionId(null)}
                    className="no-print font-body text-label-md text-light-primary hover:underline cursor-pointer"
                  >
                    Done editing
                  </button>
                )}
              </div>

              {isEditing ? (
                <textarea
                  value={section.content}
                  onChange={(e) => handleSectionChange(section.id, e.target.value)}
                  onBlur={() => setEditingSectionId(null)}
                  autoFocus
                  rows={Math.max(3, section.content.split('\n').length + 1)}
                  className="w-full rounded border border-light-primary bg-light-surface-container-low/80 p-2.5 -mx-2 font-body text-body-md text-light-on-surface-variant leading-relaxed focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setEditingSectionId(section.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setEditingSectionId(section.id);
                    }
                  }}
                  aria-label={`Edit ${section.title}`}
                  className="font-body text-body-md text-light-on-surface-variant leading-relaxed whitespace-pre-line rounded p-2 -mx-2 hover:bg-light-surface-container-low/60 focus:bg-light-surface-container-low/80 focus:outline-none focus:ring-2 focus:ring-light-primary/20 cursor-text"
                >
                  {section.content}
                </div>
              )}
            </section>
          );
        })}
      </article>

      {/* Bottom Navigation Footer */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-primary"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Overview Dashboard</span>
        </Link>
        <Link
          to={`/analysis-results/${project.id}`}
          className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline"
        >
          <span>View Requirement Analysis</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            arrow_forward
          </span>
        </Link>
      </div>
    </div>
  );
}
