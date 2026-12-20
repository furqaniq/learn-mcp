# Step 00 notes: Are You Ready? Readiness Check

Route: FDE Hackathon
Hours: in class 0 · at home 15 min · total 15 min

## Tool versions

- `node --version`: `v24.24.0`
- `npm --version`: `11.21.3`
- `git --version`: `2.53.0`
- `npx cf --version` (project-pinned in `step-01-hello-world/`): `1.2.0`

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Yes | Nothing extra — read diffs and commit/push changes; I will use GitHub Desktop for tags |
| 2. The terminal | Yes | Nothing extra — ran node/npm/git version checks and tested an environment variable |
| 3. Reading TypeScript | Yes | Nothing extra — read the `checkStock` example and its Zod schema, `await` and error handling |
| 4. HTTP, JSON and APIs | Yes | Nothing extra — checked the GitHub API status code, `content-type`, JSON body and 404 case |
| 5. SQL basics | Yes | Nothing extra — predicted the `JOIN`/`GROUP BY` result (Karachi Foods, 500) |
| 6. Keeping secrets safe | Yes | Nothing extra — `.dev.vars` locally, `cf workers secrets update` in production, rotate a leaked key first |
| 7. Working with Claude in a Claude project | Yes | Nothing extra — local folder and fork added, instructions say never commit or push, permissions checked |

## Reflection

- What I learned: I checked my setup against the seven skills the bootcamp depends on and upgraded Node.js so my local tools can run the current CLI and MCP Inspector.
- What was hard, and how I got past it: My Node.js version was older than 24.22.1, so I installed the current Node 24 LTS with nvm and switched to it.
- What I will learn next on my own: I will practise reading TypeScript and SQL more fluently so I can review generated code with confidence.
