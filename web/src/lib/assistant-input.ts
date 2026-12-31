import { z } from "zod";

// Only visitor questions cross the trust boundary. Assistant replies are display
// state, not authenticated server history, and must never be replayed as roles.
export const assistantInputSchema = z
  .object({
    messages: z
      .array(
        z
          .object({
            role: z.literal("user"),
            content: z.string().trim().min(1).max(2000),
          })
          .strict(),
      )
      .min(1)
      .max(30),
  })
  .strict();

export type VisitorTurn = z.infer<typeof assistantInputSchema>["messages"][number];

export function visitorQuestions(
  turns: ReadonlyArray<{ role: "user" | "assistant"; content: string }>,
): VisitorTurn[] {
  return turns
    .filter((turn) => turn.role === "user")
    .slice(-30)
    .map((turn) => ({ role: "user", content: turn.content }));
}
