-- Seed data for books and frameworks
-- This file can be run directly in Supabase SQL Editor

-- Seed 5 books
INSERT INTO books (id, title, author, summary, key_concepts) VALUES
('b1000000-0000-0000-0000-000000000001', 'Think and Grow Rich', 'Napoleon Hill', 'Classic guide to achieving success through mindset and persistence', ARRAY['Desire', 'Faith', 'Autosuggestion', 'Specialized Knowledge', 'Imagination']),
('b1000000-0000-0000-0000-000000000002', 'Atomic Habits', 'James Clear', 'Practical guide to building good habits and breaking bad ones', ARRAY['1% Better', 'Habit Stacking', 'Environment Design', 'Identity Change']),
('b1000000-0000-0000-0000-000000000003', 'Getting Things Done', 'David Allen', 'Productivity methodology for stress-free achievement', ARRAY['Capture', 'Clarify', 'Organize', 'Reflect', 'Engage']),
('b1000000-0000-0000-0000-000000000004', 'Extreme Ownership', 'Jocko Willink', 'Leadership principles from Navy SEALs', ARRAY['Extreme Ownership', 'No Bad Teams', 'Believe', 'Check the Ego', 'Decentralized Command']),
('b1000000-0000-0000-0000-000000000005', 'Give and Take', 'Adam Grant', 'Why helping others drives success', ARRAY['Givers', 'Takers', 'Matchers', 'Otherish Giving'])
ON CONFLICT DO NOTHING;

-- Seed frameworks
INSERT INTO frameworks (book_id, name, description, triggers, principles, application_prompts) VALUES
-- Think and Grow Rich
('b1000000-0000-0000-0000-000000000001', 'Definite Chief Aim', 'Clear written goal with deadline', ARRAY['goal', 'dream', 'want', 'achieve', 'success'], '["Write your goal clearly", "Set a deadline", "Determine what you will give in return", "Create a plan", "Read it twice daily"]'::jsonb, ARRAY['What specifically do you want to achieve?', 'By when?', 'What are you willing to sacrifice for it?']),
('b1000000-0000-0000-0000-000000000001', 'Mastermind Principle', 'Power of aligned minds working together', ARRAY['team', 'support', 'alone', 'help', 'network'], '["Find 2+ people with shared goals", "Meet regularly", "Give before taking", "Maintain harmony"]'::jsonb, ARRAY['Who could be in your mastermind group?', 'What value could you bring them?']),
-- Atomic Habits
('b1000000-0000-0000-0000-000000000002', 'Habit Loop', 'Cue-Craving-Response-Reward cycle', ARRAY['habit', 'routine', 'automatic', 'consistent', 'daily'], '["Make it obvious (cue)", "Make it attractive (craving)", "Make it easy (response)", "Make it satisfying (reward)"]'::jsonb, ARRAY['What triggers this behavior?', 'How can you make the good habit easier?', 'What immediate reward could reinforce it?']),
('b1000000-0000-0000-0000-000000000002', 'Identity-Based Habits', 'Become the type of person who...', ARRAY['identity', 'believe', 'type of person', 'who I am'], '["Focus on who you want to become", "Each action is a vote for your identity", "Small wins build evidence"]'::jsonb, ARRAY['What type of person achieves this goal?', 'What would that person do in this situation?']),
-- GTD
('b1000000-0000-0000-0000-000000000003', 'Weekly Review', 'Regular system maintenance', ARRAY['overwhelmed', 'behind', 'catch up', 'review', 'organize'], '["Get clear: process inbox to zero", "Get current: review calendars and lists", "Get creative: brainstorm new ideas"]'::jsonb, ARRAY['When did you last do a complete review?', 'What is sitting in your mental inbox right now?']),
('b1000000-0000-0000-0000-000000000003', 'Next Action Thinking', 'Define concrete next steps', ARRAY['stuck', 'procrastinate', 'unclear', 'next step', 'action'], '["What is the very next physical action?", "If you can not do it, what is blocking you?", "2-minute rule: do it now if quick"]'::jsonb, ARRAY['What is the very next action you could take?', 'Why have you not taken it yet?']),
-- Extreme Ownership
('b1000000-0000-0000-0000-000000000004', 'Extreme Ownership', 'Take full responsibility', ARRAY['blame', 'fault', 'excuse', 'responsible', 'control'], '["There are no bad teams, only bad leaders", "Own every failure", "Find what YOU could have done differently"]'::jsonb, ARRAY['What part of this situation did you control?', 'If you were fully responsible, what would you do differently?']),
('b1000000-0000-0000-0000-000000000004', 'Prioritize and Execute', 'Focus on highest priority', ARRAY['overwhelmed', 'too much', 'priority', 'focus', 'urgent'], '["Identify highest priority problem", "Develop solution", "Direct all resources there", "Move to next priority"]'::jsonb, ARRAY['What is the single most important thing right now?', 'What would happen if you only did that one thing?']),
-- Give and Take
('b1000000-0000-0000-0000-000000000005', 'Otherish Giving', 'Help others while protecting yourself', ARRAY['help', 'give', 'others', 'generous', 'network'], '["Give with no strings attached", "Set boundaries to avoid burnout", "Give in ways that use your strengths", "Give where you can see impact"]'::jsonb, ARRAY['How could helping someone else also advance your goals?', 'Where might you be giving too much or too little?'])
ON CONFLICT DO NOTHING;
