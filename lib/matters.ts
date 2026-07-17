import matterData from "@/data/matters.json";

export type MatterSource = {
  title: string;
  publisher: string;
  url: string;
  relationship: "primary record" | "official explanatory record";
  retrieved: string;
};

export type MatterEvent = {
  date: string;
  label: string;
  description: string;
  status: "alleged" | "documented" | "held" | "procedural";
};

export type MatterRevision = {
  date: string;
  actorRole: string;
  event: string;
  note: string;
};

export type Matter = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  publicSignificance: string;
  entity: string;
  jurisdiction: string;
  docket: string;
  legalPath: string;
  pathwayKey: "class-action" | "civil-rights";
  status: string;
  statusTone: "closed" | "barrier";
  classStatusShort: string;
  classStatus: string;
  participationShort: string;
  participation: string;
  standingTheory: string;
  relief: string;
  deadlines: string;
  fundingStatus: string;
  barriers: string[];
  defenses: string[];
  recordLabels: string[];
  events: MatterEvent[];
  sources: MatterSource[];
  revisions: MatterRevision[];
  reviewedBy: string;
  reviewedOn: string;
};

export const matters = matterData as Matter[];

export function getMatter(slug: string) {
  return matters.find((matter) => matter.slug === slug);
}
