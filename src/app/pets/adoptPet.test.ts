import {Pet} from "@/src/domain/pets/types";
import {PetRepository} from "@/src/ports/PetRepository";
import {adoptPet} from "@/src/app/pets/adoptPet";

class InMemoryPetRepo implements PetRepository {
    constructor(private pets: Pet[]) {}

    update(id: number, updater: (p: adoptPet) => adoptPet) {
        throw new Error("Method not implemented.");
    }

    list(): Pet[] {
        return this.pets;
    }

    getById(id: number): Pet | null {
        return this.pets.find((p) => p.id === id) ?? null;
    }

    saveAll(next: Pet[]): void {
        this.pets = next;
    }
}

describe("adoptPet use case", () => {
    test("updates pet status to adopted and persists via repository", () => {
        const repo = new InMemoryPetRepo([
            { id: 1, name: "Luna", type: "cat", age: 3, status: "available" },
        ]);

        const updated = adoptPet(repo, 1);

        expect(updated).not.toBeNull();
        expect(updated!.status).toBe("adopted");
        expect(repo.getById(1)!.status).toBe("adopted");
    });

    test("adopting an already-adopted pet is idempotent", () => {
        const repo = new InMemoryPetRepo([
            { id: 1, name: "Luna", type: "cat", age: 3, status: "adopted" },
        ]);

        const updated = adoptPet(repo, 1);

        expect(updated).not.toBeNull();
        expect(updated!.status).toBe("adopted");
        expect(repo.getById(1)!.status).toBe("adopted");
    });

    test("returns null if pet does not exist", () => {
        const repo = new InMemoryPetRepo([]);
        expect(adoptPet(repo, 999)).toBeNull();
    });
});
