import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import type { Welcome } from "types/match.type";
import type {
  ActiveRoom,
  LeaderboardEntry,
  MatchRoom,
  RoomDetail,
} from "types/room.type";

const BASE = "http://localhost:4000";

type OpenRoomPayload = {
  fixtureId: number;
  homeTeam?: string;
  awayTeam?: string;
  homeLogo?: string | null;
  awayLogo?: string | null;
  league?: string | null;
  kickoff?: string | null;
  status?: string;
  homeScore?: number | null;
  awayScore?: number | null;
};

function errorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { message?: string } | undefined;
    if (data?.message) return data.message;
  }
  return fallback;
}

export function useFixtures(date: string) {
  return useQuery({
    queryKey: ["fixtures", date],
    queryFn: async () => {
      const res = await axios.get(`${BASE}/matches`, { params: { date } });
      return res.data as Welcome[];
    },
    enabled: Boolean(date),
    refetchInterval: 60_000,
  });
}

export function useActiveRooms() {
  return useQuery({
    queryKey: ["activeRooms"],
    queryFn: async () => {
      const res = await axios.get(`${BASE}/rooms/active`, {
        withCredentials: true,
      });
      return res.data as ActiveRoom[];
    },
    refetchInterval: 15_000,
  });
}

export function useLeaderboard() {
  return useQuery({
    queryKey: ["roomLeaderboard"],
    queryFn: async () => {
      const res = await axios.get(`${BASE}/rooms/leaderboard`, {
        withCredentials: true,
      });
      return (res.data.leaderboard ?? []) as LeaderboardEntry[];
    },
    refetchInterval: 20_000,
  });
}

export function useOpenRoom() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: OpenRoomPayload) => {
      const res = await axios.post(`${BASE}/rooms/open`, payload, {
        withCredentials: true,
      });
      return res.data.room as MatchRoom;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["activeRooms"] });
    },
    onError: (error) => {
      toast.error(errorMessage(error, "Could not open match room"));
    },
  });
}

export function useRoom(fixtureId: number) {
  return useQuery({
    queryKey: ["room", fixtureId],
    queryFn: async () => {
      const res = await axios.get(`${BASE}/rooms/${fixtureId}`, {
        withCredentials: true,
      });
      return res.data as RoomDetail;
    },
    enabled: Number.isInteger(fixtureId) && fixtureId > 0,
    refetchInterval: 3000,
    refetchIntervalInBackground: false,
  });
}

export function useSendMessage(fixtureId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: { content: string; type?: "message" | "reaction" }) => {
      const res = await axios.post(`${BASE}/rooms/${fixtureId}/messages`, payload, {
        withCredentials: true,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["room", fixtureId] });
      queryClient.invalidateQueries({ queryKey: ["activeRooms"] });
    },
    onError: (error) => {
      toast.error(errorMessage(error, "Could not send message"));
    },
  });
}

export function useSubmitPrediction(fixtureId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (pick: "home" | "draw" | "away") => {
      const res = await axios.post(
        `${BASE}/rooms/${fixtureId}/prediction`,
        { pick },
        { withCredentials: true }
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["room", fixtureId] });
      toast.success("Prediction locked in");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "Could not save prediction"));
    },
  });
}

export function useCreateRoomPoll(fixtureId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: {
      content: string;
      options: string[];
      durationSeconds: number;
    }) => {
      const res = await axios.post(`${BASE}/rooms/${fixtureId}/polls`, payload, {
        withCredentials: true,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["room", fixtureId] });
      toast.success("Poll is live");
    },
    onError: (error) => {
      toast.error(errorMessage(error, "Could not create poll"));
    },
  });
}

export function useVoteRoomPoll(fixtureId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ pollId, option }: { pollId: number; option: string }) => {
      const res = await axios.post(
        `${BASE}/rooms/${fixtureId}/polls/${pollId}/vote`,
        { option },
        { withCredentials: true }
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["room", fixtureId] });
    },
    onError: (error) => {
      toast.error(errorMessage(error, "Could not record vote"));
    },
  });
}
