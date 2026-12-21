# Portfolio owner editor

The public portfolio remains on GitHub Pages. The owner editor runs separately on Cloudflare Workers:

https://portfolio-admin.satviknayak63.workers.dev/

First setup requires the private one-time code and a fine-grained GitHub personal access token for Satvik-Nayak/portfolio-satviknayak with Repository Contents: Read and write. Choose an email and a password (12+ characters). Do not commit a password, token, setup code, or Worker secret.

The editor reads the marked JSON literals in src/config and uses Git data APIs to make an atomic commit to main. GitHub Pages rebuilds after each publish. It can add, edit, reorder and delete project and article records, edit profile, company, education and skills, upload image/PDF files, and manage displayed public-repository summaries. At least one project, one education record and one hero typing role are required for the current website routes.

The Worker uses D1 for password hashes, hashed sessions, login throttling and encrypted GitHub authorization. Required bindings: DB (D1), MASTER_KEY (base64 encoded 32-byte secret), SETUP_CODE (random setup secret). The account setup is disabled once the singleton owner row is created. Password and GitHub token renewal are in Account settings.

Published photos are resized by the editor to a maximum 1800 pixels and committed into public/uploads. Removing a photo from a page removes its reference; prior Git history and previously uploaded files remain in the repository for recovery. No private or sensitive images should be uploaded to the public portfolio.

The Worker source is included in admin-worker/worker.mjs. Frontend and core sources are included separately; regenerate the bundled Worker by placing SCHEMA, HTML, CSS and JS constants from schema.json, index.html, style.css and app.js before the core module. Do not add any secret values to the source. 


## Resume templates

The ATS resume templates section edits the marked `resumeConfig` literal in `src/config/resume.ts`. Classic uses the uploaded resume’s navy serif layout; Modern uses a clean sans-serif layout. Both use the same editable content and print to selectable-text PDF. The default design can be selected in the editor. The resume contact details are independent of the website profile, and the existing optional PDF upload is unchanged. Each resume project has separate optional Live Demo URL and GitHub URL fields. These values appear as right-aligned links in both templates; blank fields hide their links. Publish changes to update both designs.
