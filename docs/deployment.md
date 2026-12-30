# Deployment guide

## 1. MongoDB Atlas
1. Create a free cluster and database named `findit`.
2. Create a database user with a strong password.
3. Allow network access only from trusted sources where possible. For a hosted API, configure the provider's outbound IP policy or the narrowest practical access rule.
4. Copy the application connection string into the API environment as `MONGODB_URI`.

## 2. Cloudinary
Create a Cloudinary account and add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to the backend environment. Never put these values in frontend variables or Git.

## 3. Render API
Create a Web Service from this repository using `render.yaml`. Confirm the root directory is `server`. Set `CLIENT_URL` to the deployed Vercel origin. Render injects a generated `JWT_SECRET` from the blueprint.

## 4. Vercel frontend
Import the repository into Vercel and set the project root directory to `client`. Add `VITE_API_URL` with the Render API base URL ending in `/api`. The included `vercel.json` supports client-side routing.

## 5. First administrator
New registrations receive the regular `user` role. To designate an administrator, use a trusted database administration session to change that user's `role` field to `admin`. Never expose an admin-role assignment endpoint publicly.

## 6. Verify after deployment
- Open `/api/health` and confirm the API reports database connected.
- Register a test user and log in.
- Create a lost report and a found report.
- Upload a test image.
- Submit and review a claim using two separate test accounts.
- Confirm a non-admin cannot access `/api/admin/analytics`.

## Important
A successful deployment requires real provider accounts, environment variables, database network configuration, and a live test. Committing deployment configuration does not deploy the application by itself.
