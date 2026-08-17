PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS complaints;

CREATE TABLE complaints(
    complaint_id INTEGER PRIMARY KEY,
    resident_name TEXT NOT NULL,
    room_number TEXT NOT NULL,
    contact TEXT NOT NULL,
    category TEXT NOT NULL,
    description TEXT NOT NULL,
    date TEXT NOT NULL,
    priority TEXT NOT NULL,
    status TEXT NOT NULL
);

SELECT name
FROM sqlite_master
WHERE type='table';
INSERT INTO complaints(
    complaint_id,
    resident_name,
    room_number,
    contact,
    category,
    description,
    date,
    priority,
    status
)
VALUES(
    1,
    'Rahul',
    'A-101',
    '9876543210',
    'Water Supply',
    'No water supply in the morning.',
    '2026-08-17',
    'High',
    'Pending'
);

INSERT INTO complaints(
    complaint_id,
    resident_name,
    room_number,
    contact,
    category,
    description,
    date,
    priority,
    status
)
VALUES(
    2,
    'Aisha',
    'B-204',
    '9876543211',
    'Internet',
    'Wi-Fi is not working properly.',
    '2026-08-17',
    'Medium',
    'In Progress'
);

INSERT INTO complaints(
    complaint_id,
    resident_name,
    room_number,
    contact,
    category,
    description,
    date,
    priority,
    status
)
VALUES(
    3,
    'Arun',
    'C-105',
    '9876543212',
    'Electricity',
    'Light is not working in the room.',
    '2026-08-16',
    'Low',
    'Resolved'
);
SELECT * FROM complaints;
UPDATE complaints
SET status = 'Resolved'
WHERE complaint_id = 2;

SELECT * FROM complaints;
DELETE FROM complaints
WHERE complaint_id = 1;

SELECT * FROM complaints;