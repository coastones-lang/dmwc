import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../app/App";

describe("app flow", () => {
  it("blocks next until an option is chosen, then shows result and can restart", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "开始测评" }));

    const nextButton = screen.getByRole("button", { name: "下一题" });
    expect(nextButton).toBeDisabled();

    for (let index = 1; index <= 25; index += 1) {
      const option = screen.getByRole("button", { name: /A/ });
      await user.click(option);
      const actionButton = screen.getByRole("button", {
        name: index === 25 ? "查看结果" : "下一题",
      });
      expect(actionButton).toBeEnabled();
      await user.click(actionButton);
    }

    expect(screen.getByText(/你最像：/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "重新测试" }));
    expect(screen.getByRole("button", { name: "开始测评" })).toBeInTheDocument();
  });
});
