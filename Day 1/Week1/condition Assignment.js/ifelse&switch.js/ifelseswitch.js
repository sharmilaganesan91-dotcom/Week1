//Program for If-else(2 condition to check):
function launchBrowser(browserName) {
 if (browserName === "chrome") {
        console.log("Launching Chrome browser");
    }
    else {
        console.log("Launching other browser");
    }
}
//Program for Switch case Break(Multi Conditions to  check):
function runTests(testType) {

    switch (testType) {

        case "smoke":
            console.log("Running Smoke Testing");
            break;

        case "sanity":
            console.log("Running Sanity Testing");
            break;

        case "regression":
            console.log("Running Regression Testing");
            break;

        default:
            console.log("Running Smoke Testing");
    }
}
// Calling first function
launchBrowser("chrome");
launchBrowser("edge");
// Calling second function
runTests("smoke");
runTests("sanity");
runTests("regression");
runTests("performance");
