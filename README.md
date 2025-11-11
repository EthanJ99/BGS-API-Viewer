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

The API was new to me and I found it's design a bit strange (I'm not used to an API that allows extensive queries like the BGS database.) After browsing the docs for the FROST-server API format used by BGS, I learned how to move between objects in the API by following the data model. The first step was to perform a basic GET request and pull all of the available Feature data, since that is the first thing the user must interact with for the program to load properly.

After realising that each observation only pointed to a single datastream, I first tried a basic request similar to the following, which would allow me to read a list of all datastreams corresponding to a single feature:

`https://sensors.bgs.ac.uk/FROST-Server/v1.1/FeaturesOfInterest(FEATURE ID)?$select=@iot.id,name&$top=10&$expand=Observations($top=1;$expand=Datastream)`

This query takes advantage of some features of the FROST API:
* `$select` parameter - to only choose the fields we need from each data source (e.g. ID/`@iot.id`, name)
* `$top x` - limit the search to the first `x` results
* `$expand` - allows chaining data sources together, provided they are linked by the data model (e.g. requesting an Observation we can also include information on it's associated Datastream, but we cannot request information about a Thing object as it has no direct connection to Observation in the data model.)

Todo:
* Explain limitations of this approach (would require multiple requests to get table data)
* Discuss new query which pulls in more data at once and then is sorted by typescript/react code
* Rename ugly "@iot.id" field to just "id" or similar for cleaning editing
  * I don't think using this name is too bad a practice as it matches the name of the field in the API spec, however the code would look cleaner overall with a different name.
* Add loading/temporary components to appear before data has been fetched.
* Turn the Datastream dropdown and Feature dropdown into a generic component as they are so similar.
* Add custom styling/a theme library
* Add chart

## Sources
* Removing duplicates from lists/arrays - https://claritydev.net/blog/removing-duplicates-with-map-in-javascript