# Project Setup Notes

## Tailwind CSS Installation (Vite + React + TypeScript)

This project uses the @tailwindcss/vite plugin method for Tailwind CSS integration.

### Installation Method Used:

1. **Dependencies installed:**
   ```bash
   npm install tailwindcss @tailwindcss/vite
   ```

2. **vite.config.ts configuration:**
   ```typescript
   import tailwindcss from '@tailwindcss/vite'
   
   export default defineConfig({
     plugins: [react(), tailwindcss()],
   })
   ```

3. **src/index.css setup:**
   ```css
   @import "tailwindcss";
   ```

This is the newer, simpler Vite-specific approach (not the traditional postcss/autoprefixer method).