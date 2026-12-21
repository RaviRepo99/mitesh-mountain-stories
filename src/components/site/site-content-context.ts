import { createContext } from "react";

import { defaultSiteContent, type SiteContent } from "@/lib/site-content-schema";

export const SiteContentContext = createContext<SiteContent>(defaultSiteContent);
