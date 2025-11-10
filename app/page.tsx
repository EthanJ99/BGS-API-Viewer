'use client'
import Image from "next/image";
import FeatureDropdown from "./components/FeatureDropdown";
import { useEffect, useState } from "react";
import { API_URL } from "./constants";
import { FeatureOfInterest } from "./types/FeatureOfInterest";
import DatastreamDropdown from "./components/DatastreamDropdown";
import { Datastream } from "./types/Datastream";

export default function Home() {
  const [features, setFeatures] = useState<FeatureOfInterest[]>([]);
  const [selectedFeature, setSelectedFeature] = useState("");
  const [datastreams, setDatastreams] = useState<Datastream[]>([]);
  const [selectedDatastream, setSelectedDatstream] = useState("");

  let request_args: string = "?$select=@iot.id,name&$top=10";

// Datastreams
  //let datastream_request_args: string = "?$select=@iot.id,name&$top=10&$expand=Observations($top=1;$expand=Datastream)"
  let datastream_request_args: string = "?$filter=Observations/FeatureOfInterest/id%20eq%20"

  useEffect(() => {
    const fetchFeatures = async () => {
      try {
        const response = await fetch(API_URL + "FeaturesOfInterest" + request_args);
        if (!response.ok) {
          throw new Error("Failed to fetch FeaturesOfInterest");
        }
        const data: { value: FeatureOfInterest[] } = await response.json();
        setFeatures(data.value);
      } catch (error) {
        console.error("Error fetching FeaturesOfInterest:", error);
      }
    };

    fetchFeatures();
  }, []);

  useEffect(() => {
    if (!selectedFeature) {
      setDatastreams([]);
      return;
    }

    const fetchDatastreams = async () => {
      try {
        console.log("Fetching data");
        const response = await fetch(API_URL + "Datastreams" + datastream_request_args + selectedFeature);
        
        console.log(datastream_request_args);
        if (!response.ok) {
          throw new Error("Failed to fetch Datastreams");
        }
        const data: { value: Datastream[] } = await response.json();
        console.log(data.value);
        setDatastreams(data.value || []);
      } catch (error) {
        console.error("Error fetching Datastreams:", error);
      }
    };

    fetchDatastreams();
  }, [selectedFeature]);

  return (
    <>
    <FeatureDropdown features={features} selectedFeature={selectedFeature} setSelectedFeature={setSelectedFeature}/>
    <DatastreamDropdown datastreams={datastreams} selectedDatastream={selectedDatastream} setSelectedDatastream={setSelectedDatstream} />
    </>
    
  );
}
