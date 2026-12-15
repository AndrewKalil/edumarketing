# 42 — Top bar portal links (Sunland site)

## Parent
`tickets/79-portal-links`

## End state
- The top bar shows **Parent Portal** and **Teacher Portal** after "Parent resources", each only when its address is set in Settings.
- Each is a plain external link that opens in a new tab (`rel="noopener noreferrer"`).
- Neither set: the top bar is unchanged.
- At 390px the bar shows only the portal links that are set plus the phone number (Calendar and Parent resources stay in the menu). Touch targets stay at least 44px tall. No sideways scroll.
- Sunland's real addresses (parent `https://sis.factsmgt.com/family-portal/en-us?districtcode=sb-bhs`, teacher `https://sis.factsmgt.com/admin?districtcode=sb-bhs`) come from the data (backend 69 seeds them), never from site code.

## Builds on
Backend 69, domain 32, `apps/sites/sunland/tickets/03-site-shell`.

## References
`src/components/TopBar/`, `src/services/school/school.types.ts`, `src/providers` (`useSchool`).
