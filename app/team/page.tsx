import type { Metadata } from "next";
import { StartupTeam } from "@/components/StartupTeam";

export const metadata: Metadata = { title: "Team" };

export default function TeamPage() {
  return <StartupTeam full />;
}
