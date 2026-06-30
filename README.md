# PDF Size Reducer

## Project Overview

PDF Size Reducer is a full-stack web application that demonstrates a modern React front-end and an Express backend working together to upload PDF files.

The current implementation allows users to select or drag and drop a PDF, validates the file type and size in the browser, and then sends the PDF to an API endpoint for server-side storage.

## Why This Project Matters

This repository is valuable for developers and reviewers because it:

- Shows a clean separation between the `client` and `server` codebases.
- Uses React + Vite for a modern front-end developer experience.
- Uses Express + Multer for robust file upload handling.
- Implements frontend and backend validation to improve safety.
- Is easy to extend with real PDF compression, optimization, and file download capabilities.

## Technology Stack

- Front-end: React, Vite, JavaScript, CSS
- Back-end: Node.js, Express, Multer, CORS
- Runtime: Node 18+ recommended

## Application Behavior

1. The user selects a PDF or drops it onto the upload area.
2. The client validates the file type and size (max 50 MB).
3. The selected file and quality option are sent to the backend via `POST /api/upload`.
4. The backend saves the PDF to `server/uploads` using a unique timestamped filename.
5. The frontend displays a success or error message based on the response.

## Main Features

- Responsive upload UI with drag-and-drop support.
- PDF-only validation on the client side.
- 50 MB upload limit enforced both in the browser and on the server.
- Upload metadata returned by the server after a successful upload.
- Placeholder compression quality selection for future improvements.

## Detailed Project Structure

- `client/`
  - `src/App.jsx` — application UI, file selection, drag-and-drop, and upload logic.
  - `src/main.jsx` — React root render and app bootstrap.
  - `src/App.css` — styling for the upload interface.
  - `src/index.css` — global styles.
  - `package.json` — front-end dependencies, scripts, and package metadata.
  - `vite.config.js` — Vite configuration.

- `server/`
  - `server.js` — Express application and upload API endpoint.
  - `package.json` — backend dependencies and scripts.
  - `uploads/` — storage directory for uploaded PDF files.

## Important Files and Responsibilities

- `client/src/App.jsx`
  - Validates PDF input type and file size.
  - Shows the selected file name and formatted size.
  - Sends files to the backend using `fetch` and `FormData`.
  - Displays upload progress and error messages.

- `server/server.js`
  - Creates an upload directory if it does not exist.
  - Uses Multer to save file uploads on disk.
  - Filters uploads to accept only PDF MIME types.
  - Returns JSON responses for success and failure cases.

- `server/package.json`
  - Includes runtime dependencies: `express`, `cors`, `multer`.
  - Includes developer tooling: `nodemon`.

- `client/package.json`
  - Includes front-end dependencies: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`.

## Local Setup

1. Install backend dependencies:

```bash
cd server
npm install
```

2. Install front-end dependencies:

```bash
cd ../client
npm install
```

3. Start the backend server:

```bash
cd ../server
npm start
```

4. Start the front-end app:

```bash
cd ../client
npm run dev
```

5. Visit the front-end URL shown by Vite, typically `http://localhost:5173`.

## API Details

### `GET /`

- Returns a JSON object confirming the API is running.
- Example response:

```json
{ "message": "PDF Size Reducer API is running." }
```

### `POST /api/upload`

- Accepts a `multipart/form-data` request.
- Expected fields:
  - `pdf` — the uploaded PDF file.
  - `quality` — selected compression quality (`low`, `medium`, `high`).
- Returns upload metadata on success:

```json
{
  "message": "PDF uploaded successfully.",
  "file": {
    "name": "document.pdf",
    "savedName": "1680000000000-document.pdf",
    "size": 123456
  }
}
```

## Notes and Limitations

- The current backend saves uploaded PDFs but does not perform actual compression yet.
- The quality selector is currently included in the UI and request payload, but the server does not modify PDF content based on quality.
- File uploads are stored in plain filesystem storage under `server/uploads`.
- This project is a strong starting point for adding processing, compression, or download support.

## How to Extend This Project

- Add real PDF compression using a Node PDF library.
- Return a download URL or processed PDF after upload.
- Add authentication for secure uploads.
- Add unit and integration tests for both front-end and back-end.
- Improve the UI with progress bars and file preview.

## Why This README Helps GitHub Viewers

This README now explains:

- what the app does,
- how the front-end and backend work together,
- how to run it locally,
- which files are most important,
- and how to grow the project further.

That context makes the repository more attractive and easier to understand for contributors, reviewers, and potential employers.
