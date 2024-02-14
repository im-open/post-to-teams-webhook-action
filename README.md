# Post to MS Teams Webhook Connector Action

This action posts any MessageCard content to Teams through the Webhook connector.

## Index

- [Post to MS Teams Webhook Connector Action](#post-to-ms-teams-webhook-connector-action)
  - [Index](#index)
  - [Inputs](#inputs)
  - [Outputs](#outputs)
  - [Usage Examples](#usage-examples)
  - [Contributing](#contributing)
    - [Recompiling Manually](#recompiling-manually)
    - [Incrementing the Version](#incrementing-the-version)
  - [Code of Conduct](#code-of-conduct)
  - [License](#license)

## Inputs

| Parameter | Is Required | Default | Description           |
| --------- | ----------- | ------- | --------------------- |
| `URL`   | true        |         | The configured Webhook connector's URL. |
| `themeColor` | false | _none_ | An optional six hexadecimal digit color value displayed with the card. |
| `title` | false | _none_ | An optional plain text title to display prominently at the top of the card. |
| `text` | true |    | The primary text of the card in Markdown format. |
| `sections` | false | _none_ | Text containing a JSON array of section objects. See details below. |

## Outputs

This action does not produce any output.

## Usage Examples

```yml
jobs:
  jobname: 
    runs-on: ubuntu-latest # this action will work on any runner
    steps:

      - name: Post message to Teams
        uses: im-open/post-to-teams-webhook-action@v1.0.2
        with:
          URL: 'https://...' # Get this from the configured WebHook connector in an MS Teams channel
          title: An optional plain text title for the top of the card
          themeColor: 2ea44f # A decent green to signal success
          text: |
            # Heading

            *Markdown* content can be **included** in the message card. See [Here](https://learn.microsoft.com/en-us/microsoftteams/platform/task-modules-and-cards/cards/cards-format?source=recommendations&tabs=connector-md%2Cdesktop%2Cconnector-html#format-cards-with-markdown) for details.
          sections: |
            [
              {
                "activityImage": "https://connectorsdemo.azurewebsites.net/images/MSC12_Oscar_002.jpg",
                "activityTitle": "Azure Change Detector",
                "activitySubtitle": "Detected",
                "text": "# Please look at the following\n\n**Something changed** and was detected by a *scheduled workflow*",
                "potentialAction": [
                  {
                    "@type": "OpenUri",
                    "name": "View conversation"
                    "targets": [
                      {
                        "os": "default",
                        "uri": "https://..."
                      }
                    ]
                  }
                ]
              },
              {
                "text": "# Detected unexpected Azure changes",
                "facts": [
                  { "name": "Resource Group", "value": "[My-Custom-RGRP](https://portal.azure.com/#view/HubsExtension/BrowseResourceGroups)"}
                  { "name": "Workflow Run:", "value": "https://github.com/org/my-custom-infrastructure/actions/runs/4737183183" },
              }
            ]
```

See [Legacy actionable message card reference](https://learn.microsoft.com/en-us/outlook/actionable-messages/message-card-reference#section-fields) for the details of what can be placed in section objects.

See [Format cards in Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/platform/task-modules-and-cards/cards/cards-format?source=recommendations&tabs=connector-md%2Cdesktop%2Cconnector-html#format-cards-with-markdown) for information about Markdown usage. **Note** that this action—and the Teams webhook connector—only supports "connector cards for Microsoft 365 Groups" and does not support "Adaptive Cards".

## Contributing

When creating new PRs please ensure:

1. For major or minor changes, at least one of the commit messages contains the appropriate `+semver:` keywords listed under [Incrementing the Version](#incrementing-the-version).
1. The action code does not contain sensitive information.

When a pull request is created and there are changes to code-specific files and folders, the build workflow will run and it will recompile the action and push a commit to the branch if the PR author has not done so. The usage examples in the README.md will also be updated with the next version if they have not been updated manually. The following files and folders contain action code and will trigger the automatic updates:

- action.yml
- package.json
- package-lock.json
- src/\*\*
- dist/\*\*

There may be some instances where the bot does not have permission to push changes back to the branch though so these steps should be done manually for those branches. See [Recompiling Manually](#recompiling-manually) and [Incrementing the Version](#incrementing-the-version) for more details.

### Recompiling Manually

If changes are made to the action's code in this repository, or its dependencies, the action can be re-compiled by running the following command:

```sh
# Installs dependencies and bundles the code
npm run build

# Bundle the code (if dependencies are already installed)
npm run bundle
```

These commands utilize [esbuild](https://esbuild.github.io/getting-started/#bundling-for-node) to bundle the action and
its dependencies into a single file located in the `dist` folder.

### Incrementing the Version

Both the build and PR merge workflows will use the strategies below to determine what the next version will be.  If the build workflow was not able to automatically update the README.md action examples with the next version, the README.md should be updated manually as part of the PR using that calculated version.

This action uses [git-version-lite] to examine commit messages to determine whether to perform a major, minor or patch increment on merge.  The following table provides the fragment that should be included in a commit message to active different increment strategies.

| Increment Type | Commit Message Fragment                     |
| -------------- | ------------------------------------------- |
| major          | +semver:breaking                            |
| major          | +semver:major                               |
| minor          | +semver:feature                             |
| minor          | +semver:minor                               |
| patch          | *default increment type, no comment needed* |

## Code of Conduct

This project has adopted the [im-open's Code of Conduct](https://github.com/im-open/.github/blob/main/CODE_OF_CONDUCT.md).

## License

Copyright &copy; 2023, Extend Health, LLC. Code released under the [MIT license](LICENSE).

[git-version-lite]: https://github.com/im-open/git-version-lite