import { render, screen, fireEvent } from "@testing-library/react";
import AdopterProfileSection from "./adopter-profile";

describe("Story 5 — Adopter Profile", () => {
    test("empty save shows validation errors and not saved", () => {
        render(<AdopterProfileSection persist={false} />);

        fireEvent.click(screen.getByTestId("adopter-save"));

        expect(screen.getByTestId("adopter-errors")).toBeInTheDocument();
        expect(screen.queryByTestId("adopter-saved")).not.toBeInTheDocument();
    });

    test("valid save shows saved indicator", () => {
        render(<AdopterProfileSection persist={false} />);

        fireEvent.change(screen.getByTestId("adopter-name"), { target: { value: "Arthur" } });
        fireEvent.change(screen.getByTestId("adopter-lifestyle"), { target: { value: "Active, remote" } });
        fireEvent.change(screen.getByTestId("adopter-home"), { target: { value: "Apartment" } });

        fireEvent.click(screen.getByTestId("adopter-save"));

        expect(screen.getByTestId("adopter-saved")).toBeInTheDocument();
        expect(screen.queryByTestId("adopter-errors")).not.toBeInTheDocument();
    });
});
