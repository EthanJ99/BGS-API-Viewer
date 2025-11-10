import { Observation } from "../types/types";

export function getMin (observations: Observation[]) {
  return Math.min(...observations.map(o => Number(o.result)));
};

export function getMax (observations: Observation[]) {
  return Math.max(...observations.map(o => Number(o.result)));
};

export function getMean (observations: Observation[]) {
  const sum = observations.reduce((acc, o) => acc + Number(o.result), 0);
  return sum / observations.length;
};
