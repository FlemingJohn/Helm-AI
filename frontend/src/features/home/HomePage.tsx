import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { Skeleton } from "../../shared/components/Skeleton/Skeleton";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { promptSuggestions } from "../../shared/mock-data/promptSuggestions";
import { workflowTemplates } from "../../shared/mock-data/workflowTemplates";
import { Composer } from "./components/Composer/Composer";
import { HomeHero } from "./components/HomeHero/HomeHero";
import { NoticedSection } from "./components/NoticedSection/NoticedSection";
import { PromptChips } from "./components/PromptChips/PromptChips";
import { RecommendedWorkflows } from "./components/RecommendedWorkflows/RecommendedWorkflows";
import { usePromptText } from "./hooks/usePromptText";
import { useSendPrompt } from "./hooks/useSendPrompt";
import "./styles/HomePage.css";

const recommendedTemplateIds = ["template-enquiry-to-quote", "template-drawing-check"];

export const HomePage = () => {
  const { promptText, setPromptText, pickPrompt, clearPrompt } = usePromptText();
  const { sendPrompt, attachFiles } = useSendPrompt(clearPrompt);
  const isLoading = useSimulatedLoading();
  const recommendedTemplates = workflowTemplates.filter((template) => recommendedTemplateIds.includes(template.id));

  return (
    <PageFrame bodyClassName="home-page">
      <div className="home-page-column">
        <HomeHero />
        <Composer promptText={promptText} onPromptTextChange={setPromptText} onSend={sendPrompt} onAttach={attachFiles} />
        <PromptChips suggestions={promptSuggestions} onPick={pickPrompt} />
        {isLoading ? <Skeleton shape="card" count={3} /> : <NoticedSection />}
        {isLoading ? <Skeleton shape="card" count={3} /> : <RecommendedWorkflows templates={recommendedTemplates} />}
      </div>
    </PageFrame>
  );
};
