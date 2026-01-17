import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { OutlineEditor } from "../../components/OutlineEditor";

const outline = {
  title: "原始标题",
  slides: [
    { id: "s1", title: "第一页", bullets: ["要点一", "要点二"] },
  ],
};

describe("OutlineEditor", () => {
  it("allows editing, deleting, and saving outline changes", () => {
    const onSave = vi.fn();

    render(
      React.createElement(OutlineEditor, {
        outline,
        warnings: [],
        onSave,
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: "编辑大纲" }));

    fireEvent.change(screen.getByLabelText("大纲标题"), {
      target: { value: "更新后的标题" },
    });

    fireEvent.change(screen.getByLabelText("第1页标题"), {
      target: { value: "更新后小节" },
    });

    fireEvent.click(
      screen.getAllByRole("button", { name: "删除要点" })[1],
    );

    fireEvent.click(screen.getByRole("button", { name: "保存修改" }));

    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave).toHaveBeenCalledWith({
      title: "更新后的标题",
      slides: [{ id: "s1", title: "更新后小节", bullets: ["要点一"] }],
    });
  });
});
