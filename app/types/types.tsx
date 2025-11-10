export interface Datastream {
  "@iot.id": number;
  name: string;
}

export interface Observation {
  "@iot.id": number;
  result: string;
  resultTime: string;
  Datastream: Datastream;
}

export interface FeatureOfInterest {
  "@iot.id": number;
  name: string;
  Observations: Observation[];
}