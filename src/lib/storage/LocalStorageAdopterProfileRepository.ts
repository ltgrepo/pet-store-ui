import {AdopterProfileRepository} from "@/src/ports/AdopterProfileRepository";
import {AdopterProfile} from "@/src/lib/adopters/types";

const KEY = "adopterProfile";

export class LocalStorageAdopterProfileRepository implements AdopterProfileRepository {
    get(): AdopterProfile | null {
        try {
            const raw = localStorage.getItem(KEY);
            if (!raw) return null;
            return JSON.parse(raw) as AdopterProfile;
        } catch {
            return null;
        }
    }
    save(profile: AdopterProfile) {
        try {
            localStorage.setItem(KEY, JSON.stringify(profile));
        } catch {}
    }
    clear() {
        try {
            localStorage.removeItem(KEY);
        } catch {}
    }
}
