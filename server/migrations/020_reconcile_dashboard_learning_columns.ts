/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pool } from "mysql2/promise";
import { Migration } from "./types.js";
import { columnExists, tableExists } from "./utils.js";

/**
 * Reconcile learning columns on databases whose migration history says the
 * original learning-engine migration ran even though those columns are absent.
 */
export const migration020: Migration = {
  id: "020_reconcile_dashboard_learning_columns",
  name: "Reconcile dashboard and learning columns on existing schemas",
  up: async (pool: Pool) => {
    const requiredColumns: Array<{ table: string; column: string; definition: string }> = [
      { table: "courses", column: "estimatedDuration", definition: "VARCHAR(50) NULL" },
      { table: "lessons", column: "assessmentId", definition: "VARCHAR(36) NULL" },
      { table: "progress", column: "lastAccessedAt", definition: "VARCHAR(50) NULL" },
      { table: "enrollments", column: "lastAccessedAt", definition: "VARCHAR(50) NULL" },
    ];

    for (const { table, column, definition } of requiredColumns) {
      if (await tableExists(pool, table) && !(await columnExists(pool, table, column))) {
        console.log(`[Migration 020] Adding missing ${table}.${column} column...`);
        await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN \`${column}\` ${definition}`);
      }
    }
  },
};
