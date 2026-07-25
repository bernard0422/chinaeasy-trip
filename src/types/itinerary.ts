export interface Activity {
  time: string;
  place: string;
  description: string;
}

export interface DayPlan {
  day: number;
  summary: string;
  activities: Activity[];
}

export interface ItineraryOutput {
  city: string;
  days: number;
  plan: DayPlan[];
}

export interface ApiResponse {
  output: ItineraryOutput;
}
