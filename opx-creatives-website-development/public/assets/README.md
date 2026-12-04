# assets/

Everything in this folder is served at `/assets/…` and copied to `dist/assets/` on build.

| Folder | Purpose |
| --- | --- |
| `videos/short/` | Short-form videos for the Short Video Showcase. Name files `title__category.mp4`. |
| `videos/short/posters/` | Optional poster images with the same file name (`.jpg`, `.webp`, `.png`). |
| `videos/long/` | Long-form videos for the Work page (`__brand-films`, `__content`, `__motion`, `__commercials`). |
| `videos/long/posters/` | Optional poster images for long-form videos. |
| `images/` | Photography used on the site (for example the About page). |
| `logos/` | Logo files. |
| `projects/` | Project stills and future project pages. |
| `css/` | Reserved for standalone stylesheets (the site's styles are compiled by the build). |
| `js/media.js` | **Generated** by `update_media.py`. Do not edit by hand. |

To add a video: drop it into `videos/short/`, run **Update Media.bat** (Windows) or
**update-media.command** (Mac), then refresh the website. See the README in the project root.
