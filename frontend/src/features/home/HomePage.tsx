import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { Skeleton } from "../../shared/components/Skeleton/Skeleton";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { promptSuggestions } from "../../shared/mock-data/promptSuggestions";
import { workflowTemplates } from "../../shared/mock-data/workflowTemplates";
import { Composer } from "./components/Composer/Composer";
import { PromptChips } from "./components/PromptChips/PromptChips";
import { RecommendedWorkflows } from "./components/RecommendedWorkflows/RecommendedWorkflows";
import { WaitingSection } from "./components/WaitingSection/WaitingSection";
import { usePromptText } from "./hooks/usePromptText";
import { useSendPrompt } from "./hooks/useSendPrompt";
import { useWaitingItems } from "./hooks/useWaitingItems";
import "./styles/HomePage.css";

const recommendedTemplateIds = ["template-enquiry-to-quote", "template-drawing-check"];

export const HomePage = () => {
  const { promptText, setPromptText, pickPrompt, clearPrompt } = usePromptText();
  const { sendPrompt, attachFiles } = useSendPrompt(clearPrompt);
  const isLoading = useSimulatedLoading();
  const { waitingItems } = useWaitingItems();
  const recommendedTemplates = workflowTemplates.filter((template) => recommendedTemplateIds.includes(template.id));

  return (
    <PageFrame bodyClassName="home-page">
      <div className="home-page-column">
        <h1 className="home-page-heading">What should Helm work on?</h1>
        <p className="home-page-description">Ask for a quote, a tender search or a drawing check. Helm plans it, runs the agents and asks you before anything goes out.</p>
        <Composer promptText={promptText} onPromptTextChange={setPromptText} onSend={sendPrompt} onAttach={attachFiles} />
        <PromptChips suggestions={promptSuggestions} onPick={pickPrompt} />
        {isLoading ? <Skeleton shape="card" count={3} /> : <WaitingSection items={waitingItems} />}
        {isLoading ? <Skeleton shape="card" count={3} /> : <RecommendedWorkflows templates={recommendedTemplates} />}
      </div>
    </PageFrame>
  );
};
