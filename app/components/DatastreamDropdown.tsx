'use client'

import React, { useEffect, useState, ChangeEvent } from "react";
import { API_URL } from "../constants";
import { Datastream } from "../types/types";

interface DatastreamDropdownProps {
  datastreams: Datastream[],
  selectedDatastream: string,
  setSelectedDatastream: (value: string) => void
  disabled?: boolean;
}

export default function DatastreamDropdown({datastreams, selectedDatastream, setSelectedDatastream, disabled}: DatastreamDropdownProps) {
  return (
    <div className="flex-1 text-center">
      <label htmlFor="datastream-select" className="mr-2">
        Select Datastream:
      </label>
      <select
        id="datastream-select"
        value={selectedDatastream}
        onChange={e => setSelectedDatastream(e.target.value)}
        className="border rounded px-2 py-1"
        disabled={disabled}
      >
        <option value="">
            {disabled ? "No data available" : "Choose a Datastream"}
        </option>
        {datastreams.map((datastream) => (
          <option key={"datastream_" + datastream["@iot.id"]} value={datastream["@iot.id"]}>
            {datastream.name}
          </option>
        ))}
      </select>
    </div>
  );
};