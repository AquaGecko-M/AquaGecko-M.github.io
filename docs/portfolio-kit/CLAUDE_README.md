# Portfolio hub rebuild kit (Antigravity + Gemini Pro)

## Setup (once)
1. Back up your current site: `git init` (if needed), `git add -A`, `git commit -m "old site"`, `git checkout -b redesign`.
   Check that no passwords or `.env` files get committed.
2. Copy `AGENTS.md`, `BRIEF.md`, `CONTENT.md` and `prompts/` into the project root.
   If you already have an AGENTS.md or GEMINI.md, merge them instead of overwriting.
3. Install the skills from the project root (needs Node). Read them before trusting them, since they are third-party.
   - Design: `npx impeccable install --providers=antigravity --scope=project`
   - Animation: `npx skills add https://github.com/greensock/gsap-skills --agent antigravity`
4. Reload Antigravity and ask: "What skills do you have?"
5. Fill in `BRIEF.md` and `CONTENT.md` yourself. This matters more than any prompt.

## Running the stages
Start a NEW conversation for each stage, pick Gemini Pro, and type:

    Follow @prompts/0-audit.md

Then check the result in your browser (desktop and phone), and commit before the next stage.

| Stage | What you get | Move on when |
|---|---|---|
| 0 Audit | What's wrong with the current site | You agree with the keep/drop list |
| 1 Direction | Three visual directions, you pick one | One feels like *you* |
| 2 Foundation | Design tokens, layout, homepage | The homepage looks right with NO animation |
| 3 Pages | Projects, project detail, CV | All real content is in |
| 4 Motion | Transitions and one signature animation | Smooth on your phone |
| 5 Polish | Accessibility, speed, bug fixes | Checklist passes |
| 6 Deploy | Live on your server | Works from mobile data |

## If the output is bad
- Don't say "make it better". Say what's wrong: "the project list looks like three identical cards".
- Screenshot the page and attach it.
- Use `/impeccable critique`, pick the findings you agree with, then ask for only those.
- If a stage goes sideways, roll back to the last commit and rerun it in a fresh chat.
