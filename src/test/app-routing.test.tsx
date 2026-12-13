import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { WORK_PAGE_DESCRIPTION } from "@/routes/work";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(["/", "/services", "/work", "/about", "/contact"])(
    "matches the %s portfolio page instead of falling back to not found",
    (path) => {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

      const matches = router.matchRoutes(path);

      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    },
  );

  it("builds the Career & Business Growth Management System section link on Work", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const location = router.buildLocation({ to: "/work", hash: "career-business-growth" });

    expect(location.pathname).toBe("/work");
    expect(location.hash).toBe("#career-business-growth");
  });

  it("keeps the Work page search description at 150 characters", () => {
    expect(WORK_PAGE_DESCRIPTION).toHaveLength(150);
  });
});
