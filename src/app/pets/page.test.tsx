import { render, screen, fireEvent } from "@testing-library/react";
import Page from "@/src/app/pets/page";
import PetsPage from "@/src/app/pets/page";


describe("/pets - empty state", () => {
    it("renders empty state and no pet cards when inventory is empty", () => {
        render(<PetsPage />);

        expect(screen.getByTestId("pets-empty")).toBeInTheDocument();
        expect(screen.getByTestId("pets-empty-text")).toBeInTheDocument();
        expect(screen.getByTestId("pets-add")).toBeInTheDocument();

        // No cards with testid pet-card-*
        const cards = screen.queryAllByTestId(/^pet-card-/);
        expect(cards).toHaveLength(0);
    });

    it("opens Add Pet form when clicking Add Pet", () => {
        render(<PetsPage />);

        fireEvent.click(screen.getByTestId("pets-add"));
        expect(screen.getByTestId("pet-form")).toBeInTheDocument();
    });
});
