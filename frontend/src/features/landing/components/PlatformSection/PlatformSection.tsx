import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import { useAutoAdvance } from "../../../../shared/hooks/useAutoAdvance";
import { platformTabs } from "../../content/platformContent";
import { PlatformTabCard } from "./PlatformTabCard";
import { PlatformWindowView } from "./PlatformWindowView";
import "../../styles/PlatformSection.css";

const leftColumnCount = 3;

export const PlatformSection = () => {
  const { activeIndex, selectIndex } = useAutoAdvance(platformTabs.length, 6500);
  const activeTab = platformTabs[activeIndex];
  const leftTabs = platformTabs.slice(0, leftColumnCount);
  const rightTabs = platformTabs.slice(leftColumnCount);

  return (
    <section className="platform-section" id="platform">
      <Reveal className="platform-section-heading">
        <div>
          <p className="text-eyebrow">Platform</p>
          <h2 className="text-section-title platform-section-title">Everything behind Helm, and how it fits together</h2>
        </div>
        <p className="platform-section-subtext">Each agent and workflow uses these same six parts.</p>
      </Reveal>

      <Reveal delayStep={1}>
        <div className="platform-section-grid">
          <div className="platform-section-column">
            {leftTabs.map((tab, tabIndex) => (
              <PlatformTabCard
                key={tab.id}
                tab={tab}
                isActive={tabIndex === activeIndex}
                onSelect={() => selectIndex(tabIndex)}
              />
            ))}
          </div>

          <div className="platform-section-visual">
            <TexturedBackdrop tone="olive" />
            {activeTab ? <PlatformWindowView key={activeTab.id} platformWindow={activeTab.window} /> : null}
          </div>

          <div className="platform-section-column">
            {rightTabs.map((tab, tabIndex) => {
              const fullIndex = tabIndex + leftColumnCount;
              return (
                <PlatformTabCard
                  key={tab.id}
                  tab={tab}
                  isActive={fullIndex === activeIndex}
                  onSelect={() => selectIndex(fullIndex)}
                />
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
};
