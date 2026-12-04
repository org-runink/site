# Release notes

## 20261204-150822 (4dd42fb)

## Release Notes

This release introduces the TIDDE product name across the site, updates privacy documentation for Luna and TIDE, adds a company team section, and refines CI/CD workflows.

### Added
*   **Website & Content:**
    *   Added a team section to the company page featuring photographs, names, and roles for each member.
    *   Added a Linux kernel page for the River subsystem (`/river/kernel/`).
    *   Added a website chat widget and privacy notice.
*   **Privacy & Compliance:**
    *   Added privacy policies for FACE, PULSE, and Luna that specify the publisher, response time, complaint contact, and governing law.
    *   Added documentation for account deletion procedures for every app, detailed in each app's specific terms.
    *   Added privacy documentation for Luna’s handling of food orders and reservations (the "butler" feature), noting it is only active when asked.
    *   Added documentation for Luna’s service counts (hourly, anonymous, no identifier) and linked the analytics line to these metrics.
    *   Added documentation specifying that Luna stores body records and names every photo read.
    *   Added documentation naming every Health Connect type Luna reads, as well as camera access.
*   **CI/CD:**
    *   Added a single build-and-gate job for every PR, including fork PRs.
    *   Added build and deploy capabilities on the public-ci runner.

### Changed
*   **Product Naming:**
    *   Updated the product name to **TIDDE** across the product, pricing, whitepaper, account, and general site pages.
    *   Updated content to name each product with its expansion at first mention.
    *   Updated the River "hardware-you-own" card to use plain wording.
*   **Privacy & Compliance:**
    *   Updated TIDE documentation to describe actions within administrator-set limits.
    *   Updated the general privacy policy to link to the TIDE privacy policy.
    *   Updated the public contact address from `privacy@runink.org` to `contact@runink.org`.
*   **Site Structure:**
    *   Removed the retired subsystem, including its papers, industry pages, mirror tooling, and associated claims.

### Fixed
*   **Site:**
    *   Fixed the company page to display the team section only on that specific page.
    *   Fixed the public contact address to correctly display `contact@runink.org`.

## 20260923-124414 (0682936)

## Release Notes

### Introduction
This release includes updates related to the naming and description of the sovereign server image.

### Changes
- Added: The server image is now referred to as the "Runink River Sovereignty Server (RIVER)".
- Changed: The description of the "Runink River Sovereignty Server (RIVER)" in `content/downloads.md` has been updated to clarify its purpose as the server image carrying Runink TIDE, the platform the FACE and PULSE apps run on.
- Changed: The term "sovereign server image" has been renamed to "Runink River Sovereignty Server (RIVER)" in the answer to the question "Is there anything we can put in someone's hands today?" in `content/products/face.md`.

