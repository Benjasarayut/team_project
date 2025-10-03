PRAGMA foreign_keys = ON;

-- ข้อมูลตัวอย่าง Supervisors
INSERT OR IGNORE INTO supervisors (code, name) VALUES
('SP001', 'Sophie'),
('SP002', 'Sam');

-- ข้อมูลตัวอย่าง Agents
INSERT OR IGNORE INTO agents (code, name, status) VALUES
('AG001', 'Alice', 'online'),
('AG002', 'Bob',   'offline');
