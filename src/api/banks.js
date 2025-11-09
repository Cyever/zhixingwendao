import { http } from "./http";

/** 获取题库概览列表 */
export async function getBanksInfo() {
  const data = http.get("/api/question-banks/info")
  return data; // 期望为数组
}
