# Release notes

## 20261209-205449 (17c5659)

## Release Notes

This update introduces the PULSE and Runink assistants, implements a self-hosted static website with responsive motion design, and updates privacy documentation and CI/CD pipelines.

### Added
*   **Assistants & Features**: Added PULSE and Runink assistants and an information request feature to the web client.
*   **Website Infrastructure**: Imported the product site into `web/` as a static, self-hosted application.
*   **Motion & Layout**: Implemented an Anime.js motion layer for the home page and adjusted motion/layout to fit screen width.
*   **CI/CD**: Added a single build-and-gate job for all PRs (including forks) and configured builds to deploy on the `public-ci` runner.
*   **Privacy Documentation**: Added records for stored body data, named all Health Connect types and camera access for Luna, and updated privacy content to identify the product as Runink TIDDE.

### Changed
*   **Web Client Security**: Updated the web client to trust no external inputs, sending and reading only minimum necessary data.
*   **State Rendering**: Modified the web client to neutrally render the service's restricted state and error bodies.
*   **Asset Hosting**: Configured the site to serve four typefaces locally, eliminating requests to Google at page load.
*   **Deployment**: Updated deployment to publish `web/` directly to `runink.org` instead of Hugo output.
*   **Content & UI**:
    *   Prerendered the home page to serve under `/site/` or `/` based on a single choice.
    *   Restricted team display to the company page only.
    *   Updated product naming to include expansions at first mention.
    *   Revised wording on the "hardware-you-own" card for clarity.
    *   Added website chat widget and privacy notice.

### Fixed
*   **Home Page**: Resolved issue causing a blank home page.
*   **Responsive Design**: Fixed motion and layout fitting issues on varying screen widths.

## 20260923-124414 (0682936)

## Release Notes

### Introduction
This release includes updates related to the naming and description of the sovereign server image.

### Changes
- Added: The server image is now referred to as the "Runink River Sovereignty Server (RIVER)".
- Changed: The description of the "Runink River Sovereignty Server (RIVER)" in `content/downloads.md` has been updated to clarify its purpose as the server image carrying Runink TIDE, the platform the FACE and PULSE apps run on.
- Changed: The term "sovereign server image" has been renamed to "Runink River Sovereignty Server (RIVER)" in the answer to the question "Is there anything we can put in someone's hands today?" in `content/products/face.md`.

