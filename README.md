YorubaXpert is a web-based Yoruba learning app focused on survival and basic conversational language.

This repository now uses auditable curriculum files for words and phrases, with validation/import scripts.

## Getting Started

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Curriculum Commands

Validate curriculum contract and quotas:

```bash
npm run curriculum:validate
```

Generate import snapshot from source files:

```bash
npm run curriculum:import
```

## Curriculum Source Of Truth

- `data/curriculum/index.yaml`: level manifest.
- `data/curriculum/levels/`: metadata per level.
- `data/curriculum/words/`: per-level word CSV files.
- `data/curriculum/phrases/`: per-level phrase CSV files.
- `data/curriculum/changelog/`: monthly audit notes.
- `data/curriculum/.generated/curriculum.snapshot.json`: generated import artifact.

For `published` levels, validation enforces exactly 50 words and 20 phrases.

## Next Step

The next implementation step is wiring authenticated user progress (XP, streaks, hearts, badges) to this curriculum layer.
