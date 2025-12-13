import { render, screen } from "@testing-library/react";
import PetDetailClient from "@/src/app/pets/[id]/pet-detail-client";


describe("Story 4 — Pet detail page", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test("renders detail fields for an existing pet", () => {
        localStorage.setItem(
            "pets",
            JSON.stringify([
                { id: 1, name: "Luna", type: "cat", age: 3, status: "available" },
            ])
        );

        render(<PetDetailClient id="1" />);

        expect(screen.getByTestId("pet-detail")).toBeInTheDocument();
        expect(screen.getByTestId("pet-detail-name")).toHaveTextContent("Luna");
        expect(screen.getByTestId("pet-detail-type")).toHaveTextContent("cat");
        expect(screen.getByTestId("pet-detail-age")).toHaveTextContent("3");
        expect(screen.getByTestId("pet-detail-status")).toHaveTextContent("available");
    });

    test("renders not-found state when pet does not exist", () => {
        localStorage.setItem("pets", JSON.stringify([]));

        render(<PetDetailClient id="999" />);

        expect(screen.getByTestId("pet-not-found")).toBeInTheDocument();
    });
});
