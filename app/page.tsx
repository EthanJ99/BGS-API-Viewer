'use client'
import Image from "next/image";
import FeatureDropdown from "./components/FeatureDropdown";
import { useEffect, useState } from "react";
import { API_URL } from "./constants";
import { FeatureOfInterest, Datastream, Observation } from "./types/types";
import DatastreamDropdown from "./components/DatastreamDropdown";
import { getMax, getMean, getMin } from "./util/calc";
import ObservationData from "./components/ObservationData";
import LineChart from "./components/LineChart";

export default function Home() {
    const [features, setFeatures] = useState<FeatureOfInterest[]>([]);
    const [datastreams, setDatastreams] = useState<Datastream[]>([]);
    const [observations, setObservations] = useState<Observation[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);

    const [selectedFeature, setSelectedFeature] = useState("");
    const [selectedDatastream, setSelectedDatstream] = useState("");

    let request_args = "?$select=@iot.id,name&" +
        "$expand=Observations($top=1000;$select=@iot.id,result,resultTime;" +
        "$expand=Datastream($select=@iot.id,name))"

    // Pull all FeaturesOfInterests and any attached Observations and their Datastreams
    useEffect(() => {
        const pullData = async () => {
            setIsLoading(true);
            try {
                const response = await fetch(API_URL + "FeaturesOfInterest" + request_args);
                if (!response.ok) {
                    throw new Error("Failed to fetch FeaturesOfInterest");
                }

                const data: { value: FeatureOfInterest[] } = await response.json();
                setFeatures(data.value);
            } catch (error) {
                console.error("Error fetching FeaturesOfInterest:", error);
                setIsError(true);
            } finally {
                setIsLoading(false);
            }
        };

        pullData();
    }, []);

    // Populate the list of Datastreams based on the FeatureOfInterest the user has selected in the dropdown
    useEffect(() => {
        if (!selectedFeature) {
            setDatastreams([]);
            setObservations([]);
            return;
        }

        // Find the object representing the feature selected by the user; exit cleanly if not found for some reason
        const feature = features.find((f) => f["@iot.id"] === Number(selectedFeature));
        if (!feature) return;
        
        // Reduce datastreams to only unique entries (use findIndex to get only the first appearance of each datastream)
        const uniqueDatastreams = feature.Observations
            .map(o => o.Datastream)
            .filter((datastream, index, self) =>
                index === self.findIndex(d => d["@iot.id"] === datastream["@iot.id"])
            );

        setDatastreams(uniqueDatastreams);

    }, [selectedFeature, features]);

    useEffect(() => {
        if (!selectedFeature || !selectedDatastream) {
            setObservations([]);
            return;
        }

        const feature = features.find((f) => f["@iot.id"] === Number(selectedFeature));
        if (!feature) return;
        console.log("DS " + selectedDatastream);
        const obs = feature.Observations.filter(
            (o) => o.Datastream["@iot.id"] === Number(selectedDatastream)
        );
        setObservations(obs);
    }, [selectedDatastream, selectedFeature, features]);

    useEffect(() => {
        console.log(observations);
    }, [selectedDatastream, selectedFeature, features]);

    return (
        <div className="flex flex-col h-screen bg-gray-200"> 
            <div className="flex gap-4 p-2">
                {isLoading || isError ? (
                    <p className="flex-1 text-center font-bold">
                        {isLoading ? "Loading! This may take a minute..." : "Error reading data from BGS API."}
                    </p>
                ) : (<>
                    <FeatureDropdown features={features} selectedFeature={selectedFeature} setSelectedFeature={setSelectedFeature} />
                    <DatastreamDropdown datastreams={datastreams} selectedDatastream={selectedDatastream} setSelectedDatastream={setSelectedDatstream} disabled={!datastreams.length ? true : false}/>
                    </>
                )}
            </div>

            <div className="p-2">
                <ObservationData observations={observations} />
            </div>
            

            <div className="flex-1 p-2">
                <LineChart observations={observations} />
            </div>
            
        </div>

    );
}
