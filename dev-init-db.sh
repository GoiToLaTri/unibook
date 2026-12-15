
#!/bin/bash

# This script initializes the database for the development environment.

set -e

echo "Initializing development database..."

mysql -u root -p <<'SQL'

-- Create database
CREATE DATABASE IF NOT EXISTS unibook;

-- Create user
CREATE USER IF NOT EXISTS 'unibook'@'%'
IDENTIFIED BY 'unibook';

-- Grant permissions
GRANT SELECT, INSERT, UPDATE, DELETE
ON unibook.*
TO 'unibook'@'%';

SQL

echo "Development database initialized successfully!"