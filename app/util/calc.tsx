import { Observation } from "../types/types";

export function getCount(observations: Observation[]) {
    if (!observations.length) {
    return 0.0;
  }
  
  return observations.length;
}
export function getMin(observations: Observation[]) {
  if (!observations.length) {
    return 0.0;
  }
  return Math.min(...observations.map(o => Number(o.result))).toFixed(4);
};

export function getMax(observations: Observation[]) {
  if (!observations.length) {
    return 0.0;
  }
  return Math.max(...observations.map(o => Number(o.result))).toFixed(4);
};

export function getMean(observations: Observation[]) {
  if (!observations.length) {
    return 0.0;
  }
  const sum = observations.reduce((acc, o) => acc + Number(o.result), 0);
  return (sum / observations.length).toFixed(4);
};
