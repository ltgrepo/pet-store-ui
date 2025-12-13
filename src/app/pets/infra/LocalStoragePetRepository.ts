import type { PetRepository } from "@/src/ports/PetRepository";
import {Pet} from "@/src/domain/pets/types";

const KEY = "pets";

export class LocalStoragePetRepository implements PetRepository {
    list(): Pet[] {
        try {
            const raw = localStorage.getItem(KEY);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return [];
        }
    }

    getById(id: number): Pet | null {
        return this.list().find((p) => p.id === id) ?? null;
    }

    saveAll(pets: Pet[]) {
        try {
            localStorage.setItem(KEY, JSON.stringify(pets));
        } catch {}
    }

    update(id: number, updater: (p: Pet) => Pet): Pet | null {
        const pets = this.list();
        const idx = pets.findIndex((p) => p.id === id);
        if (idx === -1) return null;
        const next = [...pets];
        next[idx] = updater(next[idx]);
        this.saveAll(next);
        return next[idx];
    }
}
