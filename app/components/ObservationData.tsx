"use client"

import { Observation } from "../types/types";
import { getMin, getMax, getMean } from "../util/calc";

interface ObservationDataProps {
    observations: Observation[];
}
export default function ObservationData({observations}: ObservationDataProps) {
    if (!observations.length) {
        return <></>;
    }
    
    return (
        <>
            <p>Count: {observations.length}</p>
            <p>Min: {getMin(observations)}</p>
            <p>Max: {getMax(observations)}</p>
            <p>Mean: {getMean(observations)}</p>
        </>
    )
}