-- File: database/seeders/initial_data.sql
INSERT INTO problems (title, description, field, difficulty, university_source, is_open_ended, test_cases)
VALUES (
  'Smart Traffic AI', 
  'Optimize a traffic light timing algorithm using sensor data inputs.', 
  'Artificial Intelligence', 
  'Hard', 
  'UDSM', 
  true, 
  '[{"input": "[10, 2, 5]", "output": "30"}]'
);
