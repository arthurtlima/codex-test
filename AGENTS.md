# Project Instructions

## UI Verification

After any UI change, verify the result in a browser before final response whenever a local server can run.

Preferred flow:

1. Run `npm run lint`.
2. Run `npm run build`.
3. Start local app with `npm run dev -- --hostname 127.0.0.1 --port 3000`.
4. Open `http://127.0.0.1:3000` using the available browser MCP/browser tool.
   - When the user wants to observe the verification, make the browser visible before navigating.
5. Check desktop and mobile viewport for:
   - content visible above the fold;
   - no text overflow;
   - no incoherent overlap;
   - primary CTA visible;
   - images loaded;
   - layout matches requested change.

If browser/server permissions block verification, report that clearly and include the command that failed.

For an auditable Playwright run that opens a visible Brave window, use:

```bash
npm run test:ui:brave:headed
```
