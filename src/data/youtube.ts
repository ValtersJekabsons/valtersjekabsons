const channelUrl = "https://www.youtube.com/@valtersjekabsons";

interface YouTubeVideoGridItem {
  richItemRenderer?: {
    content?: {
      lockupViewModel?: {
        contentImage?: {
          thumbnailViewModel?: {
            image?: {
              sources?: Array<{ url?: string }>;
            };
          };
        };
        metadata?: {
          lockupMetadataViewModel?: {
            title?: { content?: string };
          };
        };
      };
    };
  };
}

interface YouTubeVideosPageData {
  contents?: {
    twoColumnBrowseResultsRenderer?: {
      tabs?: Array<{
        tabRenderer?: {
          selected?: boolean;
          content?: {
            richGridRenderer?: {
              contents?: YouTubeVideoGridItem[];
            };
          };
        };
      }>;
    };
  };
}

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail: string;
}

export async function fetchYouTubeVideos(limit = 9): Promise<YouTubeVideo[]> {
  try {
    const response = await fetch(`${channelUrl}/videos?cbrd=1&ucbcb=1`);

    if (!response.ok) return [];

    const html = await response.text();
    const marker = "ytInitialData = ";
    const start = html.indexOf(marker);
    const end = html.indexOf(";</script>", start);

    if (start < 0 || end < 0) return [];

    const pageData = JSON.parse(
      html.slice(start + marker.length, end),
    ) as YouTubeVideosPageData;
    const selectedTab =
      pageData.contents?.twoColumnBrowseResultsRenderer?.tabs?.find(
        ({ tabRenderer }) => tabRenderer?.selected,
      )?.tabRenderer;
    const gridItems = selectedTab?.content?.richGridRenderer?.contents ?? [];

    return gridItems
      .flatMap((item) => {
        const model = item.richItemRenderer?.content?.lockupViewModel;
        const title = model?.metadata?.lockupMetadataViewModel?.title?.content;
        const sources = model?.contentImage?.thumbnailViewModel?.image?.sources;
        const thumbnail = sources?.[sources.length - 1]?.url;
        const id = thumbnail?.match(/\/vi\/([^/]+)\//)?.[1];

        return id && title && thumbnail ? [{ id, title, thumbnail }] : [];
      })
      .slice(0, limit);
  } catch (error) {
    console.error(
      "Could not load YouTube videos during the production build.",
      error,
    );
    return [];
  }
}

export const youtubeChannelUrl = channelUrl;
