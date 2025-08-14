export interface ResourcesResponse {
  categories: Array<{
    name: string;
    items: Array<{
      title: string;
      description: string;
      type: 'article' | 'video' | 'whitepaper';
      url: string;
    }>;
  }>;
}

export const getResourcesResponse = async (): Promise<ResourcesResponse> => {
  // TODO: Implement dynamic data fetching
  return {
    categories: [
      {
        name: "Technical Guides",
        items: [
          {
            title: "Getting Started Guide",
            description: "Learn how to get started with our solutions",
            type: "article",
            url: "/guides/getting-started"
          },
          {
            title: "Advanced Features",
            description: "Explore advanced features and capabilities",
            type: "article",
            url: "/guides/advanced-features"
          }
        ]
      },
      {
        name: "Video Tutorials",
        items: [
          {
            title: "Quick Start Tutorial",
            description: "Watch our quick start video guide",
            type: "video",
            url: "https://youtube.com/quick-start"
          },
          {
            title: "Advanced Setup",
            description: "Learn advanced configuration",
            type: "video",
            url: "https://youtube.com/advanced-setup"
          }
        ]
      }
    ]
  };
};
