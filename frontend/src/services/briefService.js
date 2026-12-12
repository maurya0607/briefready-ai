import {
  INITIAL_DEMO_PROJECTS,
  INITIAL_RECENT_ACTIVITY,
  buildDemoAnalysis,
} from './demoData';
import { apiRequest } from './apiClient';

const PROJECTS_KEY = 'briefready_demo_projects_v1';
const ACTIVITY_KEY = 'briefready_demo_activity_v1';

function slugify(text) {
  return (
    (text || 'untitled-project')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'untitled-project'
  );
}

function formatToday() {
  return new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function loadProjects() {
  try {
    const raw = window.localStorage.getItem(PROJECTS_KEY);
    if (!raw) return structuredClone(INITIAL_DEMO_PROJECTS);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : structuredClone(INITIAL_DEMO_PROJECTS);
  } catch {
    return structuredClone(INITIAL_DEMO_PROJECTS);
  }
}

export function saveProjects(projects) {
  try {
    window.localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function loadActivity() {
  try {
    const raw = window.localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return structuredClone(INITIAL_RECENT_ACTIVITY);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : structuredClone(INITIAL_RECENT_ACTIVITY);
  } catch {
    return structuredClone(INITIAL_RECENT_ACTIVITY);
  }
}

export function saveActivity(activity) {
  try {
    window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activity));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function resetDemoWorkspace() {
  window.localStorage.removeItem(PROJECTS_KEY);
  window.localStorage.removeItem(ACTIVITY_KEY);
  return {
    projects: structuredClone(INITIAL_DEMO_PROJECTS),
    activity: structuredClone(INITIAL_RECENT_ACTIVITY),
  };
}

/**
 * Runs Demo Mode requirement analysis.
 * Future backend integration point: POST /api/analyze
 */
export async function analyzeRequirementsDemo({
  projectName,
  clientName,
  requirementsText,
  uploadedFileName,
}) {
  let analysis;
  let briefSections;

  try {
    const res = await apiRequest('/analyze', {
      method: 'POST',
      body: JSON.stringify({ projectRequest: requirementsText }),
      timeoutMs: 15000,
    });

    if (res?.success && res?.data) {
      analysis = res.data.analysis;
      briefSections = {
        overview: res.data.brief?.title || 'Project Brief',
        confirmedRequirements: res.data.brief?.confirmedRequirements || [],
        unresolvedItems: res.data.brief?.unresolvedItems || [],
        checklist: res.data.brief?.checklist || [],
        clientQuestions: res.data.brief?.clientQuestions || [],
      };

      // Persist analyzed brief to MongoDB in background
      apiRequest('/briefs', {
        method: 'POST',
        body: JSON.stringify({
          projectName: projectName?.trim() || 'Untitled Project',
          clientName: clientName?.trim() || 'Client',
          projectRequest: requirementsText,
          analysis: res.data.analysis,
          brief: res.data.brief,
        }),
        timeoutMs: 8000,
      }).catch(() => {});
    }
  } catch {
    // Fallback to local demo analysis when backend is offline
  }

  if (!analysis || !briefSections) {
    const fallback = buildDemoAnalysis({
      projectName,
      clientName,
      requirementsText,
      uploadedFileName,
    });
    analysis = fallback.analysis;
    briefSections = fallback.briefSections;
  }

  const baseId = slugify(projectName);
  const uniqueId = `${baseId}-${Date.now().toString().slice(-4)}`;
  const hasUnclearOrMissing =
    analysis.unclear.length > 0 || analysis.missing.length > 0;

  return {
    id: uniqueId,
    projectName: projectName.trim(),
    clientName: clientName.trim(),
    status: hasUnclearOrMissing ? 'Needs Review' : 'Brief Ready',
    statusVariant: hasUnclearOrMissing ? 'warning' : 'status',
    lastUpdated: formatToday(),
    version: 'v1.0',
    actionLabel: 'View Analysis',
    actionRoute: `/analysis-results/${uniqueId}`,
    requirementsText: requirementsText.trim(),
    uploadedFileName: uploadedFileName || null,
    analysis,
    briefSections,
    isDemo: true,
  };
}
