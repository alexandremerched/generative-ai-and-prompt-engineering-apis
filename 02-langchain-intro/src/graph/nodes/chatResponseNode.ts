import { AIMessage } from "langchain";
import { type GraphState } from "../graph.ts";

export function chatResponseNode(state: GraphState): GraphState {
  const responseText = state.messages.at(-1)?.text ?? ''
  const aiMessage = new AIMessage(responseText)

  return {
    ...state,
    messages: [
      ...state.messages,
      aiMessage
    ]
  }
}