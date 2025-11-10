import { Observation } from "../types/types";

export function getMin(observations: Observation[]) {
  if (!observations) {
    return 0.0;
  }
  return Math.min(...observations.map(o => Number(o.result)));
};

export function getMax(observations: Observation[]) {
  if (!observations) {
    return 0.0;
  }
  return Math.max(...observations.map(o => Number(o.result)));
};

export function getMean(observations: Observation[]) {
  if (!observations) {
    return 0.0;
  }
  const sum = observations.reduce((acc, o) => acc + Number(o.result), 0);
  return sum / observations.length;
};
