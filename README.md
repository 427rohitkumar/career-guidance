# Career Result Portal — README

## Project overview

A small Next.js app to display career-guidance results for students (no database).
Data is stored locally in a JSON file and rendered client-side. The landing page shows a searchable table of students; clicking a row opens a detailed result page for that student.

## Key features

* Landing page with top search bar (search by **Name** or **Roll No**).
* Dynamic table that shows all students by default and filters to matching rows on search.
* Clickable table rows navigate to a per-student detail page (`/student/[roll]`).
* Data stored in a static JSON file (`app/data/students.json`) — no DB required.
* Responsive UI (Tailwind CSS recommended).
* Simple, static, easy-to-deploy (Vercel or any static host).

## Tech stack

* Next.js (App Router)
* React (client components)
* Tailwind CSS (recommended)
* Local JSON for data (`app/data/students.json`)

## Getting started

### Prerequisites

* Node.js v16.8+ (v18 recommended)
* npm

### Create the app (if not already created)

```bash
npx create-next-app@latest career-result-app --use-npm --app
cd career-result-app
```

### Install Tailwind CSS (recommended)

Follow Tailwind docs, quick summary:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Add to `tailwind.config.js`:

```js
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

Add Tailwind directives to `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Run dev server

```bash
npm run dev
# open http://localhost:3000
```

## Project structure (recommended)

```
career-result-app/
├─ app/
│  ├─ page.jsx                # Landing page (table + search)
│  ├─ student/
│  │  └─ [roll]/page.jsx      # Student detail page
│  ├─ data/
│  │  └─ students.json        # Local data file (array of students)
│  └─ globals.css
├─ components/
│  ├─ SearchBar.jsx
│  ├─ StudentTable.jsx
│  └─ TableRow.jsx
├─ public/
│  └─ logo.png
├─ package.json
└─ tailwind.config.js
```

## Data format (`app/data/students.json`)

Store student objects in an array. Example entry:

```json
[
  {
    "name": "Priya Sharma",
    "roll": "101",
    "interest": "Logical / Analytical",
    "career": "Engineering, Data Science",
    "aptitude": "High (13/15)",
    "morality": "High",
    "examType": "1 Month Before",
    "description": "Strong logical reasoning and consistency. Recommended for engineering or research."
  },
  {
    "name": "Rohit Kumar",
    "roll": "102",
    "interest": "Creative / Artistic",
    "career": "Design, Architecture, Animation",
    "aptitude": "Moderate (9/15)",
    "morality": "Mixed",
    "examType": "1 Week Before",
    "description": "Shows imagination and visual strength. Should explore creative industries."
  }
]
```

* `roll` should be unique (used for routing).
* Keep fields consistent to simplify UI rendering.

## Components and responsibilities

* **SearchBar.jsx** — input box, triggers client-side search (case-insensitive).
* **StudentTable.jsx** — renders table of students (Name, Roll, Interest, Description). Filters data based on search query.
* **TableRow.jsx** — single table row component; clickable to navigate to detail route.
* **app/page.jsx** — imports JSON, stores state (query), passes filtered list to `StudentTable`.
* **app/student/[roll]/page.jsx** — reads `params.roll`, loads JSON, finds student by roll, renders full result card.

## Routing

* `/` — landing page with search and full table.
* `/student/[roll]` — detail page for the selected student. Use `useRouter` or Next Link for navigation.

## Client-side search behavior

* Case-insensitive match on `name` or exact/partial match on `roll`.
* When query is empty → show all students.
* When query matches one or multiple students → show only those rows.
* Clicking a row navigates to the corresponding detail page.

## UI/UX recommendations

* Use table with sticky header for better readability.
* Add hover and focus effects for rows.
* Keep `Description` column short (1 line) on table; show full on detail page.
* Add a small “Back to list” button on detail page.
* Make search responsive and show “no results” message when no match.

## Deployment

* Static and simple — deploy on Vercel directly.
* Build command:

```bash
npm run build
npm run start
```

Or push repo to GitHub and import on Vercel.

## Next steps / optional improvements

* Add CSV / Excel export of student list.
* Add simple file-based admin UI to edit `students.json` (no DB).
* Add pagination for large lists.
* Add client-side sorting by column.
* Add small animations (Framer Motion) for transitions.

## Notes & constraints

* This approach is intended for small datasets (30–200 records). For larger or frequently updated datasets use a real backend or a lightweight database.
* `students.json` will be bundled into the build; to update data after deployment, replace the JSON file and redeploy.

---

Use this README as the reference while I provide the step-by-step code when you say **Start coding**.
