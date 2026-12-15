
#!/bin/bash

# This script initializes the database for the development environment.

set -e

echo "Initializing development database..."

mysql -h 127.0.0.1 -P 3306 -u root -p <<'SQL'

-- Create database
CREATE DATABASE IF NOT EXISTS unibook;
CREATE DATABASE IF NOT EXISTS unibook_test;

-- Create user
CREATE USER IF NOT EXISTS 'unibook'@'%'
IDENTIFIED BY 'unibook';

CREATE USER IF NOT EXISTS 'unibook_test'@'%'
IDENTIFIED BY 'unibook_test';

CREATE USER IF NOT EXISTS 'unibook_migrator'@'%'
IDENTIFIED BY 'unibook_migrator';


-- Grant permissions
GRANT SELECT, INSERT, UPDATE, DELETE
ON unibook.*
TO 'unibook'@'%';

GRANT SELECT, INSERT, UPDATE, DELETE
ON unibook_test.*
TO 'unibook_test'@'%';

GRANT SELECT, INSERT, UPDATE, DELETE,
      CREATE, ALTER, DROP, INDEX
ON unibook.*
TO 'unibook_migrator'@'%';
SQL

echo "Development database initialized successfully!"