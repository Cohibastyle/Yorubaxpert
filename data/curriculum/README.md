# Curriculum Data Contract

This folder is the source of truth for language content.

## Goals
- Keep words and phrases human-editable.
- Make every change auditable in Git.
- Support deterministic imports into app storage.

## Structure
- `index.yaml`: master manifest for all levels.
- `levels/level-XX.yaml`: level metadata and lesson plan.
- `words/level-XX.words.csv`: words list for a level.
- `phrases/level-XX.phrases.csv`: phrase list for a level.
- `changelog/YYYY-MM.md`: narrative record of curriculum edits.

## CSV Rules
- Keep headers in the exact order used by existing files.
- `id` must stay stable forever once published.
- `frequencyRank` must be numeric and unique within each file.
- `lastReviewed` uses `YYYY-MM-DD`.
- For `status: published` levels, quotas are strict:
  - 50 words
  - 20 phrases

## Authoring Flow
1. Edit the relevant CSV and level YAML.
2. Add a short note to monthly changelog.
3. Run `npm run curriculum:validate`.
4. Run `npm run curriculum:import`.
5. Commit both content and generated import snapshot.
