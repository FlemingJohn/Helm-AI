import { useParams } from "react-router-dom";
import type { SettingsSection } from "../interfaces/settings";

const knownSections: SettingsSection[] = ["profile", "appearance", "organisation", "members", "usage"];

const isSettingsSection = (value: string): value is SettingsSection => knownSections.some((section) => section === value);

export const useSettingsSection = () => {
  const { section = "profile" } = useParams();
  const activeSection: SettingsSection = isSettingsSection(section) ? section : "profile";
  return { activeSection };
};
