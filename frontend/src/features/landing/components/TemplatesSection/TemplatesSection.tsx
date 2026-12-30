import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { templateCategories } from "../../content/templatesContent";
import { useTemplateCategory } from "../../hooks/useTemplateCategory";
import { TemplateCard } from "./TemplateCard";
import "../../styles/TemplatesSection.css";

export const TemplatesSection = () => {
  const { activeCategoryId, activeCategory, selectCategory } = useTemplateCategory();

  return (
    <section className="templates-section" id="templates">
      <Reveal className="templates-heading">
        <div>
          <p className="text-eyebrow">Workflow templates</p>
          <h2 className="text-section-title">Start from a ready-made workflow</h2>
        </div>
        <a className="templates-browse" href="/studio/runs">
          Browse all templates
          <StudioIcon name="arrow-right" size={14} />
        </a>
      </Reveal>

      <div className="templates-tabs" role="tablist">
        {templateCategories.map((category) => {
          const isActive = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? "templates-tab templates-tab-active" : "templates-tab"}
              onClick={() => selectCategory(category.id)}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {activeCategory ? (
        <div key={activeCategory.id} className="templates-grid">
          {activeCategory.templates.map((template) => (
            <TemplateCard key={template.title} template={template} iconName={activeCategory.iconName} />
          ))}
        </div>
      ) : null}

      <a className="templates-explore" href="/studio">
        Explore {activeCategory?.label.toLowerCase()}
        <StudioIcon name="arrow-right" size={14} />
      </a>
      <p className="templates-note">Need another tool? It can connect through MCP.</p>
    </section>
  );
};
