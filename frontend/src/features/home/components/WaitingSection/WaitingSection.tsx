import type { WaitingSectionProps } from "../../interfaces/home";
import { WaitingCard } from "./WaitingCard";
import "../../styles/WaitingSection.css";

export const WaitingSection = ({ items }: WaitingSectionProps) => (
  <section className="waiting-section">
    <h2 className="home-section-title">Waiting on you</h2>
    <div className="waiting-section-grid">
      {items.map((item) => (
        <WaitingCard key={item.id} item={item} />
      ))}
    </div>
  </section>
);
