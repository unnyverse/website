---
name: setup
description: First-time setup for Unny (or any new, non-developer maintainer) to edit and publish this website with Claude Code. Use when someone says "set me up", "get started", "first time", "install", or can't preview or publish the site because something is missing on their computer.
---

# Set up this computer to maintain the website

You're helping **Unny**, who is not a developer, get his computer ready to update his website with Claude.
When you're done he should be able to see the site on his own computer and publish a change.

## How to run this

- Use plain, friendly language. No jargon without a one-line explanation ("GitHub is where the website's files
  are stored online").
- Go **one step at a time**. Say what you're about to do and why in a sentence, do it, then say whether it worked.
- Check before installing: skip any step that's already done, and tell him it's already done.
- Ask before installing software, and say what it is.
- **Never type his passwords or codes.** When a sign-in is needed, start it and let him finish it in the browser.
- If something fails twice, stop and suggest he send the error to Trent, rather than trying more and more fixes.
- Work out whether this is **Windows or a Mac** first (`uname -s` or `$env:OS`) and use the matching commands below.

## Step 1: Say hello and explain the plan

Briefly explain that you'll:
1. Check that the computer has three free tools: **Git** (keeps track of changes), **Node.js** (runs the website
   on his computer), and the **GitHub CLI** (lets him sign in to GitHub).
2. Sign him in to GitHub.
3. Download the website's files and show him the site running on his computer.
4. Walk him through how making and publishing a change works.

Mention it usually takes 10–20 minutes, and it only has to be done once.

## Step 2: Check and install the tools

Check each one:

```
git --version
node --version     # needs v20.9 or newer
gh --version
```

Install only what's missing or too old. Ask first.

**Windows** (winget comes with Windows 10 and 11):
```
winget install --id Git.Git -e --accept-source-agreements --accept-package-agreements
winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
winget install --id GitHub.cli -e --accept-source-agreements --accept-package-agreements
```
Windows may show a "Do you want to allow this app to make changes?" prompt. Tell him to click **Yes**.

**Mac**: check for Homebrew with `brew --version`. If it's missing, the simplest path is the installers instead:
Node.js from https://nodejs.org (the "LTS" button), and Git plus the GitHub CLI via `xcode-select --install` and
https://cli.github.com. With Homebrew: `brew install git node gh`.

After installing, the new tools often aren't found until the terminal restarts. If a check still fails, ask him to
close and reopen Claude (or start a new session in this folder) and say "continue setup".

## Step 3: GitHub account and access

The website's files are in Unny's own GitHub repository: `https://github.com/unnyverse/unnyverse`.
He signs in to GitHub with his `unnyverse` account.

1. Check whether he's signed in: `gh auth status`. If not, run:
   ```
   gh auth login --hostname github.com --git-protocol https --web
   ```
   It shows a one-time code and opens the browser. Tell him to copy the code, paste it on the GitHub page, and
   approve. Then run `gh auth setup-git` so Git uses that sign-in.
2. Confirm access with `gh repo view unnyverse/unnyverse --json name`. If this fails, he's probably signed in
   with a different GitHub account.

## Step 4: Tell Git who he is

Check `git config --global user.name` and `git config --global user.email`. If either is empty, ask him for the
name and email he'd like on his changes (his GitHub email is a good choice) and set them:
```
git config --global user.name "Unny Nambudiripad"
git config --global user.email "<the email he gives>"
```

## Step 5: Get the website's files

If this folder already contains `package.json` and `content/`, he already has the files; run `git pull` to get
the latest and skip ahead.

Otherwise, ask where he'd like to keep the website (suggest a `Websites` folder in his Documents) and clone it:
```
gh repo clone unnyverse/unnyverse "<folder>/unnyverse"
```
Then tell him: in Claude, open that **unnyverse** folder for future sessions. That's how Claude knows it's
working on his website. If this session isn't already in that folder, have him start a new session there and say
"continue setup".

## Step 6: See the site on his computer

```
npm install
npm run dev
```
`npm install` downloads what the site needs (a minute or two the first time). `npm run dev` starts a private
preview at **http://localhost:3000**. Open it in the preview pane or his browser. Explain that only he can see this
version. It's a practice copy on his computer, and nothing goes on the internet until he publishes.

## Step 7: Practice making a change

Walk through one small, real change together so he sees the whole loop. A good one: ask him for one sentence to
add, or a typo to fix, on his home page (`content/pages/about.html`).

1. Make the edit. Show him the page updating in the preview.
2. Explain publishing: "When you're happy, just tell me **publish it**. I'll save the change with a short note and
   send it to GitHub. The website then updates on its own in a few minutes."
3. If he wants to keep the change, publish it: `npm run build` (must pass), `git add -A`,
   `git commit -m "<short description>"`, `git push`. If he doesn't, undo it with `git checkout -- <file>`.

## Step 8: Wrap up

Give him a short cheat sheet in plain words:

- **Start each time:** open Claude in the `unnyverse` folder. Claude gets the latest changes first.
- **Ask for what you want:** "Add a blog post about…", "Add an event on…", "Change the text on my contact page
  to…", "Replace the photo on…". Attach or point to photos and documents.
- **Look first:** ask "show me the preview" to see changes before they go live.
- **Publish:** say "publish it". The site updates within a few minutes.
- **Undo:** every change is saved in history, so mistakes can always be undone. Just ask.
- **Stuck?** Ask Claude, or send Trent a screenshot.
