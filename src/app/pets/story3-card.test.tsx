import { render, screen } from "@testing-library/react";
import Page from "@/src/app/pets/page";
import {PetsPage} from "@/src/app/pets/pets-page";

describe("Story 3 — List Pets as Cards", () => {
    test("renders pets list and stable testids for each pet card and fields", () => {
        render(
            < PetsPage
                initialPets={[
                    { id: 1, name: "Luna", type: "cat", age: 3, status: "available" },
                    { id: 2, name: "Max", type: "dog", age: 5, status: "available" }
                ]}
            />
        );

        expect(screen.getByTestId("pets-list")).toBeInTheDocument();

        // Card 1
        expect(screen.getByTestId("pet-card-1")).toBeInTheDocument();
        expect(screen.getByTestId("pet-name-1")).toHaveTextContent("Luna");
        expect(screen.getByTestId("pet-type-1")).toHaveTextContent("cat");
        expect(screen.getByTestId("pet-age-1")).toHaveTextContent("3");
        expect(screen.getByTestId("pet-status-1")).toHaveTextContent(/available|adopted/i);

        // Card 2
        expect(screen.getByTestId("pet-card-2")).toBeInTheDocument();
        expect(screen.getByTestId("pet-name-2")).toHaveTextContent("Max");
        expect(screen.getByTestId("pet-type-2")).toHaveTextContent("dog");
        expect(screen.getByTestId("pet-age-2")).toHaveTextContent("5");
        expect(screen.getByTestId("pet-status-2")).toHaveTextContent(/available|adopted/i);
    });

    test("status text must be either 'available' or 'adopted'", () => {
        render(
            <PetsPage
                initialPets={[{ id: 1, name: "Luna", type: "cat", age: 3, status: "available" }]}
            />
        );

        const status = screen.getByTestId("pet-status-1").textContent?.trim().toLowerCase();
        expect(["available", "adopted"]).toContain(status);
    });
});
