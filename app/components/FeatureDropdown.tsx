'use client'

import React, { useEffect, useState, ChangeEvent } from "react";
import { API_URL } from "../constants";
import { FeatureOfInterest } from "../types/FeatureOfInterest";

interface FeatureDropdownProps {
  features: FeatureOfInterest[],
  selectedFeature: string,
  setSelectedFeature: (value: string) => void
}

export default function FeatureDropdown({features, selectedFeature, setSelectedFeature}: FeatureDropdownProps) {
  console.log(selectedFeature);
  return (
    <div>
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
          <option key={feature["@iot.id"]} value={feature["@iot.id"]}>
            {feature.name}
          </option>
        ))}
      </select>
    </div>
  );
};