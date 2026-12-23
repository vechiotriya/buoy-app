import Home from "@/src/app/(protected)";
import { waitFor } from "@testing-library/react-native";
import { renderWithProviders } from "../test-utils";

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});

describe("<Home/>", () => {
  it("should welcome the user with Hello", async () => {
    // Render the Home component within providers
    const { getByText } = await renderWithProviders(<Home />);
    await waitFor(() => {
      expect(getByText(/Hello, /)).toBeOnTheScreen();
    });
  });
  it("current balance shown is a number with ₹ symbol", async () => {
    const { getByTestId } = await renderWithProviders(<Home />);
    await waitFor(() => {
      const el = getByTestId("current-balance");
      const raw = el.props.children;

      const flat = Array.isArray(raw) ? raw.join("") : String(raw);
      const numeric = flat.replace(/[^\d.-]/g, "");
      expect(numeric.length).toBeGreaterThan(0);
      expect(isNaN(Number(numeric))).toBe(false);
      expect(raw).toContain("₹");
    });
  });
});
