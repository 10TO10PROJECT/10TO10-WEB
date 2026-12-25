import { isApiAuthEnabled } from "@/lib/api/config";
import { apiResearchFeedRepository } from "./apiRepository";
import { supabaseResearchFeedRepository } from "./supabaseRepository";
import type { ResearchFeedRepository } from "./types";

export * from "./types";

/**
 * 글 목록을 어디서 읽을지 고른다.
 * 앱 백엔드 방식이면 비로그인이어도 앱과 같은 REST API 를, 아니면 기존 웹 백엔드(Supabase)를 쓴다.
 */
export function getResearchFeedRepository(): ResearchFeedRepository {
  if (isApiAuthEnabled) return apiResearchFeedRepository;
  return supabaseResearchFeedRepository;
}
