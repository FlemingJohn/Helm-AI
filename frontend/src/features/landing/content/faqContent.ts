import type { FaqEntry } from "../interfaces/faq";

export const faqEntries: FaqEntry[] = [
  { id: "what", question: "What is Helm?", answer: "Helm is an agent studio for marine design and engineering. Agents price enquiries, find tenders and check drawings against the rules, and a named person signs off every result before it leaves the office." },
  { id: "data", question: "Where does our data live?", answer: "Helm runs inside your own Google Cloud project. Rate sheets, drawings and reports stay there." },
  { id: "rates", question: "Where do the material prices come from?", answer: "From the Excel rate sheets your estimation team uploads. Helm uses the latest sheet unless you pick another." },
  { id: "approval", question: "Can an agent send a quote on its own?", answer: "No. Every quote and every compliance report waits for a named person to approve it." },
  { id: "rules", question: "Which rule books does Hull Rule Check cover?", answer: "It starts with the hull and structure chapters of the rule book you upload, and more chapters can be added later." },
  { id: "price", question: "How is Helm priced?", answer: "By the number of runs each month. Talk to us and we will size it to the work your team does." },
];
