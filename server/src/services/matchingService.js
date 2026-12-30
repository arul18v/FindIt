import Item from "../models/Item.js";

export async function findPotentialMatches(item) {
  const oppositeType = item.type === "lost" ? "found" : "lost";
  const candidates = await Item.find({
    _id: { $ne: item._id },
    type: oppositeType,
    status: "active",
    category: item.category
  }).populate("reporter", "name").limit(100);

  const sourceWords = new Set(`${item.title} ${item.description}`.toLowerCase().split(/[^a-z0-9]+/).filter(word => word.length > 2));
  return candidates.map(candidate => {
    const words = `${candidate.title} ${candidate.description}`.toLowerCase().split(/[^a-z0-9]+/).filter(word => word.length > 2);
    const overlap = words.filter(word => sourceWords.has(word)).length;
    const keywordScore = sourceWords.size ? overlap / sourceWords.size : 0;
    const dayGap = Math.abs(new Date(item.incidentDate) - new Date(candidate.incidentDate)) / 86400000;
    const dateScore = Math.max(0, 1 - dayGap / 30);
    const score = Math.round((keywordScore * 0.75 + dateScore * 0.25) * 100);
    return { item: candidate, score };
  }).filter(result => result.score >= 15).sort((a, b) => b.score - a.score).slice(0, 10);
}
