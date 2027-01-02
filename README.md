# Prepare it

**A free platform for interview preparation and practice.**

Prepare it helps candidates prepare for technical interviews through searchable coding problems and insights into interview experiences across companies and roles.

**Live website:** https://prepare-it.prept.workers.dev

## Features

### Practice
- Search interview problems by keyword, topic, question type, domain and difficulty.
- Filter, sort, group and explore problems with typo suggestions.
- Discover a random practice problem.
- Switch between list, table and card layouts.
- Access detailed problem pages with solutions, code highlighting, SQL examples, diffs and mathematical notation.
- Navigate between problems using keyboard shortcuts (`j` / `k`).
- Save bookmarks locally without creating an account.

### Explore
- Browse dedicated pages for companies, roles, domains, topics, tags and question types.
- Explore publicly reported interview experiences.
- View company-specific interview stages, role information and charts.
- Find practice problems matched to particular companies and roles.

### Personalisation and Accessibility
- Light, dark and system appearance modes.
- Customisable accent colours.
- Keyboard-friendly navigation.
- Responsive layouts for different screen sizes.
- Reduced-motion support.
- Contrast-checked theme configurations.

## Technology

| Area | Technology |
|---|---|
| Frontend | React 19 |
| Build Tool | Vite 8 |
| Routing | React Router 7 |
| State Management | Zustand |
| Content Rendering | Marked, KaTeX, Shiki, sql.js |
| Charts | Chart.js |
| Typography | Fraunces, Instrument Sans, JetBrains Mono |
| Hosting | Cloudflare Workers |

## Getting Started

### Requirements

- Node.js 22.13 or newer
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd <project-directory>
npm ci
```

### Development

Start the local development server:

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and deploy using Wrangler |

## Deployment

The website is hosted on Cloudflare Workers.

GitHub pushes are configured to trigger automatic deployments.

## Content and Accuracy

Practice problems are AI-generated and include information about how their answers were checked. They are not copied from, or represented as actual questions asked by, any specific company.

Interview experience information is presented as publicly reported candidate experiences and should be treated as informational rather than guaranteed interview patterns.

## Feedback

Found an issue, spotted an error or have a suggestion?

Visit the [Contact Page](https://prepare-it.prept.workers.dev/contact).

## Author

**[Satvik Hemant Gupta](https://github.com/SatvikHGupta)**