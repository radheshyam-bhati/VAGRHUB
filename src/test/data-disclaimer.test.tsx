import { render, screen } from "@testing-library/react";
import DataDisclaimer, { DATA_DISCLAIMER_TEXT } from "@/components/DataDisclaimer";

describe("DataDisclaimer", () => {
  it("states that the data is synthetic and that no affiliation is implied", () => {
    render(<DataDisclaimer />);

    const note = screen.getByRole("note");
    expect(note).toHaveTextContent(DATA_DISCLAIMER_TEXT);
    expect(note).toHaveTextContent(/synthetic/i);
    expect(note).toHaveTextContent(/no affiliation/i);
  });
});
