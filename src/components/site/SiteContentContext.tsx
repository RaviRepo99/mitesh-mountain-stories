import { type ReactNode } from "react";

import type { SiteContent } from "@/lib/site-content-schema";

import { SiteContentContext } from "./site-content-context";

export function SiteContentProvider({
  value,
  children,
}: {
  value: SiteContent;
  children: ReactNode;
}) {
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}
