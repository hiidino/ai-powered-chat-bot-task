import Article from "../models/Article.js";

export async function searchArticles(query) {
  return Article.find(
    { $text: { $search: query } },
    { score: { $meta: "textScore" } }
  )
    .sort({ score: { $meta: "textScore" } })
    .limit(3);
}
