# MCA ADDA

A responsive, static study-resource website for the MCA Batch 2025–2027.

## Run the site

Open `index.html` in a modern browser, or open the project folder in VS Code and use the Live Server extension.

## Features

- Browse the semester and subject directory.
- Search and filter the PDF library, including question papers by semester.
- Open or download the PDF files included in the project.
- Read about MCA ADDA and use the Contact page to reach the batch by email or Instagram.
- Use the responsive layouts on desktop and mobile.

## Current limitations

This is a frontend-only site. It does not upload or share files between users, and it has no server-side authentication. The Login form validates static semester-wise demo credentials in the browser and limits the library view to the selected semester. This is not secure server-side authentication; project PDFs can still be opened directly. PDF resources are files in the project and are added to the library by updating `library.html`.

## Main files

- `index.html` — home page and subject directory
- `library.html` — PDF listings and filters
- `about.html` — about MCA ADDA
- `contact.html` — email and Instagram contact details
- `style.css` — shared responsive styles
- `script.js` — library search and filter behavior
