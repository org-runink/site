// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink

export type Workflow = {
  summary: string;
  steps: Array<{ title: string; owner: string; detail: string }>;
  approvers: string;
  watchouts: string[];
};
