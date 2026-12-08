/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pool } from "mysql2/promise";
import { Migration } from "./types.js";
import { columnExists, tableExists } from "./utils.js";

export const migration022: Migration = {
  id: "022_reconcile_dashboard_enrollment_metrics",
  name: "Restore enrollment metrics columns used by the admin dashboard",
  up: async (pool: Pool) => {
    const requiredColumns: Array<{ table: string; column: string; definition: string }> = [
      { table: "enrollments", column: "progressPercentage", definition: "INT NOT NULL DEFAULT 0" },
      { table: "enrollments", column: "dueDate", definition: "VARCHAR(50) NULL" },
      { table: "enrollments", column: "deletedAt", definition: "VARCHAR(50) NULL" },
      { table: "assessment_assignments", column: "deletedAt", definition: "VARCHAR(50) NULL" },
    ];

    for (const { table, column, definition } of requiredColumns) {
      if (await tableExists(pool, table) && !(await columnExists(pool, table, column))) {
        console.log(`[Migration 022] Adding missing ${table}.${column} column...`);
        await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
      }
    }
  },
};
