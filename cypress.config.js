const { defineConfig } = require("cypress");
import 'dotenv/config'

module.exports = defineConfig({
  ///allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://api.restful-api.dev',
    setupNodeEvents(on, config) {
      config.env.username = process.env.CYPRESS_USERNAME
      config.env.password = process.env.CYPRESS_PASSWORD

      return config  // implement node event listeners here
    },
  },
});
