# Release notes

## 20261130-190858 (847be04)

## Release Notes

This update introduces the **TIDDE** product name, expands privacy documentation across all services, adds new pricing and estimator features, and updates CI/CD infrastructure.

### Added
*   **Product & Pricing:**
    *   Introduced **Runink TIDDE** as the product name across product, pricing, whitepaper, and account pages.
    *   Added **Runink TIDE** and **PULSE** pricing based on the 2026-11-06 price book, available in four languages, including costs for automated voice agents.
    *   Implemented a pricing estimator on the **FACE** page (FACE Lite: $85/$99, Dedicated: $165; Services: $200/hr; Provisioning cap: $150).
    *   Added a team section to the company page featuring photographs, names, and roles for each member.
    *   Added a Linux kernel page for the River subsystem (`/river/kernel/`).
*   **Privacy & Compliance:**
    *   Added **Runink TIDE** privacy policy at `/tide-privacy/`.
    *   Updated **FACE**, **PULSE**, and **Luna** privacy policies to specify the publisher, response time, complaint authority, and governing law.
    *   Added account deletion procedures for every app, documented in each app's specific terms.
    *   Expanded **Luna** privacy documentation to cover:
        *   Storage of body records and naming of every photo read.
        *   Naming of every Health Connect type read and camera usage.
        *   Food orders and reservations ("the butler") functionality, active only when requested.
        *   Service counts (hourly, anonymous, no identifier) with analytics links.
    *   Added documentation for **TIDE** actions within administrator-set limits.

### Changed
*   **Content & Branding:**
    *   Renamed the product to **TIDDE** in the product, pricing, whitepaper, and account pages.
    *   Updated content to name each product with its expansion at first mention.
    *   Revised wording on the "hardware-you-own" card in the River section to use plain language.
    *   Updated the product description in privacy content to reflect **Runink TIDDE**.
*   **Infrastructure & CI:**
    *   Configured CI to use a single build-and-gate job for all PRs, including fork PRs.
    *   Updated CI to build and deploy on the internal public-ci runner.

### Fixed
*   **Site & Content:**
    *   Restricted the team section display to the company page only.
    *   Updated the public contact address from `privacy@runink.org` to `contact@runink.org` across the site.
    *   Linked the **TIDE** privacy policy from the general privacy policy.
    *   Removed the retired subsystem, including its papers, industry pages, mirror tooling, and associated claims.

## 20260923-124414 (0682936)

## Release Notes

### Introduction
This release includes updates related to the naming and description of the sovereign server image.

### Changes
- Added: The server image is now referred to as the "Runink River Sovereignty Server (RIVER)".
- Changed: The description of the "Runink River Sovereignty Server (RIVER)" in `content/downloads.md` has been updated to clarify its purpose as the server image carrying Runink TIDE, the platform the FACE and PULSE apps run on.
- Changed: The term "sovereign server image" has been renamed to "Runink River Sovereignty Server (RIVER)" in the answer to the question "Is there anything we can put in someone's hands today?" in `content/products/face.md`.

