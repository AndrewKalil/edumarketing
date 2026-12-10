import { Navigate } from "react-router-dom";

import { SettingsSection } from "~constants";

// /settings opens on Contact details.
export const SettingsIndexRedirect = () => <Navigate to={SettingsSection.Contact} replace />;
