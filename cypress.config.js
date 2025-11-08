const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    setupNodeEvents(on, config) {
      // Test dashboard integration
      const fs = require('fs');
      const path = require('path');
      const dashboardPath = path.join(__dirname, '../public/test-results.json');
      
      let testResults = {
        total: 0,
        passed: 0,
        failed: 0,
        running: 0,
        tests: [],
        currentTest: null,
        startTime: null,
        endTime: null
      };

      function writeTestResults() {
        try {
          fs.writeFileSync(dashboardPath, JSON.stringify(testResults, null, 2));
        } catch (err) {
          console.error('Error writing test results:', err);
        }
      }

      // Reset on run start and open dashboard
      on('before:run', () => {
        testResults = {
          total: 0,
          passed: 0,
          failed: 0,
          running: 0,
          tests: [],
          currentTest: null,
          startTime: new Date().toISOString(),
          endTime: null
        };
        writeTestResults();
        
        // Open dashboard automatically when tests start
        const { exec } = require('child_process');
        const dashboardUrl = 'http://localhost:3000/test-dashboard';
        
        if (process.platform === 'win32') {
          exec(`start ${dashboardUrl}`, (error) => {
            if (error) console.log('Dashboard açılamadı:', error.message);
          });
        } else if (process.platform === 'darwin') {
          exec(`open ${dashboardUrl}`, (error) => {
            if (error) console.log('Dashboard açılamadı:', error.message);
          });
        } else {
          exec(`xdg-open ${dashboardUrl}`, (error) => {
            if (error) console.log('Dashboard açılamadı:', error.message);
          });
        }
      });

      // Track spec start
      on('before:spec', (spec) => {
        testResults.currentTest = spec.relative;
        testResults.running = 1;
        writeTestResults();
      });

      // Track spec end
      on('after:spec', (spec, results) => {
        testResults.running = 0;
        testResults.currentTest = null;
        writeTestResults();
      });

      // Track run end
      on('after:run', (results) => {
        testResults.endTime = new Date().toISOString();
        writeTestResults();
      });

      // Custom tasks for test tracking from support files
      on('task', {
        'test:start': (testName) => {
          testResults.currentTest = testName;
          testResults.running = 1;
          
          const existingTest = testResults.tests.find(t => t.name === testName);
          if (!existingTest) {
            testResults.tests.push({
              name: testName,
              status: 'running',
              error: null,
              startTime: new Date().toISOString()
            });
            testResults.total++;
          } else {
            existingTest.status = 'running';
            existingTest.startTime = new Date().toISOString();
          }
          
          writeTestResults();
          return null;
        },
        
        'test:end': ({ name, status, error }) => {
          testResults.running = 0;
          testResults.currentTest = null;
          
          const test = testResults.tests.find(t => t.name === name);
          if (test) {
            const oldStatus = test.status;
            test.status = status;
            test.error = error;
            test.endTime = new Date().toISOString();
            
            // Sadece durum değiştiyse sayacı güncelle
            if (oldStatus !== 'passed' && status === 'passed') {
              testResults.passed++;
            } else if (oldStatus !== 'failed' && status === 'failed') {
              testResults.failed++;
            }
          }
          
          writeTestResults();
          return null;
        },
        
        'test:update': ({ name, status, error }) => {
          const test = testResults.tests.find(t => t.name === name);
          if (test) {
            test.status = status;
            test.error = error;
            if (status === 'passed') {
              testResults.passed++;
            } else if (status === 'failed') {
              testResults.failed++;
            }
          }
          writeTestResults();
          return null;
        },
        
        'openDashboard': () => {
          // Dashboard'u açmak için child process kullan
          const { exec } = require('child_process');
          const dashboardUrl = 'http://localhost:3000/test-dashboard';
          
          // Windows için
          if (process.platform === 'win32') {
            exec(`start ${dashboardUrl}`);
          } 
          // macOS için
          else if (process.platform === 'darwin') {
            exec(`open ${dashboardUrl}`);
          } 
          // Linux için
          else {
            exec(`xdg-open ${dashboardUrl}`);
          }
          
          return null;
        }
      });

      return config;
    },
  },
});
