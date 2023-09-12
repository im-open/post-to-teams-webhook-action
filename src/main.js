const core = require('@actions/core');
const axios = require('axios');

/*
Getting different inputs
  - Use the different functions to get different input types
  - Use the required option as the second argument to these functions rather than manually checking arguments
Inputs Examples:
  const myBoolInput = core.getBooleanInput('is-required');                // Getting boolean input
  const myMultilineInput = core.getMultilineInput('is-required');         // Getting multiline input
  const myStringInput = core.getInput('optional-string');                 // Getting string input (optional)
  const myRequiredInput = core.getInput('required', requiredArgOptions);  // Getting string input (required)


*/

async function run() {
  const url = core.getInput('URL', { required: true, trimWhitespace: true });
  const text = core.getInput('text', { required: true, trimWhitespace: true });
  const themeColor = core.getInput('themeColor', { trimWhitespace: true });
  const title = core.getInput('title', { trimWhitespace: true });
  const sections = core.getMultilineInput('sections', { trimWhitespace: true }).join('');

  let requestObj = {
    '@type': 'MessageCard',
    '@context': 'https://schema.org/extensions',
    text: text
  };

  if (themeColor) {
    requestObj.themeColor = themeColor;
  }
  if (title) {
    requestObj.title = title;
  }
  if (sections) {
    const sectionsObj = JSON.parse(sections);
    //TODO: ensure that sectionsObj is an array and that all the members of that array are objects.
    requestObj.sections = sectionsObj;
  }

  try {
    var resp = await axios.post(url, requestObj, {
      headers: { 'content-type': 'application/json' }
    });
    core.info(`Response Status from Teams Webhook: ${resp.status}`);
  } catch (error) {
    core.setFailed(`Action failed with error ${error}`);
  }
}

run();
