# Solo Languages

A language-learning web app built from the **English Solo** method by Abdoul Aziz (Fastouby).

- **No login**: the learner picks a nickname. Progress is saved in the browser (localStorage).
- **"I speak"** sets the whole interface language. **"I'm learning"** sets the target language.
- Languages: English, Français, Español, Português, Deutsch, العربية (right-to-left), Türkçe — any pair works.

## What's inside (follows the book)

| Book | App |
| --- | --- |
| Ch. 1 – 20 useful verbs, past/present/future, expressions, questions, negation, modals, mini-dialogues | **Learn** tab: 7 lessons, each with study cards + audio and a quiz (multiple choice and word-order) |
| "Méthode de Fassa": one verb a day, 3 sentences (morning past / noon present / evening future) | Daily card on the **Learn** tab |
| Ch. 2 – morning check-in, listening block, talking mirror, evening journal | **Routine** tab with daily check-offs, quote of the day and journal |
| "Fassa notebook method" | **Notebook** tab: write sentences in your language + the target language, then "Review before sleep" |
| Annex – mini bilingual dictionary | **Words** tab: searchable, with audio and practice quizzes |

Audio uses the device's built-in text-to-speech (no server needed). Streak and XP reward daily practice.

## Run it

It is plain HTML/CSS/JS with no build step:

```bash
cd language-solo
python3 -m http.server 8080   # then open http://localhost:8080
```

Deploy by uploading this folder to any static host (Vercel with "Root Directory" = `language-solo`, Netlify, GitHub Pages…).
After the first visit it also works offline and can be installed on a phone's home screen.

## Editing content

- `content.js` – all phrases. Each row is one phrase in every language, separated by `|`, in the order `en|fr|es|pt|de|ar|tr`.
- `i18n.js` – interface text for each language.
- To add a language: add a column to every row in `content.js`, a block in `i18n.js`, and an entry in `SOLO_LANGS`.
