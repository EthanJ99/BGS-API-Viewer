'use client'

import React, { useEffect, useState, ChangeEvent } from "react";
import { API_URL } from "../constants";
import { FeatureOfInterest } from "../types/types";

interface FeatureDropdownProps {
  features: FeatureOfInterest[],
  selectedFeature: string,
  setSelectedFeature: (value: string) => void
}

export default function FeatureDropdown({features, selectedFeature, setSelectedFeature}: FeatureDropdownProps) {
  console.log(selectedFeature);
  return (
    <div className="flex-1 text-center">
      <label htmlFor="feature-select" className="mr-2">
        Select Feature:
      </label>
      <select
        id="feature-select"
        value={selectedFeature}
        onChange={e => setSelectedFeature(e.target.value)}
        className="border rounded px-2 py-1"
      >
        
        <option value="">Choose a Feature</option>
        {features.map((feature) => (
          <option key={"feature_" + feature["@iot.id"]} value={feature["@iot.id"]}>
            {feature["@iot.id"]} - {feature.name}
          </option>
        ))}
      </select>
    </div>
  );
};