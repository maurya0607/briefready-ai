import { useNavigate } from 'react-router-dom';
import { DEMO_TEMPLATES } from '../../services/demoData';
import Header from '../../components/Header';
import Button from '../../components/Button';
import DemoBanner from '../../components/DemoBanner';

export default function TemplatesPage() {
  const navigate = useNavigate();

  const handleUseTemplate = (template) => {
    navigate('/new-analysis', { state: { template } });
  };

  return (
    <div className="max-w-[1120px] mx-auto flex flex-col gap-gutter-lg">
      <Header
        title="Brief Templates"
        subtitle="Start faster with structured discovery prompts tailored to common project types."
        actions={
          <Button to="/new-analysis" variant="primary">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Blank Analysis</span>
          </Button>
        }
      />

      <DemoBanner message="Sample project templates pre-fill the New Project Analysis form." />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {DEMO_TEMPLATES.map((tpl) => (
          <article
            key={tpl.id}
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-primary-tint text-light-on-primary-tint font-body text-label-md">
                  {tpl.category}
                </span>
                <span className="font-mono text-mono-sm text-light-outline tabular-nums">
                  {tpl.estimatedSections} sections
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {tpl.name}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant mt-1.5">
                {tpl.description}
              </p>
            </div>

            <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-3">
              <span className="font-body text-body-sm text-light-outline truncate">
                Sample: {tpl.projectName}
              </span>
              <Button
                variant="secondary"
                onClick={() => handleUseTemplate(tpl)}
                className="px-3.5 py-2 shrink-0"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
                <span>Use Template</span>
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
