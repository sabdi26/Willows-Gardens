
# Plant Native, St. Louis

A native plant quiz for St. Louis yards, made from the work of the Whomping Willows.

## What's here

- `index.html`: the whole website
- `api/count.ts`: the shared quiz counter (runs on Vercel)

There is nothing to install or build.

## Put it online

1. Create a new repository on GitHub and upload everything in this folder, keeping `count.ts` inside the `api` folder.
2. In Vercel, choose **Add New > Project** and import the repository. Leave the framework preset as **Other** and the build settings empty, then deploy.

## Turn on the shared counter

1. In your Vercel project, open **Storage** and create an **Upstash for Redis** database. The free plan is enough.
2. Connect it to this project. Vercel adds the secret keys for you. Never put them in GitHub.
3. Open **Deployments** and redeploy the latest one so it picks up the keys.

To check it, open `/api/count` on your site. You should see `{"count":0}`.

Until the database is connected, the page still works and shows "on this device" counts.

## Reset the count

In the Upstash console, delete the key `plant-native-stl:quiz-count`.

## GitHub Pages

The page works there too, but GitHub Pages can't run the counter, so each device shows its own count.
