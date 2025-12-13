import {AdopterProfile} from "@/src/lib/adopters/types";

export interface AdopterProfileRepository {
    get(): AdopterProfile | null;
    save(profile: AdopterProfile): void;
    clear(): void;
}
