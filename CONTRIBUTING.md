# Contributing to Techipedia

We welcome researched definitions, corrections, examples, code samples, translations and documentation.

## Branch workflow

- `main` is the production branch and should receive reviewed, tested changes only.
- `contributions` is the shared community integration branch.
- Open community pull requests against `contributions`, not directly against `main`.
- Maintainers review and test changes on `contributions` before promoting them to `main`.

## Before submitting
1. Search for an existing entry and its synonyms.
2. Read [Editorial Standards](docs/EDITORIAL_STANDARDS.md).
3. Write in your own words; never copy proprietary dictionary text.
4. Add reliable references for claims that need verification.
5. Test code samples where practical and state the language/runtime version.
6. Confirm you have the rights to license everything you submit.

## Entry quality
A substantial entry should contain a concise definition, detailed explanation, category, difficulty level, practical example or use case, related terms and references. Add code, diagrams, equations, case studies, limitations and security notes where they genuinely help. Label hypothetical scenarios as illustrative. Do not invent references, results or quotations, and do not pad entries to inflate word counts.

## Submission
Submit JSON conforming to schema/entry.schema.json. Use a descriptive pull request title such as "content: add DNS and recursive resolver entries". Explain the change and identify sources and tests. Drafts require technical and editorial review before publication. Passing schema validation alone is not approval.

By submitting, you confirm that you have the necessary rights and agree to license your original contribution under CC BY-SA 4.0. See CODE_OF_CONDUCT.md.

## Security
Never commit API keys, passwords, private tokens, payment credentials, or personal data. Do not alter payment destinations, authentication, deployment configuration, or security-sensitive code without explaining the reason in the pull request. Report suspected vulnerabilities privately to the repository maintainer rather than publishing exploit details in an issue.
