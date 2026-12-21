import { useContext } from "react";

import { SiteContentContext } from "./site-content-context";

export function useSiteContent() {
  return useContext(SiteContentContext);
}
