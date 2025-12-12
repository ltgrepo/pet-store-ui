import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Petstore page", () => {
    it("renders the Petstore heading", () => {
        render(<Home />);
        expect(
            screen.getByRole("heading", { name: /pawprint petstore/i })
        ).toBeInTheDocument();
    });

    it("shows empty state when there are no pets", () => {
        render(<Home />);
        expect(screen.getByTestId("pet-empty")).toBeInTheDocument();
        expect(screen.getByTestId("pet-add")).toBeInTheDocument();
    });
});
