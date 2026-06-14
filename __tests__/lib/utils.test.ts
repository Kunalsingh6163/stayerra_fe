import { cn } from "@/lib/utils";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("card", undefined, false, "active")).toBe("card active");
  });
});
