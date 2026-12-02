import { createContext } from "react";

import type { School } from "~services";

export const SchoolContext = createContext<School | null>(null);

export const MISSING_PROVIDER_ERROR = "useSchool() needs a SchoolProvider above it.";
export const UNAVAILABLE_MESSAGE = "This page could not be loaded. Please check your connection and reload.";
