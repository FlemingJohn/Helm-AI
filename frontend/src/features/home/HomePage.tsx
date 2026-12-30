import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { promptSuggestions } from "../../shared/mock-data/promptSuggestions";
import { workflowTemplates } from "../../shared/mock-data/workflowTemplates";
import { Composer } from "./components/Composer/Composer";
import { PromptChips } from "./components/PromptChips/PromptChips";
import { RecommendedWorkflows } from "./components/RecommendedWorkflows/RecommendedWorkflows";
import { WaitingSection } from "./components/WaitingSection/WaitingSection";
import { usePromptText } from "./hooks/usePromptText";
import { useWaitingItems } from "./hooks/useWaitingItems";
import "./styles/HomePage.css";

const recommendedTemplateIds = ["template-enquiry-to-quote", "template-drawing-check"];

export const HomePage = () => {
  const { promptText, setPromptText, pickPrompt } = usePromptText();
  const { waitingItems } = useWaitingItems();
  const recommendedTemplates = workflowTemplates.filter((template) => recommendedTemplateIds.includes(template.id));

  return (
    <PageFrame bodyClassName="home-page">
      <div className="home-page-column">
        <h1 className="home-page-heading">What should Helm work on?</h1>
        <p className="home-page-description">Ask for a quote, a tender search or a drawing check. Helm plans it, runs the agents and asks you before anything goes out.</p>
        <Composer promptText={promptText} onPromptTextChange={setPromptText} />
        <PromptChips suggestions={promptSuggestions} onPick={pickPrompt} />
        <WaitingSection items={waitingItems} />
        <RecommendedWorkflows templates={recommendedTemplates} />
      </div>
    </PageFrame>
  );
};
