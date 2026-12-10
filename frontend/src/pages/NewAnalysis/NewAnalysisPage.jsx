import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useWorkspace } from '../../context/WorkspaceContext';
import { SAMPLE_REQUEST_INPUT } from '../../services/demoData';
import Header from '../../components/Header';
import FormInput from '../../components/FormInput';
import TextArea from '../../components/TextArea';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import LoadingState from '../../components/LoadingState';
import ErrorMessage from '../../components/ErrorMessage';

export default function NewAnalysisPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { runAnalysis } = useWorkspace();

  const [projectName, setProjectName] = useState('');
  const [clientName, setClientName] = useState('');
  const [requirementsText, setRequirementsText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Pre-fill if navigated from Templates page
  useEffect(() => {
    const template = location.state?.template;
    if (template) {
      setProjectName(template.projectName || '');
      setClientName(template.clientName || '');
      setRequirementsText(template.requirementsText || '');
      setFieldErrors({});
      setFormError('');
    }
  }, [location.state]);

  const handleLoadSample = () => {
    setProjectName(SAMPLE_REQUEST_INPUT.projectName);
    setClientName(SAMPLE_REQUEST_INPUT.clientName);
    setRequirementsText(SAMPLE_REQUEST_INPUT.requirementsText);
    setSelectedFile(null);
    setFieldErrors({});
    setFormError('');
  };

  const handleFileSelect = (fileData) => {
    setSelectedFile(fileData);
    setFormError('');
    if (!fileData.isBinaryOnly && fileData.extractedText && !requirementsText.trim()) {
      setRequirementsText(fileData.extractedText);
      setFieldErrors((prev) => ({ ...prev, requirementsText: '' }));
    }
  };

  const handleFileClear = () => {
    setSelectedFile(null);
    setFormError('');
  };

  const validate = () => {
    const errors = {};
    if (!projectName.trim()) {
      errors.projectName = 'Please enter a project name.';
    }
    if (!clientName.trim()) {
      errors.clientName = 'Please enter a client name.';
    }

    const hasText = requirementsText.trim().length > 0;
    if (!hasText && selectedFile?.isBinaryOnly) {
      errors.requirementsText =
        'PDF/DOCX parsing requires the backend document service (not yet connected). Paste requirements here or upload a .txt / .md file to analyze.';
    } else if (!hasText) {
      errors.requirementsText =
        'Please paste client requirements or upload a .txt / .md document before analyzing.';
    } else if (requirementsText.trim().length < 20) {
      errors.requirementsText =
        'Please provide at least 20 characters of requirements so gaps can be identified.';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isAnalyzing) return;

    setFormError('');
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsAnalyzing(true);
    try {
      const createdProject = await runAnalysis({
        projectName,
        clientName,
        requirementsText,
        uploadedFileName: selectedFile?.name || null,
      });
      navigate(`/analysis-results/${createdProject.id}`);
    } catch (err) {
      setFormError(err?.message || 'Analysis failed. Please try again.');
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg">
      {/* Page Header */}
      <Header
        title="New Project Analysis"
        subtitle="Submit raw client messages or project notes to surface gaps and generate a structured brief."
        actions={
          <button
            type="button"
            onClick={handleLoadSample}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low font-body text-label-md transition-colors duration-state-change shrink-0 cursor-pointer disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              content_paste
            </span>
            <span>Insert sample request</span>
          </button>
        }
      />

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg sm:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
      >
        <ErrorMessage message={formError} onDismiss={() => setFormError('')} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          <FormInput
            id="project-name-input"
            label="Project name"
            type="text"
            placeholder="e.g., B2B Onboarding Portal"
            value={projectName}
            disabled={isAnalyzing}
            error={fieldErrors.projectName}
            onChange={(e) => {
              setProjectName(e.target.value);
              if (fieldErrors.projectName) {
                setFieldErrors((prev) => ({ ...prev, projectName: '' }));
              }
            }}
          />

          <FormInput
            id="client-name-input"
            label="Client name"
            type="text"
            icon="business"
            placeholder="e.g., Northstar Logistics"
            value={clientName}
            disabled={isAnalyzing}
            error={fieldErrors.clientName}
            onChange={(e) => {
              setClientName(e.target.value);
              if (fieldErrors.clientName) {
                setFieldErrors((prev) => ({ ...prev, clientName: '' }));
              }
            }}
          />
        </div>

        <TextArea
          id="requirements-textarea"
          label="Client requirements & notes"
          rows={11}
          value={requirementsText}
          disabled={isAnalyzing}
          error={fieldErrors.requirementsText}
          placeholder="Paste your client's message, project requirements, email, or notes here..."
          onChange={(e) => {
            setRequirementsText(e.target.value);
            if (fieldErrors.requirementsText) {
              setFieldErrors((prev) => ({ ...prev, requirementsText: '' }));
            }
          }}
        />

        {selectedFile?.isBinaryOnly && (
          <div
            role="note"
            className="flex items-start gap-2.5 p-3 rounded-lg bg-warning-container/40 border border-warning/30 text-on-warning-container font-body text-body-sm"
          >
            <span className="material-symbols-outlined text-[18px] mt-0.5 shrink-0 text-warning" aria-hidden="true">
              info
            </span>
            <span>
              <strong>{selectedFile.name}</strong> is attached. In Demo Mode, binary PDF/DOCX extraction is not available because the backend upload parser is pending—please ensure your key requirements are pasted above (or upload a <code>.txt</code> / <code>.md</code> file).
            </span>
          </div>
        )}

        {/* Upload Document & Submit Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md pt-4 border-t border-light-outline-variant">
          <FileUpload
            selectedFile={selectedFile}
            onFileSelect={handleFileSelect}
            onFileClear={handleFileClear}
            onError={(msg) => setFormError(msg)}
          />

          <div className="flex items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              disabled={isAnalyzing}
              className="w-full sm:w-auto px-5"
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  isAnalyzing ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              >
                {isAnalyzing ? 'progress_activity' : 'fact_check'}
              </span>
              <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Requirements'}</span>
            </Button>
          </div>
        </div>

        <p className="font-body text-body-sm text-light-outline -mt-2">
          Note: Analysis currently runs in local Demo Mode while the backend AI endpoint is under development.
        </p>

        {/* Inline Loading / Feedback State */}
        {isAnalyzing && (
          <LoadingState
            title="Analyzing requirements and checking for gaps..."
            description="Extracting confirmed scope, unclear items, and client clarification questions."
          />
        )}
      </form>
    </div>
  );
}
