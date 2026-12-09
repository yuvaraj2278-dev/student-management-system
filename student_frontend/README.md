# StudentHub Frontend

React + Vite frontend for the Student API project.

## Run

1. Open a terminal in this `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the Vite URL (normally http://localhost:5173).
5. Make sure the existing Student API backend is running at http://localhost:3000.

The API base URL can be changed by setting `VITE_API_BASE_URL` in a frontend `.env` file. Default: `http://localhost:3000/api`.

## Features

- Display all students (`GET /api/students`)
- Create a student (`POST /api/students`, multipart form-data)
- Partially update student fields (`PATCH /api/students/:id`, JSON)
- Search student records in the frontend

Note: the uploaded backend's PATCH route currently runs `validatePatchStudent` before `upload.single('profileImage')`. Therefore text-only JSON PATCH works, but PATCH image upload using multipart form-data cannot be parsed by that route in its current order. The frontend includes the image selector, but backend route order must support Multer before validation for PATCH image upload to work. No backend files are changed here.
