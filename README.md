1. Install Playwright
2. Install npm
    npm init playwright@latest
3. VS Code setup
    1.1  VS code extension-
        ESLint  by miscrofost
        Playwright test for VScode
4. terminal Command
    ## Run All  tests in Playwright
        npx playwright test
        npx playwright test --headed
    ## Run specific test
        npx playwright test loginTest.spec.ts --headed
    ## See Test report
        npx playwright show-report

5. Install environment
    terminal
        npm install dotenv --save     
    Set ENV in cmd terminal
        set NODE_ENV=dev
    check env
        echo %NODE_ENV%
6. 
    npm install crypto-js
    npm install --save-dev @types/crypto-js

7. Logger
    npm i winston
    npm i moment-timezone
