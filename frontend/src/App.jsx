import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { WorkspaceProvider } from './context/WorkspaceContext';
import AppLayout from './layouts/AppLayout';
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Login/LoginPage';
import OverviewDashboard from './pages/Dashboard/OverviewDashboard';
import NewAnalysisPage from './pages/NewAnalysis/NewAnalysisPage';
import AnalysisResultsPage from './pages/AnalysisResults/AnalysisResultsPage';
import ClarificationQuestionsPage from './pages/ClarificationQuestions/ClarificationQuestionsPage';
import GeneratedBriefPage from './pages/GeneratedBrief/GeneratedBriefPage';
import SavedBriefsPage from './pages/SavedBriefs/SavedBriefsPage';
import TemplatesPage from './pages/Templates/TemplatesPage';
import SettingsPage from './pages/Settings/SettingsPage';
import NotFoundPage from './pages/NotFound/NotFoundPage';

export default function App() {
  return (
    <AuthProvider>
      <WorkspaceProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Workspace Shell */}
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<OverviewDashboard />} />
              <Route path="/new-analysis" element={<NewAnalysisPage />} />
              <Route path="/analysis-results" element={<AnalysisResultsPage />} />
              <Route path="/analysis-results/:projectId" element={<AnalysisResultsPage />} />
              <Route path="/clarification-questions" element={<ClarificationQuestionsPage />} />
              <Route path="/clarification-questions/:projectId" element={<ClarificationQuestionsPage />} />
              <Route path="/generated-brief" element={<GeneratedBriefPage />} />
              <Route path="/generated-brief/:projectId" element={<GeneratedBriefPage />} />
              <Route path="/saved-briefs" element={<SavedBriefsPage />} />
              <Route path="/templates" element={<TemplatesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </WorkspaceProvider>
    </AuthProvider>
  );
}
