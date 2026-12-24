# Techipedia

**The open technology dictionary.** Techipedia explains the language, concepts, systems, tools and practices behind computing and modern technology.

Our aim is to build a dependable, searchable reference for learners, educators, developers, researchers and technology professionals. Entries should be understandable to beginners while retaining the technical depth needed by experienced readers.

> **Content status:** This repository is the foundation of a growing knowledge corpus. The long-term target is **100,000+ words of original, reviewed explanatory content** across the technology domains listed below. This is a target, not a claim about the current dataset. Progress must be measured from the actual published content.

## What an entry should contain

Where relevant, every substantial entry should include:

- A concise definition and a detailed explanation.
- Pronunciation, acronym expansion and alternative names.
- Category, subcategory and difficulty level.
- How the concept works, including mechanisms or key components.
- Practical examples and real-world use cases.
- Code examples where the term is programmable or code-related.
- Advantages, limitations, risks and common misconceptions.
- Related terms and cross-references.
- Reliable references for verification and further reading.

Not every field applies to every term. For example, a hardware component may need specifications and an application example rather than a code sample.

## Coverage

Techipedia is intended to cover, among other areas:

1. Computer fundamentals and digital literacy
2. Computer architecture and hardware
3. Operating systems and systems programming
4. Programming languages and software development
5. Algorithms, data structures and complexity
6. Web development and internet technologies
7. Mobile and desktop application development
8. Databases, data engineering and information systems
9. Computer networks and telecommunications
10. Cybersecurity, privacy and digital forensics
11. Artificial intelligence and machine learning
12. Cloud computing, DevOps and distributed systems
13. Data science, analytics and visualisation
14. Electronics, embedded systems and IoT
15. Robotics, automation and control systems
16. Graphics, multimedia, game development and XR
17. Blockchain and distributed ledgers
18. Human-computer interaction and accessibility
19. IT service management, governance and standards
20. Emerging and interdisciplinary technologies

## Repository structure

- `data/`: dictionary entries in portable JSON.
- `schema/`: machine-readable entry validation schema.
- `docs/`: editorial, taxonomy and corpus-building standards.
- `scripts/`: validation and word-count utilities.
- `app/`: future offline-first HTML, CSS and JavaScript application.

The dictionary currently contains **600 technology terms**, including 200 new entries added in the latest update. The new entries are marked as drafts for editorial review. Both `app/data/words.json` and `app/web/data/words.json` contain the same 600-entry dataset. The web application reads the `app/web/data/words.json` copy; Capacitor packages the `app/web/` directory when Android assets are synchronised.

## Entry status

Draft entries are not automatically trusted. The intended lifecycle is:

`draft → review → approved → published`

Only approved entries should be included in a production release. References must be checked, code must be tested where practical, and copied definitions are not accepted.

## Run locally

The data repository can be inspected without a build system. For the future web app, serve the project through a local HTTP server so service workers and module loading work correctly. Opening `index.html` directly with a `file://` URL is not a reliable offline-app test.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md), the [editorial standards](docs/EDITORIAL_STANDARDS.md), and the [content licensing policy](docs/CONTENT_LICENSING.md) before submitting entries.

## Licensing

- Application and tooling code: MIT License (see [LICENSE](LICENSE)).
- Original dictionary content: Creative Commons Attribution-ShareAlike 4.0 International (see [CONTENT-LICENSE](CONTENT-LICENSE)).

Only submit material you wrote or have permission to license. Third-party quotations, diagrams, code and datasets may have separate licences; cite and comply with them.

## Project principles

Accuracy over volume. Clear explanations over jargon. Practical examples over empty definitions. Transparent sources over unsupported claims. Accessibility and offline usability by design.


## Application

The first offline-first HTML/CSS/JavaScript application is in [`app/`](app/). It includes local dictionary search, category browsing, word details, IndexedDB bookmarks, a daily word, a monochrome interface and service-worker caching. See [`app/README.md`](app/README.md) for local and Android packaging instructions. The current dataset contains 300 entries; the 100,000+ word target remains a long-term editorial goal, not a current count.
