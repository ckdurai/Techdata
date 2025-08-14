export interface WhereToBuyResponse {
  distributors: Array<{
    name: string;
    region: string;
    contact: {
      email: string;
      phone: string;
    };
    address: string;
    website: string;
  }>;
}

export const getWhereToBuyResponse = async (): Promise<WhereToBuyResponse> => {
  // TODO: Implement dynamic data fetching
  return {
    distributors: [
      {
        name: "TechData Distributors",
        region: "North America",
        contact: {
          email: "northamerica@techdata.com",
          phone: "+1 (555) 123-4567"
        },
        address: "123 Tech Street, Silicon Valley, CA 94025",
        website: "https://techdata-na.com"
      },
      {
        name: "TechData Europe",
        region: "Europe",
        contact: {
          email: "europe@techdata.com",
          phone: "+44 (20) 1234 5678"
        },
        address: "456 Tech Avenue, London, UK",
        website: "https://techdata-eu.com"
      }
    ]
  };
};
