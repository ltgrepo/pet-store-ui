// src/app/pets/[id]/story8-adopt.test.tsx
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PetDetailClient from "./pet-detail-client";
import type { Pet } from "@/src/lib/pets/types";

const seed = (pets: Pet[]) => localStorage.setItem("pets", JSON.stringify(pets));

describe("Story 8 - Adopt", () => {
    beforeEach(() => localStorage.clear());

    test("adopt updates status, shows banner, disables button", async () => {
        seed([{ id: 1, name: "Luna", type: "cat", age: 3, status: "available" }]);

        const user = userEvent.setup();
        render(<PetDetailClient id="1" />);

        expect(await screen.findByTestId("pet-detail")).toBeInTheDocument();
        expect(screen.getByTestId("pet-detail-status")).toHaveTextContent("available");

        await user.click(screen.getByTestId("pet-adopt"));

        expect(screen.getByTestId("pet-detail-status")).toHaveTextContent("adopted");
        expect(screen.getByTestId("pet-adopted-banner")).toBeInTheDocument();
        expect(screen.getByTestId("pet-adopt")).toBeDisabled();
    });
});
