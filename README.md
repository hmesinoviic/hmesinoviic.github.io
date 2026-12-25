# Hasan Mesinovic — Developer Portfolio

A responsive, animated personal portfolio built with Next.js, TypeScript, Motion and custom CSS. The design uses locally hosted variable fonts and real JobTrack screenshots rather than stock project imagery.

![Desktop portfolio preview](screenshots/hero.png)

## Run locally

Requires Node.js 22 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

If Windows PowerShell blocks npm scripts, use `npm.cmd ci` and `npm.cmd run dev`, or run the commands in Command Prompt.

## Customize

Edit `components/profile.ts` to manage contact details, education, skills, work experience and projects.

- Review the public email address and profile links before publishing.
- After deploying JobTrack, add its exact Vercel URL to its `liveUrl` field. The Live Demo button only appears when a URL is provided.
- Add new finished projects to the `projects` array and put screenshots in `public/projects/`.
- The résumé at `/resume` uses the same profile information. Use its **Print / save as PDF** button to export it. It intentionally omits the phone number and private street address.
- The contact section uses a mailto link and a copy-email button. No form backend or API keys are needed.

## Publish on GitHub & Vercel

1. Create an empty public repository (for example, `portfolio`) at https://github.com/new.
2. Open this extracted folder in VS Code. Run each line individually.

   ```bash
   git init
   git add .
   git commit -m "Build animated developer portfolio"
   git branch -M main
   git remote add origin https://github.com/hmesinoviic/portfolio.git
   git push -u origin main
   ```

   Adjust the remote URL if your repository has a different name. If Git asks for identity, configure it with your name and GitHub-linked or noreply email before the commit.
3. Import the new repository at https://vercel.com/new, keep the Next.js defaults, and deploy.
4. Add your public deployment URL to your GitHub profile, CV and LinkedIn.

No server-side secrets, database setup or paid AI API is required.

## Validate

```bash
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

The portfolio includes keyboard navigation, a native accessible screenshot dialog, responsive layouts and reduced-motion support. Core links and gallery interactions are covered in Playwright tests.

## Validation

The production build, TypeScript check, and both Playwright flows passed. Desktop and mobile layouts were inspected, including the project image gallery and résumé page. The mobile browser test verifies no document-level horizontal overflow at 390px. External profile links and the JobTrack deployment are not independently verified.
