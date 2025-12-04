// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'console';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries : 2,

  timeout: 50 *1000,
  expect:{
    timeout: 5000,
  },

  reporter:'html',
  projects: [
    {
      name : 'safari',
       use: {
    browserName: 'webkit',
    headless:true,
    screenshot : 'off',
    trace : 'on',//off,on
  }
},
  {
    name : 'chrome',
     use: {
    browserName: 'chromium',
    headless: false,
    screenshot : 'on',
    trace : 'on',
    //viewport : {width:720, height:720}

  },
  }
 ]

 

  
});

module.exports = config

