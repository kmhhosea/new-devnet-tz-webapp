-- File: database/schema.sql

CREATE TYPE difficulty_level AS ENUM ('Easy', 'Medium', 'Hard');

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    reputation INTEGER DEFAULT 0,
    streak_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE problems (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    field VARCHAR(100) NOT NULL, -- e.g., AI, IoT, CS
    difficulty difficulty_level NOT NULL,
    university_source VARCHAR(255),
    base_points INTEGER DEFAULT 10,
    constraints JSONB,
    starter_code TEXT,
    test_cases JSONB NOT NULL, -- Input/Output pairs
    is_open_ended BOOLEAN DEFAULT FALSE -- Determines if AI grading is required
);

CREATE TABLE submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    problem_id UUID REFERENCES problems(id),
    code_body TEXT NOT NULL,
    language VARCHAR(20) NOT NULL,
    status VARCHAR(20), -- 'passed', 'failed', 'pending_ai'
    score_earned INTEGER DEFAULT 0,
    ai_feedback TEXT, -- Detailed breakdown from GPT
    execution_time FLOAT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
