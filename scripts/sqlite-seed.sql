PRAGMA foreign_keys = OFF;
BEGIN TRANSACTION;

-- Drop existing tables
DROP TABLE IF EXISTS Comment;
DROP TABLE IF EXISTS Task;
DROP TABLE IF EXISTS ProjectMember;
DROP TABLE IF EXISTS Project;
DROP TABLE IF EXISTS User;

-- Create tables
CREATE TABLE User (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Project (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ownerId INTEGER NOT NULL,
  FOREIGN KEY (ownerId) REFERENCES User(id)
);

CREATE TABLE ProjectMember (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  role TEXT NOT NULL,
  userId INTEGER NOT NULL,
  projectId INTEGER NOT NULL,
  UNIQUE(userId, projectId),
  FOREIGN KEY (userId) REFERENCES User(id),
  FOREIGN KEY (projectId) REFERENCES Project(id)
);

CREATE TABLE Task (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'TODO',
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  projectId INTEGER NOT NULL,
  assigneeId INTEGER,
  FOREIGN KEY (projectId) REFERENCES Project(id),
  FOREIGN KEY (assigneeId) REFERENCES User(id)
);

CREATE TABLE Comment (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  body TEXT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  authorId INTEGER NOT NULL,
  taskId INTEGER NOT NULL,
  FOREIGN KEY (authorId) REFERENCES User(id),
  FOREIGN KEY (taskId) REFERENCES Task(id)
);

-- Seed data
INSERT INTO User (email, name) VALUES
  ('alice@example.com', 'Alice'),
  ('bob@example.com', 'Bob'),
  ('charlie@example.com', 'Charlie');

INSERT INTO Project (name, description, ownerId) VALUES
  ('Launch Website', 'Marketing site and landing pages', 1),
  ('Mobile App', 'Cross-platform MVP', 2);

INSERT INTO ProjectMember (role, userId, projectId) VALUES
  ('owner', 1, 1),
  ('maintainer', 2, 1),
  ('contributor', 3, 1),
  ('owner', 2, 2),
  ('contributor', 1, 2);

INSERT INTO Task (title, description, status, projectId, assigneeId) VALUES
  ('Design homepage', 'Wireframes and high-fidelity mockups', 'IN_PROGRESS', 1, 1),
  ('Implement hero section', 'Responsive layout with CTA', 'TODO', 1, 2),
  ('Analytics instrumentation', 'Add page view and conversion tracking', 'TODO', 1, 3),
  ('Build onboarding screens', 'Sign in and first-run experience', 'IN_PROGRESS', 2, 2),
  ('Push notifications', 'Basic push setup', 'TODO', 2, 1);

INSERT INTO Comment (body, authorId, taskId) VALUES
  ('Draft ready for review.', 1, 1),
  ('CTA copy suggestions added.', 2, 2),
  ('Setup PR to add tracking code.', 3, 3),
  ('Added UX notes for onboarding.', 1, 4),
  ('Checking provider support.', 2, 5);

COMMIT;
PRAGMA foreign_keys = ON;
