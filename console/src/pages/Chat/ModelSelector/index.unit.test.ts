import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

describe("ModelSelector - getPopupContainer fix", () => {
  it("should have getPopupContainer prop set to return document.body", () => {
    const componentPath = path.resolve(
      __dirname,
      "index.tsx"
    );
    const content = fs.readFileSync(componentPath, "utf-8");

    expect(content).toContain("getPopupContainer");
    expect(content).toMatch(/getPopupContainer.*document\.body/);
  });

  it("should render dropdown to document.body to avoid overflow clipping", () => {
    const componentPath = path.resolve(
      __dirname,
      "index.tsx"
    );
    const content = fs.readFileSync(componentPath, "utf-8");

    const dropdownMatch = content.match(
      /<Dropdown[\s\S]*?getPopupContainer[\s\S]*?>/
    );

    expect(dropdownMatch).not.toBeNull();
    
    const getPopupContainerMatch = content.match(
      /getPopupContainer=\{.*?document\.body/
    );
    expect(getPopupContainerMatch).not.toBeNull();
  });
});
