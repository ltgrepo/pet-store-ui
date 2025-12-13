import type { Pet } from "../pets/types";
import type { AdopterProfile } from "../adopters/types";
import type { MatchResult, MatchVerdict } from "./types";

function clamp(n: number, min: number, max: number) {
    return Math.max(min, Math.min(max, n));
}

function verdictFor(score: number): MatchVerdict {
    if (score >= 80) return "strong_match";
    if (score >= 50) return "medium_match";
    return "not_recommended";
}

/**
 * v0 deterministic evaluator: NO network calls, fully unit-testable.
 * Later we can swap in a real LLM adapter behind an interface.
 */
export function evaluateMatch(profile: AdopterProfile, pet: Pet): MatchResult {
    let score = 50;
    const reasons: string[] = [];
    const cautions: string[] = [];

    // simple rules (example)
    if (profile.home.toLowerCase().includes("apartment") && pet.type === "dog") {
        score -= 10;
        cautions.push("Apartment living may require extra dog walks and space planning.");
    } else {
        score += 5;
        reasons.push("Home situation appears compatible with this pet type.");
    }

    if (profile.lifestyle.toLowerCase().includes("active")) {
        score += pet.type === "dog" ? 15 : 5;
        reasons.push("Active lifestyle matches ongoing pet care needs.");
    }

    if (pet.age <= 2) {
        score -= 5;
        cautions.push("Younger pets may require more training and supervision.");
    } else {
        score += 5;
        reasons.push("Age suggests a more predictable daily routine.");
    }

    score = clamp(score, 0, 100);
    const verdict = verdictFor(score);

    const summary =
        verdict === "strong_match"
            ? `Strong match: ${profile.name} is likely to thrive with ${pet.name}.`
            : verdict === "medium_match"
                ? `Medium match: ${profile.name} and ${pet.name} can work well with minor tradeoffs.`
                : `Not recommended: consider a different pet better aligned to ${profile.name}'s situation.`;

    return { score, verdict, reasons, cautions, summary };
}
