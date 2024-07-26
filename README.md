# UI Components Library

This project aims to develop a comprehensive React components library for building web elements and widgets. 

The library will start with implementing rudimentary web elements such as buttons, text fields, dropdown menus, checkboxes, radio buttons, sliders, toggles, tooltips, icon buttons, password fields, accordions, cards, and lists. 

From these foundational elements, more complex components and widgets will be built to cover a wide range of UI/UX needs.

## Getting Started

To get started with contributing to this project, follow these steps:

### Prerequisites

Make sure you have Node.js and npm (or yarn) installed on your development machine.

### Installation

Clone the repository from GitHub:

```bash
git clone https://github.com/Botlhale-AI/UI-components.git
cd UI-components
```

Create React app:

```bash
npx create-react-app app
```

Go into app directory:

```bash
cd app
```
Installing dependencies:

```bash
yarn install <dependency-name>
```
For now, we won't be using `package.json` for managing dependencies. Dependencies can be found inside `requirements.txt`

### Development

During development, you can run the project in development mode:

```bash
yarn start
```
## Roadmap

The development roadmap for this project includes: 

- [ ] Basic Web Elements: Implementing buttons, text fields, dropdown menus, checkboxes, radio buttons, sliders, toggles, tooltips, icon buttons, password fields, accordions, cards, lists, file upload, and media elements (image, audio, video).

- [ ] Intermediate Components: Building upon the basic elements to create more complex user interface elements such as navigation bars (topbar and sidebar), headers, footers, layouts (columns and rows), and media components (video player, audio player, image gallery, carousel).

- [ ] Advanced Components: Authentication and user management components (login form, registration form, user profile), data visualisation elements (charts, graphs, tables, timelines), calendar, progress indicators, and interactive map.

- [ ] Celebrate completion of all tasks 🎉

## Contribution

To ensure smooth collaboration and maintain code quality, please follow these guidelines:

We'll be using the `UI components` project for creating, assigning and tracking tasks. 
Each task is associated with a kanban item found on the project `backlog`.

#### Task assignment

To self-assign a task, follow these steps:

- Convert the task into an issue.
- Assign yourself to the task.
- Link the task to a new or existing branch, depending on the task.

#### Branching and Workflow

- **Branch Creation**: Within a self-assigned task, create a new branch using the following convention: `feature-<author>/<task-name>` (all lower cased).

- **Commit Styles**: When commiting, use clear and descriptive commit messages that follow these styles:
   - **Feature**: For adding a new component.
     - Example: `git commit -m "Add Button component"`
   - **Bug Fix**: For fixing a bug.
     - Example: `git commit -m "Fix styling issue in DropdownMenu"`
   - **Refactor**: For refactoring existing code without changing functionality.
     - Example: `git commit -m "Refactor Text component for improved performance"`
       
#### Steps Upon Finishing a Component

- **Completion Checklist**:
   - **Code Implementation**: Ensure your code adheres to our coding standards.
   - **Pull Request**: Submit a pull request (PR) from your branch to `main`.
     - Provide a brief description of your changes, mentioning any relevant details or considerations.
   - **Review Process**: Expect feedback during the review process. Participate in discussions and address any comments or questions promptly.
   - **Merge**: After your PR is approved and any necessary changes are made, it will be merged into `main`.

#### Additional Guidelines

- **Coding Standards**: Adhere to our established coding conventions and patterns. You can find these on C
- **Collaboration**: Communicate openly and respectfully with other contributors. Seek guidance or clarification as needed.


Thank you for contributing to the UI components library! Your efforts are valued in enhancing our internal tools and systems. If you have any questions or need assistance, don't hesitate to reach out to the team lead overseeing the project <sange@botlhale.ai>.

* Copyright © Botlhale AI Pty Ltd 2024 - All Rights Reserved
* Unauthorised copying of this file, via any medium is strictly prohibited
* Proprietary and confidential
* Written by Sange <sange@botlhale.ai>, June 2024
