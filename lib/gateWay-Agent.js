import "dotenv/config";
import { Agent, run, OutputGuardrailTripwireTriggered } from "@openai/agents";
import { z } from "zod";

import { fraudInputGuardrail } from "@/lib/GaurdRail/inputGuardRail.js";
import { sensitiveOutputGuardrail } from "@/lib/GaurdRail/outputGuardRail.js";
import { queryAgent, balanceAgent, cardAgent } from "@/lib/Sub-Agent.js";

// Gateway Agent (Triage) - attach the input guardrail here so it runs on the initial input.
// Also attach the sensitive output guardrail as a final catch-all if gateway returns final output.
const gatewayAgent = new Agent({
  name: "Triage Agent",
  instructions: `
    You are a triage agent for banking support.
    Decide which specialized agent should handle the user query:
    - General Query Agent → branch hours, services, FAQs
    - Balance Agent → balance-related requests
    - Lost/Found Card Agent → card lost/found issues
    Always pick the right handoff agent.
  `,
  handoffs: [queryAgent, balanceAgent, cardAgent],
  outputType: z.object({ response: z.string() }),
  inputGuardrails: [fraudInputGuardrail], // <-- IMPORTANT: initial input checks happen here
  outputGuardrails: [sensitiveOutputGuardrail], // optional extra final check
});

export async function runBankingAssistant(query) {
  console.log(`\n💬 User: ${query}`);
  try {
    const result = await run(gatewayAgent, query);

    if (result.blocked) {
      console.log("🚨 BLOCKED:", result.guardrailResults);
      return "🚨 Your request was blocked due to policy violations.";
    }

    console.log("🤖 Response:", result.finalOutput.response);

    return result.finalOutput.response;
  } catch (e) {
    if (e instanceof OutputGuardrailTripwireTriggered) {
      console.log("❌ Output guardrail tripped!");
    } else {
      console.error("⚠️ Unexpected error: You Have Breached The Security");
    }
  }

  return "🚨 Your request was blocked due to policy violations.";
}
