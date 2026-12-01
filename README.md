<<<<<<< HEAD
# Vikas Pandey — Portfolio

Responsive personal portfolio built with Next.js App Router, TypeScript and custom CSS. The design uses a light warm-neutral canvas with red/orange accents and an optional dark theme.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Personalize before publishing

1. Update employment dates and refine role descriptions in `src/data/portfolio.ts`.
2. Add a professional portrait at `public/profile.jpg`.
3. In `src/app/page.tsx`, replace the `.profile-placeholder` block with:

```tsx
<img className="profile-photo" src="./profile.jpg" alt="Vikas Pandey" />
```

4. Add the following CSS to `src/app/globals.css`:

```css
.profile-photo {
  width: 265px;
  height: 335px;
  object-fit: cover;
  border-radius: 48% 48% 8px 8px;
  box-shadow: var(--shadow);
}
```

5. Replace project summaries with approved public case-study details and add links/screenshots only where you have permission to share them.

## Deploy to GitHub Pages

1. Create a GitHub repository, preferably `vikas-pandey-portfolio`.
2. Push this project to the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Set **Build and deployment → Source** to **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` builds the static export and deploys it.
6. For a project repository, the site URL is `https://YOUR_GITHUB_USERNAME.github.io/REPOSITORY_NAME/`. For a user-site repository named `YOUR_GITHUB_USERNAME.github.io`, it is `https://YOUR_GITHUB_USERNAME.github.io/`.

The Next config automatically applies a repository base path in GitHub Actions for project pages. If you choose a different repository name, no source change is required.

## Notes

- The contact email and GitHub, LinkedIn and Behance links are configured in `src/data/portfolio.ts`.
- Theme selection is saved in local browser storage.
- The profile image is intentionally a placeholder until you add your own portrait.
- No employment dates or unverified performance metrics have been invented.
=======
# vikaspandey-portfolio
I specialize in building scalable, high-performance web applications using  React, TypeScript, Next.js, JavaScript, HTML5, CSS3, Tailwind CSS, Redux Toolkit, Jotai, REST APIs, GraphQL and Micro Frontend architecture.  I have hands-on experience with performance optimization, responsive design.
>>>>>>> 187a138ab82f66efc474684256d19d45b5be9e9a
