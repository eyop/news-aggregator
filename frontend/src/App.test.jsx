import { render, screen } from "@testing-library/react";
import App from "./App";

vi.mock("./services/newsService", () => ({ fetchNews: vi.fn().mockResolvedValue([]) }));

test("renders the news home page", async () => {
  render(<App />);
  expect(screen.getByText(/latest news/i)).toBeInTheDocument();
  expect(await screen.findByText(/no more articles/i)).toBeInTheDocument();
});
