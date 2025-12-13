import {Pet} from "@/src/lib/pets/types";

const KEY = "pets";

export function readPets(): Pet[] {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function writePets(pets: Pet[]) {
    try {
        localStorage.setItem(KEY, JSON.stringify(pets));
    } catch {}
}

export function updatePet(id: number, updater: (p: Pet) => Pet): Pet | null {
    const pets = readPets();
    const idx = pets.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const next = [...pets];
    next[idx] = updater(next[idx]);
    writePets(next);
    return next[idx];
}
