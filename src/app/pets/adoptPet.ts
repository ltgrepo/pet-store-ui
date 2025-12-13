import {PetRepository} from "@/src/ports/PetRepository";
import {Pet} from "@/src/domain/pets/types";

export function adoptPet(repo: PetRepository, id: number): Pet | null {
    const pets = repo.list();
    const idx = pets.findIndex((p) => p.id === id);
    if (idx === -1) return null;

    const current = pets[idx];
    if (current.status === "adopted") return current;

    const updated: Pet = { ...current, status: "adopted" };
    const next = [...pets];
    next[idx] = updated;

    repo.saveAll(next);
    return updated;
}
