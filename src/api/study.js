import { http } from "./http";

/** 获取收藏题目列表 */
export async function getFavoriteQuestions(userId, limit = 100) {
  const { data } = await http.get(`/api/study/favorite-questions/${userId}`, {
    params: { limit },
  });
  return data;
}

/** 获取错题列表 */
export async function getWrongQuestions(userId, params = {}) {
  const { limit = 100, page, page_size } = params || {};
  const url = `/api/study/wrong-questions/${encodeURIComponent(userId)}`;

  const res = await http.get(url, { params: { limit, page, page_size } });
  const payload = res?.data ?? res;

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.list)) return payload.list;

  return [];
}

/** 收藏（支持星级） */
export async function addFavorite(userId, questionId, star = 5) {
  const { data } = await http.post(
    `/api/study/favorite/${userId}/${questionId}`,
    null,
    { params: { star } }
  );
  return data;
}

/** 取消收藏 */
export async function removeFavorite(userId, questionId) {
  const { data } = await http.delete(
    `/api/study/favorite/${userId}/${questionId}`
  );
  return data;
}

/** 用户学习统计（给“已学”页的总览用） */
export async function getUserStats(userId) {
  const { data } = await http.get(`/api/users/stats/${userId}`);
  return data;
}
