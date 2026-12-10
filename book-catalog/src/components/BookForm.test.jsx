import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookForm from "./BookForm";

describe("BookForm", () => {
  test("shows validation errors when required fields are empty", async () => {
    const user = userEvent.setup();

    render(<BookForm book={null} onSaved={() => { }} />);

    const submitButton = screen.getByRole("button", {
      name: /add book/i,
    });

    await user.click(submitButton);

    expect(screen.getByPlaceholderText(/e.g. Of Mice and Men/i)).toHaveClass("input-error",);
    expect(screen.getByPlaceholderText(/e.g. John Steinbeck/i)).toHaveClass("input-error",);
    expect(screen.getByPlaceholderText(/19.99/i)).toHaveClass("input-error",);
  });
});

