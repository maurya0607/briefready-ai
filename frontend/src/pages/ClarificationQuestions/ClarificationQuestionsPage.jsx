import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext';
import Button from '../../components/Button';

export default function ClarificationQuestionsPage() {
  const { projectId } = useParams();
  const {
    getProjectById,
    activeProjectId,
    updateClarificationQuestions,
    addActivity,
  } = useWorkspace();

  const project = getProjectById(projectId || activeProjectId);
  const [editingId, setEditingId] = useState(null);
  const [draftText, setDraftText] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  if (!project || !project.analysis) {
    return (
      <div className="max-w-4xl mx-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center">
        <p className="font-headline text-headline-md text-light-on-surface">
          No clarification questions available
        </p>
        <Button to="/new-analysis" variant="primary" className="mt-4">
          Start New Analysis
        </Button>
      </div>
    );
  }

  const questions = project.analysis.clarificationQuestions || [];
  const resolvedCount = questions.filter((q) => q.resolved).length;

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2200);
  };

  const handleToggleResolve = (qId) => {
    const updated = questions.map((q) =>
      q.id === qId ? { ...q, resolved: !q.resolved } : q
    );
    updateClarificationQuestions(project.id, updated);
  };

  const handleStartEdit = (q) => {
    setEditingId(q.id);
    setDraftText(q.question);
  };

  const handleSaveEdit = (qId) => {
    if (draftText.trim()) {
      const updated = questions.map((q) =>
        q.id === qId ? { ...q, question: draftText.trim() } : q
      );
      updateClarificationQuestions(project.id, updated);
    }
    setEditingId(null);
    setDraftText('');
  };

  const handleCopyOne = async (text) => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
      showToast('Copied question to clipboard');
    } catch {
      showToast('Copied question');
    }
  };

  const handleCopyAll = async () => {
    const allText = questions
      .map((q, idx) => `${idx + 1}. ${q.question}`)
      .join('\n');
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(allText);
    } catch {
      // Ignore clipboard error
    }
    addActivity(
      `Copied ${questions.length} clarification questions for`,
      project.clientName
    );
    showToast(`Copied all ${questions.length} questions`);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg">
      {/* Contextual Header */}
      <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-gutter-md">
        <div>
          <div className="flex items-center gap-2 text-light-on-surface-variant mb-1">
            <Link
              to={`/analysis-results/${project.id}`}
              className="font-body text-label-md hover:text-light-primary inline-flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Analysis</span>
            </Link>
            <span className="text-light-outline">·</span>
            <span className="font-body text-label-md text-light-on-surface">
              {project.projectName}
            </span>
          </div>
          <h1 className="font-headline text-display-md text-light-on-surface text-balance">
            Questions to Ask the Client
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-1">
            Edit, copy, and track the clarification questions needed before locking the final project brief.
          </p>
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Button variant="primary" onClick={handleCopyAll} disabled={questions.length === 0}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              content_copy
            </span>
            <span>Copy All Questions</span>
          </Button>
        </div>
      </header>

      {/* Status Bar & Toast */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-4 py-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">
            checklist
          </span>
          <span className="font-body text-label-lg text-light-on-surface tabular-nums">
            {resolvedCount} of {questions.length} questions resolved
          </span>
        </div>
        {toastMsg && (
          <span className="inline-flex items-center gap-1.5 font-body text-label-md text-success" role="status">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              check_circle
            </span>
            <span>{toastMsg}</span>
          </span>
        )}
      </div>

      {/* Editable Question Cards */}
      <section aria-label="Clarification question list" className="flex flex-col gap-gutter-md">
        {questions.map((q) => {
          const isEditing = editingId === q.id;
          return (
            <article
              key={q.id}
              className={`border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change ${
                q.resolved
                  ? 'bg-light-surface-container-low opacity-85'
                  : 'bg-light-surface-container-lowest shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id={`check-${q.id}`}
                  checked={q.resolved}
                  onChange={() => handleToggleResolve(q.id)}
                  className="mt-1 w-4 h-4 rounded border-light-outline text-light-primary focus:ring-light-primary cursor-pointer"
                  aria-label={`Mark question resolved: ${q.question}`}
                />
                <div className="flex-1 min-w-0">
                  {!isEditing ? (
                    <label
                      htmlFor={`check-${q.id}`}
                      className={`block font-body text-title-md cursor-pointer ${
                        q.resolved
                          ? 'text-light-on-surface-variant line-through'
                          : 'text-light-on-surface'
                      }`}
                    >
                      {q.question}
                    </label>
                  ) : (
                    <textarea
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      rows={2}
                      autoFocus
                      className="w-full rounded border border-light-primary bg-light-surface-container-lowest p-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                    />
                  )}
                  <p className="font-body text-body-sm text-light-on-surface-variant mt-2">
                    <span className="font-medium text-light-on-surface">Why this is needed:</span>{' '}
                    {q.reason}
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                <span
                  className={`font-body text-label-md ${
                    q.resolved ? 'text-on-success-container' : 'text-light-outline'
                  }`}
                >
                  {q.resolved && q.resolvedNote ? q.resolvedNote : q.category}
                </span>

                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => (isEditing ? handleSaveEdit(q.id) : handleStartEdit(q))}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-body text-label-md transition-colors duration-state-change cursor-pointer ${
                      q.resolved
                        ? 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                        : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      {isEditing ? 'check' : 'edit'}
                    </span>
                    <span>{isEditing ? 'Save' : 'Edit'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyOne(q.question)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary-tint text-light-on-primary-tint font-body text-label-md hover:bg-light-surface-variant transition-colors duration-state-change cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      content_copy
                    </span>
                    <span>Copy</span>
                  </button>
                </div>
              </footer>
            </article>
          );
        })}
      </section>
    </div>
  );
}
