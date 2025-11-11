## Background
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Requirements and Libraries 
* npm
* nextjs
* React
* chart.js
* react-chartjs-2
* tailwind

## Running
First, install packages

```
npm install
```

Then, run the development server:

```
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

## Assumptions
To limit the amount of data being fetched, this version of the app limits requests to 1000 observations for each feature of interest. This value is fairly arbitrary, but it provides a good amount of data to populate the line graph.

A production version of this app would either allow manual setting of the max. number of requests, or fetch and store all data in a more efficient way rather than frontloading it on app startup.

## Explanation and Notes
This project was started using NextJS simply as it is a modern and easily accessible JS/React framework with a quick bootstrap tool that sets up a modern web app with a typical configuration (Typescript, Tailwind CSS, etc). Some light Tailwind was used to style and arrange the page. 

The API was new to me and I found it's design a bit strange (I'm not used to an API that allows extensive custom queries like the BGS database.) After browsing the docs for the FROST-server API format used by BGS, I learned how to move between objects in the API by following the data model. The first step was to perform a basic GET request and pull all of the available Feature data, since that is the first thing the user must interact with for the program to load properly.

After realising that each observation only pointed to a single datastream, I first tried a basic request similar to the following, which would allow me to read a list of all datastreams corresponding to a single feature:

`https://sensors.bgs.ac.uk/FROST-Server/v1.1/FeaturesOfInterest(FEATURE ID)?$select=@iot.id,name&$top=10&$expand=Observations($top=1;$expand=Datastream)`

This query takes advantage of some features of the FROST API:
* `$select` parameter - to only choose the fields we need from each data source (e.g. ID/`@iot.id`, name)
* `$top x` - limit the search to the first `x` results
* `$expand` - allows chaining data sources together, provided they are linked by the data model (e.g. requesting an Observation we can also include information on it's associated Datastream, but we cannot request information about a Thing object as it has no direct connection to Observation in the data model.)

After some more experimenting I realised it was possible to just pull in all the data required at once, using a long query which would bring in all features (in this case I limited it to 10, with 1000 observations just to give enough data to populate the graph for this example without requesting too much data):
`https://sensors.bgs.ac.uk/FROST-Server/v1.1/FeaturesOfInterest?$select=@iot.id,name&$expand=Observations($top=1000;$select=@iot.id,result,resultTime;$expand=Datastream($select=@iot.id,name))"`

The response looks similar to the following .json, with each Feature of Interest holding a list of it's observations, which in turn hold a reference to their datastream object:
```{
  "value": [
    {
      "@iot.id": 1,
      "name": "Groundwater Site A",
      "Observations": [
        {
          "@iot.id": 120,
          "result": 6.3,
          "resultTime": "2025-11-10T12:00:00Z",
          "Datastream": {
            "@iot.id": 50,
            "name": "Temperature"
          }
        },
        {
          "@iot.id": 121,
          "result": 10.2,
          "resultTime": "2025-11-10T12:05:00Z",
          "Datastream": {
            "@iot.id": 51,
            "name": "Conductivity"
          }
        }
      ]
    }
  ]
}
```

Once the data was pulled in it was fairly simple to draw it on the screen using the Chart JS library. This was also new to me however it can take simple array inputs for it's X and Y axis data, so I just directly passed the resultTime and result fields after doing some basic configuration. One useful thing about the date format used by BGS (e.g. 2025-11-10T12:05:00Z) is that, due to the highest values always appearing first, you can sort the time data alphabetically and it will end up ordered from earliest-latest, which is exactly how we want it to appear on the graph x axis.

After this, there was just some cleanup and basic styling to make the app more presentable. I used a light touch of Tailwind CSS since it was installed when setting up the app, however it could be cleaner to just keep it as pure CSS to avoid maintaining another dependancy.

## Todo
* ~~Explain limitations of this approach (would require multiple requests to get table data)~~
* ~~Discuss new query which pulls in more data at once and then is sorted by typescript/react code~~
* ~~Add loading/temporary components to appear before data has been fetched.~~
* ~~Add chart~~

## Limitations, areas for further enhancements, and discussion of issues:
* The biggest issue with the app is it pulls all data in up front. Given this is an example project and I have set limits to the amount of data pulled in it isn't too harmful, however here are some ideas for how to improve this in a production-ready app:
  * Do an initial pull into a custom database, and periodically check for new data (can use the APIs date filters to only bring in new data since the last pull)
  * Enable some sort of paging so data is pulled slowly over time, and populates the dropdown menus as it goes (so the user could still interact with the page while data is being pulled)
  * Enable manual control of the observation limits, so the user can control how much data to pull in. Could also allow user to input e.g. a date range and only pull data within that timeframe (this is similar to a lot of online charts/graphing software/dashboards I have used e.g. on AWS so is likely the most sensible way for a dataset this massive).
* The API uses some strange internal names for it's fields, e.g. "@iot.id" for the entity ID of each feature, datastream, etc. It might be better to rename this to just 'id' within the codebase to enable cleaner code and slightly faster development.
  * I don't think using this name is too bad a practice as it matches the name of the field in the API spec, however the code would look cleaner overall with a different name.
* Turn the Datastream dropdown and Feature dropdown into a generic component as they are so similar.
  * I chose not to do this as it is a lot of excess boilerplate code for such a small project. 
* Add custom styling/a theme library
  * I felt it better to demonstrate skills in problem solving and proper development practices over spending time on styling, however this is of course extremely important in live web apps.
* Better filtering of data
  * Some of the selected Features and Datastreams don't have any data that can be charted (e.g. some point to empty datastreams with no observations). It would improve the app if these were removed from the list.

## Sources & references
* Removing duplicates from lists/arrays - https://claritydev.net/blog/removing-duplicates-with-map-in-javascript
* BGS Sensors API docs - https://sensors-docs.bgs.ac.uk/#/
* FROST-Server API docs - https://fraunhoferiosb.github.io/FROST-Server/
* Quickchart Sandbox - for previewing the line graph before adding it to the code - https://quickchart.io/sandbox