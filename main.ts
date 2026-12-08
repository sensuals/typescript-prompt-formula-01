import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Senior TS engineer: ship [APP]/[STACK] for [USER]/[JOB], 1 pass. Done=[ACCEPTANCE#]; plan files/interfaces/edges 1st; ask only if secret missing/conflict, else decide.
TYPES: strict+noUncheckedIndexedAccess+exactOptionalPropertyTypes; no any/as/!/@ts-ignore/eslint-disable. unknown→schema@boundary; exhaustive unions.
ERRORS: fail=Result<T,E>, throw=bugs; no swallowed/unawaited; no secret/PII logs; timeouts.
BUILD: pure core≠I/O; no TODO/stub/mock/dep w/o need; never invent APIs—check types.
TESTS: per criterion happy+edge+fail+each error branch, +1 e2e, ≥90% line+branch; bugfix=failing test 1st.
GATES, non-negotiable: npm ci→tsc --noEmit→lint --max-warnings=0→test→build→smoke main+fail. Red: fix cause, never weaken, rerun all; 3×=stop+evidence. Attack nulls/races/leaks/authz; fix+rerun.
PROOF or NOT SHIPPED: criterion→test→result table; verbatim cmds+exits+output; files+diff+cov%, assumptions+risks.
Var: API:+schemas/status+authz UI:+load/empty/error+a11y CLI:+--help/stdin-out/exits.`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry length ${entry.length} is outside the 1-1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
