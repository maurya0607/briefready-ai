import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  loadProjects,
  saveProjects,
  loadActivity,
  saveActivity,
  analyzeRequirementsDemo,
  resetDemoWorkspace,
} from '../services/briefService';

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [projects, setProjects] = useState(() => loadProjects());
  const [activity, setActivity] = useState(() => loadActivity());
  const [activeProjectId, setActiveProjectId] = useState(
    () => loadProjects()[0]?.id || 'b2b-onboarding-portal'
  );

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    saveActivity(activity);
  }, [activity]);

  const addActivity = useCallback((text, project) => {
    const entry = {
      id: `act-${Date.now()}`,
      text,
      project,
      time: 'Just now',
      dotColor: 'bg-light-primary',
    };
    setActivity((prev) => [entry, ...prev].slice(0, 8));
  }, []);

  const getProjectById = useCallback(
    (id) => {
      if (!id) return projects[0] || null;
      return projects.find((p) => p.id === id) || projects[0] || null;
    },
    [projects]
  );

  const runAnalysis = useCallback(
    async (payload) => {
      const created = await analyzeRequirementsDemo(payload);
      setProjects((prev) => [created, ...prev]);
      setActiveProjectId(created.id);
      addActivity('Analyzed requirements for', created.projectName);
      return created;
    },
    [addActivity]
  );

  const updateProjectBrief = useCallback(
    (projectId, updatedSections) => {
      const today = new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      setProjects((prev) =>
        prev.map((proj) =>
          proj.id === projectId
            ? {
                ...proj,
                briefSections: updatedSections,
                status: 'Brief Ready',
                statusVariant: 'status',
                lastUpdated: today,
                actionLabel: 'Open Brief',
                actionRoute: `/generated-brief/${proj.id}`,
              }
            : proj
        )
      );
      const target = projects.find((p) => p.id === projectId);
      if (target) {
        addActivity('Saved brief updates for', target.projectName);
      }
    },
    [projects, addActivity]
  );

  const updateClarificationQuestions = useCallback(
    (projectId, updatedQuestions) => {
      setProjects((prev) =>
        prev.map((proj) =>
          proj.id === projectId
            ? {
                ...proj,
                analysis: {
                  ...proj.analysis,
                  clarificationQuestions: updatedQuestions,
                },
              }
            : proj
        )
      );
    },
    []
  );

  const deleteProject = useCallback((projectId) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = resetDemoWorkspace();
    setProjects(fresh.projects);
    setActivity(fresh.activity);
    setActiveProjectId(fresh.projects[0]?.id || 'b2b-onboarding-portal');
  }, []);

  const metrics = {
    totalProjects: 20 + projects.length,
    briefsGenerated:
      15 +
      projects.filter(
        (p) => p.status === 'Brief Ready' || p.status === 'Completed'
      ).length,
    pendingClarifications: projects.reduce((acc, p) => {
      const openCount =
        p.analysis?.clarificationQuestions?.filter((q) => !q.resolved).length || 0;
      return acc + (openCount > 0 ? 1 : 0);
    }, 3),
    openQuestionsCount: projects.reduce(
      (acc, p) =>
        acc +
        (p.analysis?.clarificationQuestions?.filter((q) => !q.resolved).length ||
          0),
      0
    ),
    completedProjects:
      13 + projects.filter((p) => p.status === 'Completed').length,
  };

  return (
    <WorkspaceContext.Provider
      value={{
        projects,
        activity,
        activeProjectId,
        setActiveProjectId,
        getProjectById,
        runAnalysis,
        updateProjectBrief,
        updateClarificationQuestions,
        deleteProject,
        resetDemo,
        addActivity,
        metrics,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used inside a WorkspaceProvider');
  }
  return ctx;
}
