export type MatchVerdict = "strong_match" | "medium_match" | "not_recommended";

export interface MatchResult {
    score: number;            // 0..100
    verdict: MatchVerdict;
    reasons: string[];
    cautions: string[];
    summary: string;          // your “LLM conclusion” text (deterministic for v0)
}
