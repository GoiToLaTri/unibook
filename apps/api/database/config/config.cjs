const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({
  path: path.resolve(__dirname, '../../.env.dev'),
});

module.exports = {
  development: {
    use_env_variable: 'MIGRATOR_DATABASE_URL',
    dialect: 'mysql',
  },

  test: {
    use_env_variable: 'MIGRATOR_TEST_DATABASE_URL',
    dialect: 'mysql',
  },

  production: {
    use_env_variable: 'MIGRATOR_DATABASE_URL',
    dialect: 'mysql',
  },
};