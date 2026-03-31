/**
 * Phase 1 Liquipedia API Data Pipeline
 */

const LIQUIPEDIA_API_URL = 'https://liquipedia.net/callofduty/api.php';
const USER_AGENT = 'CDL_Predictor/1.0 (Contact: user@example.com)'; // Required by Liquipedia

export async function fetchDataFromLiquipedia(action: string, additionalParams: Record<string, string> = {}) {
  // Ensure we have a token or an app identifier as required by Liquipedia API
  const token = process.env.LIQUIPEDIA_API_TOKEN;
  if (!token) {
    console.warn("No LIQUIPEDIA_API_TOKEN found, making unauthenticated request");
  }

  const params = new URLSearchParams({
    action,
    format: 'json',
    ...additionalParams
  });

  const headers: HeadersInit = {
    'User-Agent': USER_AGENT,
    'Accept': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Apikey ${token}`;
  }

  const response = await fetch(`${LIQUIPEDIA_API_URL}?${params.toString()}`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    throw new Error(`Liquipedia API Error: ${response.statusText}`);
  }

  return response.json();
}

/**
 * Parses raw match data into our internal `Match` schema format.
 */
export function parseMatchData(rawData: any) {
  // TODO: Implement parsing logic based on Liquipedia wiki wikitext or Match2 objects
  // For Phase 1, we map to basic Win/Loss and participant details.
  return rawData;
}

/**
 * Syncs the latest matches and teams into the database
 */
export async function syncLiquipediaData() {
  console.log("Starting Phase 1 Liquipedia Data Sync...");
  
  // 1. Fetch current season tournaments/matches
  // Example query params for matches
  // NOTE: Depending on endpoint allowed, we might query match properties.
  const rawMatches = await fetchDataFromLiquipedia('query', {
    prop: 'revisions',
    titles: 'Call_of_Duty_League/2026/Regular_Season/Stage_1',
    rvprop: 'content',
  });

  // 2. Parse matches.
  const parsedMatches = parseMatchData(rawMatches);
  
  // 3. Save to database using Prisma
  // (Pending connection to Prisma inside syncLiquipediaData)
  console.log("Saving new matches to Database...");

  return { success: true, processed: 0 }; 
}
