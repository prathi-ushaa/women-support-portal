# AI prompts used

Replace the notes with what you actually changed or corrected.

| # | Task | Prompt used | What I changed or corrected |
|---|---|---|---|
| 1 | Code generation | "Create Mongoose schemas for Admin (name, email, password, role) and Resource (title, category, description, contactNumber, websiteLink, dateAdded) with validation." | <e.g. made contactNumber optional, added URL check, hid password with select:false> |
| 2 | Code generation | "Write Express routes for resources: get all, get one, add, update, delete. Protect add/update/delete with a JWT middleware." | <e.g. added ObjectId check, limited which fields the client can set> |
| 3 | Debugging | "My React app shows a CORS error when calling the Express API on localhost:5000. How do I fix it?" | <e.g. set cors origin to my frontend URL from CLIENT_URL> |
| 4 | README | "Write a README for a MERN project with features, setup steps, env variable names and API endpoints." | <e.g. removed real values, added test admin login> |

## How I checked the AI's output
- Tested every endpoint in Postman, including requests without a token (expect 401).
- Checked every helpline number, scheme and organization on the official websites. <list the sources you used>
