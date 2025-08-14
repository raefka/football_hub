export interface Fixture {
  id: number;
  referee: string | null;
  timezone: string;
  date: string;
  timestamp: number;
  periods: {
    first: number;
    second: number;
  };
  venue: {
    id: number | null;
    name: string;
    city: string;
  };
  status: {
    long: string;
    short: string;
    elapsed: number;
    extra: number;
  };
}

export interface League {
  id: number;
  name: string;
  country: string;
  logo: string;
  flag: string | null;
  season: number;
  round: string;
  standings: boolean;
}

export interface TeamInfo {
  id: number;
  name: string;
  logo: string;
  winner: boolean;
}

export interface Teams {
  home: TeamInfo;
  away: TeamInfo;
}

export interface Goals {
  home: number;
  away: number;
}

export interface Score {
  halftime: Goals;
  fulltime: Goals;
  extratime: {
    home: number | null;
    away: number | null;
  };
  penalty: {
    home: number | null;
    away: number | null;
  };
}

export interface EventTime {
  elapsed: number;
  extra: number | null;
}

export interface EventTeam {
  id: number;
  name: string;
  logo: string;
}

export interface EventPlayer {
  id: number | null;
  name: string;
}

export interface EventAssist {
  id: number | null;
  name: string | null;
}

export interface MatchEvent {
  time: EventTime;
  team: EventTeam;
  player: EventPlayer;
  assist: EventAssist;
  type: string;
  detail: string;
  comments: string | null;
}

export interface MatchData {
  fixture: Fixture;
  league: League;
  teams: Teams;
  goals: Goals;
  score: Score;
  events: MatchEvent[];
  lineups: any[];    
  statistics: any[]; 
  players: any[];    
}