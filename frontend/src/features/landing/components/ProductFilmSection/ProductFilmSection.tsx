import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import { filmSuggestions, filmWorkflows } from "../../content/productFilmContent";
import { FilmPromptPanel } from "./FilmPromptPanel";
import { FilmWorkflowCard } from "./FilmWorkflowCard";
import "../../styles/ProductFilmSection.css";

export const ProductFilmSection = () => (
  <section className="product-film-section">
    <Reveal>
      <div className="product-film-frame">
        <TexturedBackdrop tone="steel" />
        <div className="product-film-window">
          <div className="product-film-window-bar" />
          <div className="product-film-window-body">
            <h2 className="product-film-title">What should Helm work on?</h2>
            <FilmPromptPanel />
            <div className="product-film-chips">
              {filmSuggestions.map((suggestion) => (
                <span key={suggestion.label} className="product-film-chip">
                  <StudioIcon name={suggestion.iconName} size={13} />
                  {suggestion.label}
                </span>
              ))}
            </div>
            <div className="product-film-workflows-heading">
              <span>Recommended workflows</span>
              <span className="product-film-view-all">
                View all
                <StudioIcon name="arrow-right" size={12} />
              </span>
            </div>
            <div className="product-film-workflows">
              {filmWorkflows.map((workflow) => (
                <FilmWorkflowCard key={workflow.title} workflow={workflow} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);
