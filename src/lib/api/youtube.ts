export function getYouTubeEmbedUrl(videoKey: string): string {
  return `https://www.youtube.com/embed/${videoKey}`;
}

export function getYouTubeThumbnailUrl(
  videoKey: string,
  quality: "default" | "medium" | "high" | "maxres" = "high"
): string {
  const qualityMap = {
    default: "default",
    medium: "mqdefault",
    high: "hqdefault",
    maxres: "maxresdefault",
  };
  return `https://img.youtube.com/vi/${videoKey}/${qualityMap[quality]}.jpg`;
}

export function getYouTubeWatchUrl(videoKey: string): string {
  return `https://www.youtube.com/watch?v=${videoKey}`;
}
