"use client"

import { Observation } from "../types/types";
import { getMin, getMax, getMean, getCount } from "../util/calc";

interface ObservationDataProps {
    observations: Observation[];
}
export default function ObservationData({observations}: ObservationDataProps) {
    if (!observations.length) {
        return <></>;
    }
    
    return (
        <ul className="flex w-full font-bold">
            <li className="flex-1 text-center">Count: {getCount(observations)}</li>
            <li className="flex-1 text-center">Min: {getMin(observations)}</li>
            <li className="flex-1 text-center">Max: {getMax(observations)}</li>
            <li className="flex-1 text-center">Mean: {getMean(observations)}</li>
        </ul>
    )
}