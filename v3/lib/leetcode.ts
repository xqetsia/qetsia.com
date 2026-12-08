// Solved-problem counts from LeetCode's public GraphQL endpoint.
// Unofficial: if LeetCode changes or blocks it, this returns null and the card hides its numbers.

export const LEETCODE_USERNAME = "qetsia"
export const LEETCODE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`

export type LeetCodeStats = { total: number; easy: number; medium: number; hard: number }

const QUERY = `query userSolved($username: String!) {
  matchedUser(username: $username) {
    submitStatsGlobal { acSubmissionNum { difficulty count } }
  }
}`

export async function getLeetCodeStats(): Promise<LeetCodeStats | null> {
  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: LEETCODE_URL,
        "User-Agent": "Mozilla/5.0 (qetsia.com)",
      },
      body: JSON.stringify({ query: QUERY, variables: { username: LEETCODE_USERNAME } }),
      next: { revalidate: 6 * 3600 }, // refresh every 6 hours
      signal: AbortSignal.timeout(8000), // don't let a slow LeetCode stall the build
    })
    if (!res.ok) return null
    const json = await res.json()
    const rows: { difficulty: string; count: number }[] =
      json?.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum ?? []
    const get = (d: string) => rows.find((r) => r.difficulty === d)?.count ?? 0
    if (rows.length === 0) return null
    return { total: get("All"), easy: get("Easy"), medium: get("Medium"), hard: get("Hard") }
  } catch {
    return null
  }
}
