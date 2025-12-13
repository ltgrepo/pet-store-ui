import { evaluateMatch } from "./evaluateMatch";
import type { Pet } from "../pets/types";
import type { AdopterProfile } from "../adopters/types";

describe("domain/match/evaluateMatch", () => {
    const pet: Pet = {
        id: 1,
        name: "Luna",
        type: "cat",
        age: 3,
        status: "available",
    };

    const profile: AdopterProfile = {
        name: "Arthur",
        lifestyle: "Active, remote worker",
        home: "House",
    };

    test("returns a structured result with required fields", () => {
        const result = evaluateMatch(profile, pet);
        console.log(result);

        expect(result).toEqual(
            expect.objectContaining({
                score: expect.any(Number),
                verdict: expect.any(String),
                reasons: expect.any(Array),
                cautions: expect.any(Array),
                summary: expect.any(String),
            })
        );
    });

    test("score is an integer between 0 and 100", () => {
        const result = evaluateMatch(profile, pet);

        expect(Number.isInteger(result.score)).toBe(true);
        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(100);
    });

    test("verdict is one of: strong_match, medium_match, not_recommended", () => {
        const result = evaluateMatch(profile, pet);

        expect(["strong_match", "medium_match", "not_recommended"]).toContain(result.verdict);
    });

    test("reasons contains one or more items (non-empty strings)", () => {
        const result = evaluateMatch(profile, pet);
        console.log(result);

        expect(result.reasons.length).toBeGreaterThan(0);
        for (const r of result.reasons) {
            expect(typeof r).toBe("string");
            expect(r.trim().length).toBeGreaterThan(0);
        }
    });

    test("cautions contains zero or more items (strings)", () => {
        const result = evaluateMatch(profile, pet);

        for (const c of result.cautions) {
            expect(typeof c).toBe("string");
            expect(c.trim().length).toBeGreaterThan(0);
        }
    });

    test("summary is non-empty and references the pet name", () => {
        const result = evaluateMatch(profile, pet);

        expect(result.summary.trim().length).toBeGreaterThan(0);
        expect(result.summary).toContain("Luna");
    });

    test("deterministic: same inputs yield same output", () => {
        const a = evaluateMatch(profile, pet);
        const b = evaluateMatch(profile, pet);

        expect(a).toEqual(b);
    });
});
