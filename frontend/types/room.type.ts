export interface RoomUser {
  id: number;
  first_Name: string;
  last_Name: string;
  image: string;
}

export interface MatchRoom {
  id: number;
  fixtureId: number;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string | null;
  awayLogo: string | null;
  league: string | null;
  kickoff: string | null;
  status: string;
  homeScore: number | null;
  awayScore: number | null;
  created_At: string;
}

export interface ActiveRoom extends MatchRoom {
  messageCount: number;
  participants: number;
}

export interface RoomMessage {
  id: number;
  content: string;
  type: string;
  created_At: string;
  author: RoomUser;
}

export interface RoomPoll {
  id: number;
  content: string;
  options: string[];
  expire: boolean;
  endsAt: string | null;
  created_At: string;
  author: RoomUser;
  votesCount: Record<string, number>;
  totalVotes: number;
  myVote: string | null;
}

export interface RoomPredictionSummary {
  counts: { home: number; draw: number; away: number };
  total: number;
  outcome: "home" | "draw" | "away" | null;
  mine: { pick: string; points: number; settled: boolean } | null;
}

export interface RoomPrediction {
  user: RoomUser;
  pick: string;
  points: number;
  settled: boolean;
}

export interface RoomDetail {
  room: MatchRoom;
  messages: RoomMessage[];
  polls: RoomPoll[];
  prediction: RoomPredictionSummary;
  predictions: RoomPrediction[];
  participants: number;
}

export interface LeaderboardEntry {
  user: RoomUser;
  points: number;
  correct: number;
  total: number;
  accuracy: number;
}
