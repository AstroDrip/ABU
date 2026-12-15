-- Run as a PostgreSQL administrator against the default `postgres` database.
-- This creates a limited application login and an empty project database.
-- Set the password interactively with: \password college_app
-- Do not use the postgres superuser as the application's DATABASE_URL user.

CREATE ROLE college_app LOGIN;
CREATE DATABASE college_facility_management OWNER college_app;
