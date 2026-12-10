/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Pool } from "mysql2/promise";
import { Migration } from "./types.js";

const initialProjects = [
  {
    slug: "rishi-portfolio",
    category: "portfolios",
    title: "Rishi’s Portfolio",
    description: "A personal portfolio sharing projects, skills, and a developer journey.",
    href: "https://realrishiiscool.github.io/Myweb/",
    linkType: "live",
    displayOrder: 10,
  },
  {
    slug: "sgpa-calculator",
    category: "static",
    title: "SGPA Calculator",
    description: "A quick way for students to calculate semester grade point averages.",
    href: "https://realrishiiscool.github.io/sgpacal/",
    linkType: "live",
    displayOrder: 10,
  },
  {
    slug: "backlog-buster",
    category: "static",
    title: "Backlog Buster",
    description: "A student project designed to make backlog tracking easier.",
    href: "https://backlogbuster.github.io/backlogbuster/",
    linkType: "live",
    displayOrder: 20,
  },
  {
    slug: "word-games-links",
    category: "static",
    title: "Word Games Links",
    description: "A small collection of word-game links in one place.",
    href: "https://realrishiiscool.github.io/wordgameslinks/",
    linkType: "live",
    displayOrder: 30,
  },
  {
    slug: "skillspark-source",
    category: "full-stack",
    title: "SkillSpark",
    description: "A full-stack learning project. The source repository is available; a hosted demo is coming later.",
    href: "https://github.com/realrishiiscool/skillspark-test",
    linkType: "source",
    displayOrder: 10,
  },
];

export const migration023: Migration = {
  id: "023_student_project_catalog",
  name: "Create student project showcase catalog",
  up: async (pool: Pool) => {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS student_projects (
        id VARCHAR(36) PRIMARY KEY,
        slug VARCHAR(120) NOT NULL UNIQUE,
        category VARCHAR(32) NOT NULL,
        title VARCHAR(180) NOT NULL,
        studentName VARCHAR(180) NULL,
        description TEXT NOT NULL,
        href VARCHAR(2048) NOT NULL,
        linkType ENUM('live', 'source') NOT NULL DEFAULT 'live',
        status ENUM('published', 'draft', 'coming_soon') NOT NULL DEFAULT 'published',
        displayOrder INT NOT NULL DEFAULT 0,
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_student_projects_public_order (status, category, displayOrder)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    for (const project of initialProjects) {
      await pool.query(
        `INSERT IGNORE INTO student_projects
          (id, slug, category, title, description, href, linkType, status, displayOrder)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'published', ?)`,
        [
          `stp-${project.slug}`,
          project.slug,
          project.category,
          project.title,
          project.description,
          project.href,
          project.linkType,
          project.displayOrder,
        ],
      );
    }
  },
};
