// Cypress plugin for test dashboard
const fs = require('fs');
const path = require('path');

const dashboardPath = path.join(__dirname, '../../public/test-results.json');

function writeTestResults(results) {
  fs.writeFileSync(dashboardPath, JSON.stringify(results, null, 2));
}

module.exports = (on, config) => {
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

  on('task', {
    'test:start': (testName) => {
      testResults.startTime = testResults.startTime || new Date().toISOString();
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
      
      writeTestResults(testResults);
      return null;
    },
    
    'test:end': ({ name, status, error }) => {
      testResults.running = 0;
      testResults.currentTest = null;
      
      const test = testResults.tests.find(t => t.name === name);
      if (test) {
        test.status = status;
        test.error = error;
        test.endTime = new Date().toISOString();
        
        if (status === 'passed') {
          testResults.passed++;
        } else if (status === 'failed') {
          testResults.failed++;
        }
      }
      
      writeTestResults(testResults);
      return null;
    },
    
    'test:reset': () => {
      testResults = {
        total: 0,
        passed: 0,
        failed: 0,
        running: 0,
        tests: [],
        currentTest: null,
        startTime: null,
        endTime: null
      };
      writeTestResults(testResults);
      return null;
    }
  });

  return config;
};

