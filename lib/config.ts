import { StartScreenPrompt } from "@openai/chatkit";

export const WORKFLOW_ID = process.env.NEXT_PUBLIC_CHATKIT_WORKFLOW_ID?.trim() ?? "";

export const CREATE_SESSION_ENDPOINT = "/api/create-session";

export const STARTER_PROMPTS: StartScreenPrompt[] = [
  {
    label: "Analyze GEP",
    prompt: "Analyze GEP",
    icon: "circle-question",
  },
];

export const PLACEHOLDER_INPUT = "Ask me to research about a company...";

export const GREETING = "what company can I research for you today?";
