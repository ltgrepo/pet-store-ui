export interface MatchNarrator {
    narrate(input: { score: number; verdict: string; reasons: string[]; cautions: string[] }): Promise<string>;
}
