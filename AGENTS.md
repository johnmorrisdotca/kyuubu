# Agents: kyuubu

- **Ports.** Only 8750 to 8774 (this repo's block): 8750 demo and dev server, 8751 browser tests, 8752 pictures, 8753 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
