Amirthavarrshni S - Portfolio
=============================
Open index.html in any browser (internet needed once for icons and fonts).
For PWA installation and offline support, serve the portfolio from HTTPS or
localhost (not directly from file://). The browser may offer an Install App
button when installation is available. The app shell and key local assets are
cached for repeat/offline visits; live GitHub data and contact form submission
still require an internet connection.

To run it locally without installing a VS Code extension or npm package:
  1. Open a terminal in this folder.
  2. Run: node serve.js
  3. Open http://localhost:8080 in Chrome or Edge.
Press Ctrl+C in the terminal to stop the server.

Folder:
  index.html        page structure and text
  css/style.css     all styling
  js/script.js      skills list, projects list, menu, animations, contact form
  serve.js          dependency-free localhost server for PWA testing
  service-worker.js offline app-shell caching
  manifest.webmanifest install metadata and icons
  assets/photo.webp your photo (replace with another file of the same name)
  assets/Amirthavarrshni_S_Resume.docx your downloadable resume

The Certifications section lists credentials and achievements from the resume.
Add certificate files under assets/certificates/ before linking them there.
GitHub projects: the Projects section loads public repositories and live star/
updated metadata from github.com/codebyamirtha. It refreshes on page load and
has a manual Refresh button. Saved project details remain available if GitHub
cannot be reached. Visitors can filter by project technology.
The GitHub profile is linked in the hero and footer. To change it, update the GitHub <a>
links in index.html in both locations.
