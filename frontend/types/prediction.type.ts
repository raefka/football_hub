export interface PredictionsApiResponse {
  get: string;
  parameters: {
    fixture: string;
  };
  errors: string[];
  results: number;
  paging: {
    current: number;
    total: number;
  };
  response: PredictionData[];
}

export interface PredictionData {
  predictions: Predictions;
  league: League;
  teams: Teams;
  comparison: Comparison;
  h2h: H2HMatch[];
}

export interface Predictions {
  winner: {
    id: number;
    name: string;
    comment: string;
  };
  win_or_draw: boolean;
  under_over: any; 
  goals: {
    home: string;
    away: string;
  };
  advice: string;
  percent: {
    home: string;
    draw: string;
    away: string;
  };
}

export interface League {
  id: number;
  name: string;
  country: string;
  logo: string;
  flag: string;
  season: number;
}

export interface Teams {
  home: TeamData;
  away: TeamData;
}

export interface TeamData {
  id: number;
  name: string;
  logo: string;
  last_5: Last5Games;
  league: LeagueStats;
}

export interface Last5Games {
  played: number;
  form: string;
  att: string;
  def: string;
  goals: {
    for: {
      total: number;
      average: string;
    };
    against: {
      total: number;
      average: string;
    };
  };
}

export interface LeagueStats {
  form: string;
  fixtures: Fixtures;
  goals: Goals;
  biggest: Biggest;
  clean_sheet: {
    home: number;
    away: number;
    total: number;
  };
  failed_to_score: {
    home: number;
    away: number;
    total: number;
  };
  penalty: {
    scored: {
      total: number;
      percentage: string;
    };
    missed: {
      total: number;
      percentage: string;
    };
    total: number;
  };
  lineups: Formation[];
  cards: Cards;
}

export interface Fixtures {
  played: {
    home: number;
    away: number;
    total: number;
  };
  wins: {
    home: number;
    away: number;
    total: number;
  };
  draws: {
    home: number;
    away: number;
    total: number;
  };
  loses: {
    home: number;
    away: number;
    total: number;
  };
}

export interface Goals {
  for: GoalStats;
  against: GoalStats;
}

export interface GoalStats {
  total: {
    home: number;
    away: number;
    total: number;
  };
  average: {
    home: string;
    away: string;
    total: string;
  };
  minute: TimeIntervals;
  under_over: UnderOver;
}

export interface TimeIntervals {
  "0-15": TimeInterval;
  "16-30": TimeInterval;
  "31-45": TimeInterval;
  "46-60": TimeInterval;
  "61-75": TimeInterval;
  "76-90": TimeInterval;
  "91-105": TimeInterval;
  "106-120": TimeInterval;
  "": TimeInterval; 
}

export interface TimeInterval {
  total: number | null;
  percentage: string | null;
}

export interface UnderOver {
  "0.5": OverUnderCount;
  "1.5": OverUnderCount;
  "2.5": OverUnderCount;
  "3.5": OverUnderCount;
  "4.5": OverUnderCount;
}

export interface OverUnderCount {
  over: number;
  under: number;
}

export interface Biggest {
  streak: {
    wins: number;
    draws: number;
    loses: number;
  };
  wins: {
    home: string;
    away: string;
  };
  loses: {
    home: string;
    away: string;
  };
  goals: {
    for: {
      home: number;
      away: number;
    };
    against: {
      home: number;
      away: number;
    };
  };
}

export interface Formation {
  formation: string;
  played: number;
}

export interface Cards {
  yellow: TimeIntervals;
  red: TimeIntervals;
}

export interface Comparison {
  form: {
    home: string;
    away: string;
  };
  att: {
    home: string;
    away: string;
  };
  def: {
    home: string;
    away: string;
  };
  poisson_distribution: {
    home: string;
    away: string;
  };
  h2h: {
    home: string;
    away: string;
  };
  goals: {
    home: string;
    away: string;
  };
  total: {
    home: string;
    away: string;
  };
}

export interface H2HMatch {
  fixture: H2HFixture;
  league: H2HLeague;
  teams: H2HTeams;
  goals: {
    home: number;
    away: number;
  };
  score: Score;
}

export interface H2HFixture {
  id: number;
  referee: string;
  timezone: string;
  date: string;
  timestamp: number;
  periods: {
    first: number;
    second: number;
  };
  venue: {
    id: number;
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

export interface H2HLeague {
  id: number;
  name: string;
  country: string;
  logo: string;
  flag: string;
  season: number;
  round: string;
  standings: boolean;
}

export interface H2HTeams {
  home: {
    id: number;
    name: string;
    logo: string;
    winner: boolean | null;
  };
  away: {
    id: number;
    name: string;
    logo: string;
    winner: boolean | null;
  };
}

export interface Score {
  halftime: {
    home: number;
    away: number;
  };
  fulltime: {
    home: number;
    away: number;
  };
  extratime: {
    home: number | null;
    away: number | null;
  };
  penalty: {
    home: number | null;
    away: number | null;
  };
}

