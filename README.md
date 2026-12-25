# MCA NOTES — Frontend Project

A responsive, frontend-only MCA study materials portal. Students can add PDF notes, browse by semester, search titles, view/download PDFs, and remove items.

## Run the project
1. Extract the ZIP file.
2. Open `index.html` in a modern browser (Chrome or Edge recommended).
3. Use **Upload PDF** to add a PDF note and select its semester.

You can also open the folder in VS Code and use the Live Server extension.

## Technologies
- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage (note metadata)
- IndexedDB (PDF file data)

## Important limitation
This is a frontend-only demonstration. Uploaded PDFs are stored in the current browser on the current device. They are not uploaded to a server and are not shared with other students. For a multi-user college portal, connect a backend such as Python Flask and a database such as MySQL, with server-side file validation and authentication.

## Main files
- `index.html` — page structure
- `style.css` — responsive design and styling
- `script.js` — PDF upload, storage, search, semester filters, and download
