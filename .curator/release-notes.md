# Release notes

## 20261210-223926 (ead5259)

## Release Notes

This update introduces the BARN installer and documentation, adds new assistants and chat functionality to the site, and resolves mobile layout and CI timeout issues.

### Added
*   **BARN Installer:** Published the single-node BARN installer under `/barn` and linked BARN documentation from the BARN section.
*   **Assistants & Chat:** Added PULSE and Runink assistants along with an information request feature. Configured the visitor chat to point to the site-chat service (currently in DRAFT status) and added chat launchers to PULSE, pricing, team, lore, and product pages.
*   **Libraries:** Added Runink BARN crates to the Libraries section.

### Changed
*   **Mobile Layout:** Fixed the mobile home view to display the story below the map, eliminating sideways panning.
*   **Responsive Design:** Adjusted motion and layout to fit screen width.
*   **CI/CD:** Increased the build job timeout from 30 to 60 minutes to prevent failures on shared public CI runners.
*   **Security & Signing:** Pinned the release-signing key fingerprint and published the public key for BARN.
*   **Web Client:** Updated the client to send and read only minimum necessary data, and to render restricted states and error bodies neutrally.
*   **Content:** Removed competitor and vendor names from copy, pricing comparisons, and tests. Updated descriptions to reference RUNI beside local inference servers without naming other products.
*   **Infrastructure:** Removed the Pages deploy workflow, as publishing is now owned by PULSE.

## 20260923-124414 (0682936)

## Release Notes

### Introduction
This release includes updates related to the naming and description of the sovereign server image.

### Changes
- Added: The server image is now referred to as the "Runink River Sovereignty Server (RIVER)".
- Changed: The description of the "Runink River Sovereignty Server (RIVER)" in `content/downloads.md` has been updated to clarify its purpose as the server image carrying Runink TIDE, the platform the FACE and PULSE apps run on.
- Changed: The term "sovereign server image" has been renamed to "Runink River Sovereignty Server (RIVER)" in the answer to the question "Is there anything we can put in someone's hands today?" in `content/products/face.md`.

