# Backend and Frontend Template

Latest version: https://git.chalmers.se/courses/dit342/2025/group-03-web

## Project Structure

| File        | Purpose           | What you do?  |
| ------------- | ------------- | ----- |
| `server/` | Backend server code | All your server code |
| [server/README.md](server/README.md) | Everything about the server | **READ ME** carefully! |
| `client/` | Frontend client code | All your client code |
| [client/README.md](client/README.md) | Everything about the client | **READ ME** carefully! |
| [docs/LOCAL_DEPLOYMENT.md](docs/LOCAL_DEPLOYMENT.md) | Local production deployment | Deploy your app local in production mode |

## Requirements

The version numbers in brackets indicate the tested versions but feel free to use more recent versions.
You can also use alternative tools if you know how to configure them (e.g., Firefox instead of Chrome).

* [Git](https://git-scm.com/) (v2) => [installation instructions](https://www.atlassian.com/git/tutorials/install-git)
  * [Add your Git username and set your email](https://docs.github.com/en/get-started/git-basics/setting-your-username-in-git)
    * `git config --global user.name "YOUR_USERNAME"` => check `git config --global user.name`
    * `git config --global user.email "email@example.com"` => check `git config --global user.email`
  * > **Windows users**: We recommend to use the [Git Bash](https://www.atlassian.com/git/tutorials/git-bash) shell from your Git installation or the Bash shell from the [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install-win10) to run all shell commands for this project.
* [Chalmers GitLab](https://git.chalmers.se/) => Login with your **Chalmers CID** choosing "Sign in with" **Chalmers Login**. (contact [support@chalmers.se](mailto:support@chalmers.se) if you don't have one)
  * DIT342 course group: https://git.chalmers.se/courses/dit342
  * [Setup SSH key with Gitlab](https://docs.gitlab.com/user/ssh/#generate-an-ssh-key-pair)
    * Create an SSH key pair `ssh-keygen -t ed25519 -C "email@example.com"` (skip if you already have one)
    * Add your public SSH key to your Gitlab profile under https://git.chalmers.se/-/user_settings/ssh_keys
    * Make sure the email you use to commit is registered under https://git.chalmers.se/-/profile/emails
  * Checkout the [Backend-Frontend](https://git.chalmers.se/courses/dit342/group-00-web) template `git clone git@git.chalmers.se:courses/dit342/group-00-web.git`
* [Server Requirements](./server/README.md#Requirements)
* [Client Requirements](./client/README.md#Requirements)

## Getting started

```bash
# Clone repository
git clone git@git.chalmers.se:courses/dit342/group-00-web.git

# Change into the directory
cd group-00-web

# Setup backend
cd server && npm install
npm run dev

# Setup frontend
cd client && npm install
npm run serve
```

> Check out the detailed instructions for [backend](./server/README.md) and [frontend](./client/README.md).

## Visual Studio Code (VSCode)

Open the `server` and `client` in separate VSCode workspaces or open the combined [backend-frontend.code-workspace](./backend-frontend.code-workspace). Otherwise, workspace-specific settings don't work properly.

## System Definition (MS0)

### Purpose

Our goal is to develop a web application about a recipe and text searching website. Recipes will be categorized by flavor and texture, rather than by ingredients. Additionally, the website includes a section that recommends books, short stories, or anecdotes for users to read while cooking or dining. Reading materials are also categorized by flavor/texture (e.g., a sweet and smooth story). Users can search for specific text/recipes or enter their desired flavor/texture to receive meal and reading recommendations that match their inputs.

### Pages

* Home: The starting page displays a short description about the web application and offers quick search options for common flavors and textures.
* Search: On this page, the user can search specific recipes or texts or any desired flavor/texture. The page then displays the search results that match the request. Additionally, the page offers filters to narrow down the search results.
* Content: After selecting a search result, this page displays the selected content. In addition to it, a matching content based on the shared flavor and texture combination is recommended.
* Profile: The user can add/update/adjust their profile on this page. Here the user can control their credentials, and add their flavor and texture preferences. Additionally, users can create a new account. Logged-in users are allowed to upload their own recipe or text.

### Entity-Relationship (ER) Diagram

![ER Diagram](./images/er_diagram.png)

### Advanced feature

A voting system on the tags for flavor/texture on a specific text or recipe.

##### Scenario

A user would click into a text/recipe; the voting window will be displayed below the content. The voting window contains a question such as “What flavor fits this text best?” or “What texture fits this recipe best?”, and the answer options below will be a list of either flavors or textures that users can choose only one from each.
Gathered from all the votes, the top three flavor/texture tags and their percentage will be displayed alongside the author’s originally assigned tags.

The voting results will be consistently updating in real time for all clients. When a new vote gets added, the vote is stored in the backend and the new calculated percentage shows up immediately on the frontend for all users without the need to refresh the page.
We plan to ensure real time updates by implementing a Node.js native WebSocket module that can send information between frontend and backend.

_Backend:_
- Extend the schema for recipes and texts with a key-value dictionary (key: flavor or texture; value: number of votes for that tag)
- Authors must add at least one initial flavor and texture tag to post their new content. They are able to update their tags, however, it does not affect the user voting and its results.
- Automatically updates the tags of a content when a new vote comes in.

_Frontend:_
- A voting window that prompts the user to vote for one flavor and one texture tag
- Use the GET endpoints from flavors/textures to get the current list of available flavors/textures
- Calculates the voting results in percentage
- The original assigned tags from the author will still be displayed, the voting results (i.e. the top three flavor and texture tags of that content) will be displayed alongside with the author’s tags.

## Teaser (MS3)

![Teaser](./images/teaser.png)
