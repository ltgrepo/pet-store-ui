import {Pet} from "@/src/lib/pets/types";

export interface PetRepository {
    list(): Pet[];
    getById(id: number): Pet | null;
    saveAll(pets: Pet[]): void;
    update(id: number, updater: (p: Pet) => Pet): Pet | null;
}
