import {Pet} from "@/src/domain/pets/types";
import {LocalStoragePetRepository} from "@/src/app/pets/infra/LocalStoragePetRepository";

function seed(pets: Pet[]) {
    localStorage.setItem("pets", JSON.stringify(pets));
}

describe("LocalStoragePetRepository", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test("list() returns [] when nothing stored", () => {
        const repo = new LocalStoragePetRepository();
        expect(repo.list()).toEqual([]);
    });

    test("list() returns stored pets", () => {
        seed([{ id: 1, name: "Luna", type: "cat", age: 3, status: "available" }]);
        const repo = new LocalStoragePetRepository();
        console.log(repo.list());

        const pets = repo.list();
        expect(pets).toHaveLength(1);
        expect(pets[0].id).toBe(1);
    });

    test("getById() returns pet or null", () => {
        seed([{ id: 1, name: "Luna", type: "cat", age: 3, status: "available" }]);
        const repo = new LocalStoragePetRepository();

        expect(repo.getById(1)?.name).toBe("Luna");
        expect(repo.getById(999)).toBeNull();
    });

    test("saveAll() persists and overwrites storage", () => {
        seed([{ id: 1, name: "Luna", type: "cat", age: 3, status: "available" }]);
        const repo = new LocalStoragePetRepository();

        repo.saveAll([{ id: 1, name: "Luna", type: "cat", age: 3, status: "adopted" }]);

        const raw = localStorage.getItem("pets");
        expect(raw).toContain("adopted");
        expect(repo.getById(1)?.status).toBe("adopted");
    });
});
