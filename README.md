## Background
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Running

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Explanation and Notes
This project was started using NextJS simply as it is a modern and easily accessible JS/React framework with a quick bootstrap tool that sets up a modern web app with a typical configuration (Typescript, Tailwind CSS, etc).

The API was new to me and I found it's design a bit strange (I'm not used to an API that allows extensive queries like the BGS database.) After browsing the docs for the FROST-server API format used by BGS, I first tried a basic request similar to the following, which would allow me to read a list of all features:

I also learned how to move between objects in the API by following the data model. After realising that each observation only 