# Mayank Dwivedi — Next.js Portfolio

A responsive, dark-themed portfolio built with Next.js, React and TypeScript. It includes an interactive CI/CD walkthrough explaining how a GitHub change reaches production on Vercel.

## Run locally

Requirements: Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Create and verify a production build:

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Create a GitHub repository and push this project to the `main` branch.
2. Sign in at https://vercel.com/ and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected framework as **Next.js**. The default build command is `next build`.
5. Select **Deploy**. Vercel builds the app and provides a deployment URL.
6. Subsequent pushes and pull requests trigger deployments automatically: branch/PR changes receive preview deployments; pushes to the configured production branch (normally `main`) update production.

No separate GitHub Actions deploy workflow is required for this standard Vercel Git integration. Vercel handles the build and deployment pipeline. You can add GitHub Actions later for independent linting, tests or security checks.

## Update your details before publishing

Search in `app/page.tsx` and replace:
- `YOUR_EMAIL@example.com`
- `YOUR-LINKEDIN`
- `YOUR-GITHUB`

The profile image is intentionally a placeholder (MD initials). Add a professional photo later if you want. Verify experience dates and wording before publishing. The project descriptions are high-level and intentionally omit confidential client data, internal architecture and proprietary code.

## Pipeline section

The interactive section on the page explains these stages:
1. Plan and create a feature branch.
2. Push to GitHub and open a pull request.
3. Vercel builds a preview deployment.
4. Merge to the production branch and deploy.
5. Verify and monitor the live deployment.

This is a conceptual walkthrough of the GitHub + Vercel flow, not a claim that this repository already has a custom GitHub Actions workflow configured.
