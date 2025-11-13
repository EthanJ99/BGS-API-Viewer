'use client'
import FeatureDropdown from "./components/FeatureDropdown";
import { useEffect, useState } from "react";
import { API_URL } from "./constants";
import { FeatureOfInterest, Datastream, Observation } from "./types/types";
import DatastreamDropdown from "./components/DatastreamDropdown";
import ObservationData from "./components/ObservationData";
import LineChart from "./components/LineChart";

export default function Home() {
  const [featuresList, setFeaturesList] = useState<FeatureOfInterest[]>([]);
  const [datastreamsList, setDatastreamsList] = useState<Datastream[]>([]);
  const [observations, setObservations] = useState<Observation[]>([]);

  const [isLoadingFeaturesList, setIsLoadingFeaturesList] = useState(false);
  const [isLoadingDatastreamsList, setIsLoadingDatastreamsList] = useState(false);
  const [isError, setIsError] = useState(false);

  const [selectedFeature, setSelectedFeature] = useState<FeatureOfInterest>();
  const [selectedFeatureID, setSelectedFeatureID] = useState("");
  const [selectedDatastream, setSelectedDatstream] = useState("");


  useEffect(() => {
    // This request will pull all available FeaturesOfInterests, but limit to 1000 observations for each to avoid excess load
    const feature_request_args = "?$select=@iot.id,name";

    const pullInitialFeatureData = async () => {
      setIsLoadingFeaturesList(true);
      try {
        const response = await fetch(API_URL + "FeaturesOfInterest" + feature_request_args);

        if (!response.ok) {
          throw new Error("Failed to fetch FeaturesOfInterest");
        }

        const data: { value: FeatureOfInterest[] } = await response.json();
        setFeaturesList(data.value);
      } catch (error) {
        console.error("Error fetching FeaturesOfInterest:", error);
        setIsError(true);
      } finally {
        setIsLoadingFeaturesList(false);
      }
    };

    pullInitialFeatureData();
  }, []);

  // Populate the list of Datastreams based on the FeatureOfInterest the user has selected in the dropdown
  useEffect(() => {
    if (!selectedFeatureID) {
      setDatastreamsList([]);
      setObservations([]);
      return;
    }

    // Find the object representing the feature selected by the user; exit cleanly if not found for some reason
    // const feature = features.find((f) => f["@iot.id"] === Number(selectedFeature));
    // if (!feature) return;

    // Reduce datastreams to only unique entries (use findIndex to get only the first appearance of each datastream)


    // setDatastreams(uniqueDatastreams);

    const observation_request_args = "?$select=@iot.id,name&" +
      "$expand=Observations($top=100;$select=@iot.id,result,resultTime;" +
      "$expand=Datastream($select=@iot.id,name))";

    const pullSelectedFeatureData = async () => {
      setIsLoadingDatastreamsList(true); // todo - replace with seperate loading thing for datastream menu
      try {
        const request_url = API_URL + "FeaturesOfInterest(" + selectedFeatureID + ")" + observation_request_args;
        const response = await fetch(request_url);

        if (!response.ok) {
          throw new Error("Failed to fetch Observation data for selected feature: " + selectedFeatureID);
        }

        const selected_feature_data: FeatureOfInterest = await response.json();

        const uniqueDatastreams = selected_feature_data.Observations
          .map(o => o.Datastream)
          .filter((datastream, index, self) =>
            index === self.findIndex(d => d["@iot.id"] === datastream["@iot.id"])
          );

        setSelectedFeature(selected_feature_data);
        setDatastreamsList(uniqueDatastreams);
      } catch (error) {
        console.error("Error fetching Datastreams:", error);
        setIsError(true);
      } finally {
        setIsLoadingDatastreamsList(false);
      }
    };

    pullSelectedFeatureData();
  }, [selectedFeatureID, featuresList]);

  useEffect(() => {
    if (!selectedFeature || !selectedDatastream) {
      setObservations([]);
      return;
    }

    const feature = featuresList.find((f) => f["@iot.id"] === Number(selectedFeatureID));
    if (!feature) return;

    const observation_data = selectedFeature.Observations.filter(
      (o) => o.Datastream["@iot.id"] === Number(selectedDatastream)
    );

    setObservations(observation_data);
  }, [selectedDatastream, selectedFeatureID, featuresList, selectedFeature]);

  return (
    <div className="flex flex-col h-screen bg-gray-200">
      <div className="flex gap-4 p-2">

        <div className="flex-1 text-center">
          {isError && <p className="font-bold text-red-600">Error reading data from BGS API.</p>}
          {!isError && isLoadingFeaturesList && <p className="font-bold">Loading features...</p>}
          {!isError && !isLoadingFeaturesList && (
            <FeatureDropdown
              features={featuresList}
              selectedFeature={selectedFeatureID}
              setSelectedFeature={setSelectedFeatureID}
            />
          )}
        </div>

        {selectedFeatureID && (
          <div className="flex-1 text-center">
            {isError && <p className="font-bold text-red-600">Error reading data from BGS API.</p>}
            {!isError && isLoadingDatastreamsList && <p className="font-bold">Loading datastreams...</p>}
            {!isError && !isLoadingDatastreamsList && (
              <DatastreamDropdown
                datastreams={datastreamsList}
                selectedDatastream={selectedDatastream}
                setSelectedDatastream={setSelectedDatstream}
                disabled={!datastreamsList.length}
              />
            )}
          </div>
        )}
      </div>



      <div className="p-2">
        <ObservationData observations={observations} />
      </div>


      <div className="flex-1 p-2">
        {selectedDatastream && <LineChart observations={observations} />}
      </div>

    </div>

  );
}
