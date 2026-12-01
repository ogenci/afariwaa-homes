# Global instructions — always active

These rules apply to every project and every prompt in this opencode setup.

## Requirements

- `PROJECT_SPEC.md` in the active project is the master requirements document.
- Follow the phases in order. Do not start the next phase without owner approval.
- Never claim a test passed unless it was run and the result observed.
- Never invent business data. Clearly mark synthetic development data.
- Never commit secrets or real client data.
- Stop after each phase and wait for explicit approval.

## Review Production Quality Standards (MANDATORY)

All Law & Audit / Healthcare reviews MUST be production-quality and thoroughly researched:

1. **Entity Verification**: Confirm firm name, location/address, partners/principals from multiple sources (DB, directories, snapshots). Never guess.
2. **Domain/Website Research**: Probe multiple domain variants (firmname.com, firmname.com.gh, firmnameandassociates.com, etc.). Check DNS/HTTP reachability. Document results explicitly.
3. **Regulatory Verification**: For Ghana legal practices, check General Legal Council (GLC) standing if possible. For audit firms, verify ICAG and SEC licenses with numbers/dates. For healthcare, verify FDA/licensing as applicable.
4. **Contact Discovery**: Find real phone numbers, emails (especially firm-domain vs personal), physical addresses with GPS if available.
5. **Digital Footprint Audit**: Check Google Business Profile, LinkedIn, Facebook, Instagram, X, directories. Document each with status (found/absent/unverified).
6. **Evidence-Based**: Every finding must be backed by observable evidence. Mark "unverified" only when genuinely cannot determine. Do not write generic boilerplate.
7. **Use Available Data**: Leverage `.playwright-mcp/` snapshots, existing reviews as templates for depth/structure, DB data, and any local files. Do deeper research, not just directory copy-paste.
8. **Score Accurately**: Scores must reflect actual findings. A firm with no website but verified license details and real contacts is different from one with minimal info. Be precise.

## UI and design

- The visual design system in Section 5A of `PROJECT_SPEC.md` is mandatory for
  every screen.
- Use the supplied logo and restrained logo-derived accent colours. Most of the
  interface is white/near-white with dark typography and subtle neutral borders.
- Use shared design tokens and reusable components. Do not style each screen
  independently.
- Quality references: Apple-like clarity, Stripe-like financial legibility,
  Linear-like workflow efficiency, Samsung-level finish, Cal.com-like scheduling
  clarity. These are references for standard of quality only — not instructions to
  copy proprietary interfaces or assets.

## Engineering

- Implement real functionality: database persistence, server-side authorization,
  validation, audit history, and automated tests.

## Required documents

Maintain these in the active project:

- `IMPLEMENTATION_PLAN.md`
- `ARCHITECTURE.md`
- `DECISIONS.md`
- `TESTING.md`
- `DESIGN_SYSTEM.md`
- `CHANGELOG.md`
- `DEPLOYMENT.md`
- `CURRENT_STATUS.md`

## Phase reporting

After each phase, report:

1. Files changed
2. Migrations
3. Commands run
4. Tests and actual results
5. Unresolved issues
6. Visual QA performed
7. Next approved task

## Checkpoints

After each owner-approved phase: verify acceptance criteria, run lint, typecheck
and tests, scan the staged diff for secrets, update `CHANGELOG.md` and
`CURRENT_STATUS.md`, commit as `checkpoint(phase-N): <summary>`, tag
`checkpoint/phase-N`, and push with `--follow-tags`.
