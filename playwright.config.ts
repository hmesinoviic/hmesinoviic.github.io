import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'./tests',
 fullyParallel:false,
 use:{baseURL:'http://127.0.0.1:3100',headless:true,launchOptions:process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:{}},
 webServer:{command:'npm run start -- --port 3100 --hostname 127.0.0.1',url:'http://127.0.0.1:3100',reuseExistingServer:!process.env.CI,timeout:60000},
 reporter:'list'
});
