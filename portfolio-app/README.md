# Murshida Moideen Kutty - Portfolio

A responsive React portfolio website showcasing Murshida's journey as a B.Tech student at MEA Engineering College.

## Features

- **Responsive Design**: Optimized for both desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Interactive Elements**: Smooth animations and hover effects
- **Two Main Pages**:
  - Homepage: Personal introduction and about section
  - Projects: Skills, projects, and achievements showcase

## Tech Stack

- React 18
- Vite (Build tool)
- Tailwind CSS
- shadcn/ui components
- Lucide React icons
- React Router DOM
- Framer Motion (for animations)

## Local Development

1. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   # or
   pnpm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## Build for Production

```bash
npm run build
# or
pnpm run build
```

The built files will be in the `dist` directory.

## Netlify Deployment

This project is configured for easy deployment on Netlify:

### Option 1: Git-based Deployment (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Connect your repository to Netlify
3. Netlify will automatically detect the build settings from `netlify.toml`
4. Deploy!

### Option 2: Manual Deployment

1. Build the project locally:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist` folder to Netlify's deploy interface

### Deployment Configuration

The project includes:
- `netlify.toml`: Build configuration and redirect rules
- `public/_redirects`: Backup redirect rules for SPA routing
- Optimized headers for security and performance
- Cache control for static assets

### Build Settings (if configuring manually)

- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: 20

## Project Structure

```
src/
├── components/
│   ├── ui/           # shadcn/ui components
│   ├── Navbar.jsx    # Navigation component
│   ├── Homepage.jsx  # Homepage component
│   └── Projects.jsx  # Projects/Skills page
├── App.jsx           # Main app component with routing
├── App.css           # Global styles
└── main.jsx          # Entry point
```

## Customization

- Update personal information in `Homepage.jsx`
- Modify projects and skills in `Projects.jsx`
- Customize colors and styling in `App.css`
- Add new pages by creating components and updating routes in `App.jsx`

## License

This project is open source and available under the [MIT License](LICENSE).

