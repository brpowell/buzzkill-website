import { Metadata } from "next";
import DynamicBody from "../components/dynamic-body";
import NYTGameTitle from "../components/nyt-game-title";
import NYTButton from "../components/nyt-button";
import NYTGameSubtitle from "../components/nyt-game-subtitle";
import AnalyticsTabs, { Tab } from "@/app/components/analytics-tabs";
import ConnectionsSolver from "./components/connections-solver";
import AnalyticsOverview from "./components/analytics-overview";
import AnalyticsDifficulty from "./components/analytics-difficulty";
import AnalyticsWordFrequency from "./components/analytics-word-frequency";
import AnalyticsTrends from "./components/analytics-trends";
import { metadataForGamePage } from "@/lib/metadata";
import { GAME_DATA_TTL } from "@/lib/constants";
import { getLatestDataCached } from "@/lib/get-collection";

export const metadata: Metadata = metadataForGamePage(
  "Connections",
  "Get some help with today's NYT Connections."
);

export const revalidate = GAME_DATA_TTL;

export default async function NYTConnectionsPage() {
  const data = await getLatestDataCached("connections");

  const tabs: Tab[] = [
    {
      id: "solver",
      label: "Solver Tool",
      content: data ? <ConnectionsSolver data={data} /> : <div>Loading...</div>,
    },
    {
      id: "overview",
      label: "Overview",
      content: <AnalyticsOverview />,
    },
    {
      id: "difficulty",
      label: "Difficulty Analysis",
      content: <AnalyticsDifficulty />,
    },
    {
      id: "word-frequency",
      label: "Word Frequency",
      content: <AnalyticsWordFrequency />,
    },
    {
      id: "trends",
      label: "Trends",
      content: <AnalyticsTrends />,
    },
  ];

  return (
    <main className="bg-[rgb(179,167,254)]">
      <DynamicBody className="bg-[rgb(179,167,254)]" />
      <NYTGameTitle title="Connections" />

      {data ? (
        <>
          <NYTGameSubtitle date={data.addedAt} editor={data.editor} />
          <NYTButton path="/games/connections" />
          <AnalyticsTabs
            tabs={tabs}
            defaultTab="solver"
            className="max-w-6xl mx-auto px-4"
          />
        </>
      ) : (
        <div className="text-center py-8">
          <div className="bg-white rounded-lg p-8 max-w-md mx-auto">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              No Data Available
            </h2>
            <p className="text-gray-600">
              We couldn&apos;t find any data. Check back later...
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
