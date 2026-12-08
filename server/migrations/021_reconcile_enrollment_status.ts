/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pool } from "mysql2/promise";
import { Migration } from "./types.js";
import { columnExists, tableExists } from "./utils.js";

export const migration021: Migration = {
  id: "021_reconcile_enrollment_status",
  name: "Restore enrollment status column for analytics and dashboards",
  up: async (pool: Pool) => {
    if (await tableExists(pool, "enrollments") && !(await columnExists(pool, "enrollments", "status"))) {
      console.log("[Migration 021] Adding missing enrollments.status column...");
      await pool.query(`
        ALTER TABLE \`enrollments\`
        ADD COLUMN \`status\` ENUM('assigned', 'not_started', 'in_progress', 'completed', 'expired', 'revoked')
        NOT NULL DEFAULT 'assigned'
      `);
    }
  },
};
