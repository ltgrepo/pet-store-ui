import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AdopterProfileSection from "@/src/app/pets/[id]/adopter-profile";

test("empty save shows errors and does not show saved indicator", async () => {
    const user = userEvent.setup();
    render(<AdopterProfileSection persist={false} onSaved={() => {}} />);

    await user.click(screen.getByTestId("adopter-save"));

    expect(screen.getByTestId("adopter-errors")).toBeVisible();
    expect(screen.queryByTestId("adopter-saved")).not.toBeInTheDocument();
});

test("valid save shows saved indicator and calls onSaved", async () => {
    const user = userEvent.setup();
    const onSaved = jest.fn();

    render(<AdopterProfileSection persist={false} onSaved={onSaved} />);

    await user.type(screen.getByTestId("adopter-name"), "Arthur");
    await user.type(screen.getByTestId("adopter-lifestyle"), "Active, remote worker");
    await user.type(screen.getByTestId("adopter-home"), "Apartment");

    await user.click(screen.getByTestId("adopter-save"));

    expect(screen.getByTestId("adopter-saved")).toBeVisible();
    expect(onSaved).toHaveBeenCalledWith({
        name: "Arthur",
        lifestyle: "Active, remote worker",
        home: "Apartment",
    });
});
