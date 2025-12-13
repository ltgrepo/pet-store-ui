import { render, screen, fireEvent } from "@testing-library/react";
import PetsPage from "./page";

function openForm() {
    render(<PetsPage />);
    fireEvent.click(screen.getByTestId("pets-add"));
}

describe("Story 2 — Add Pet Form Validation", () => {
    beforeEach(() => {
        localStorage.clear();
    });

    // ... your other tests ...

    test("cancel closes form and does not create a new pet", () => {
        openForm();

        fireEvent.click(screen.getByTestId("pet-cancel"));

        expect(screen.queryByTestId("pet-form")).not.toBeInTheDocument();

        // Assert no new pet was created in THIS flow.
        // Since inventory may be hydrated elsewhere, assert that pets-list is not forced to appear.
        // If you want strict: ensure storage is still empty.
        expect(JSON.parse(localStorage.getItem("pets") ?? "[]")).toHaveLength(0);
    });
});
