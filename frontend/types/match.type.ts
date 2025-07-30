export interface Welcome {
    fixture: Fixture;
    league:  League;
    teams:   Teams;
    goals:   Goals;
    score:   Score;
}

export interface Fixture {
    id:        number;
    referee:   null | string;
    timezone:  Timezone;
    date:      Date;
    timestamp: number;
    periods:   Periods;
    venue:     Venue;
    status:    Status;
}

export interface Periods {
    first:  number | null;
    second: number | null;
}

export interface Status {
    long:    Long;
    short:   Short;
    elapsed: number | null;
    extra:   number | null;
}

export enum Long {
    FirstHalf = "First Half",
    InProgress = "In Progress",
    MatchCancelled = "Match Cancelled",
    MatchFinished = "Match Finished",
    NotStarted = "Not Started",
    Walkover = "Walkover",
}

export enum Short {
    Canc = "CANC",
    Ft = "FT",
    Live = "LIVE",
    NS = "NS",
    Pen = "PEN",
    The1H = "1H",
    Wo = "WO",
}

export enum Timezone {
    UTC = "UTC",
}

export interface Venue {
    id:   number | null;
    name: null | string;
    city: null | string;
}

export interface Goals {
    home: number | null;
    away: number | null;
}

export interface League {
    id:        number;
    name:      string;
    country:   string;
    logo:      string;
    flag:      null | string;
    season:    number;
    round:     string;
    standings: boolean;
}

export interface Score {
    halftime:  Goals;
    fulltime:  Goals;
    extratime: Goals;
    penalty:   Goals;
}

export interface Teams {
    home: Away;
    away: Away;
}

export interface Away {
    id:     number;
    name:   string;
    logo:   string;
    winner: boolean | null;
}
