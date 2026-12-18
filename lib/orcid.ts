export const ORCID_ID = "0009-0009-6741-7752";

type Value = { value?: string | null };
type ExternalId = {
  "external-id-type": string;
  "external-id-value": string;
  "external-id-relationship": string;
};
type Summary = {
  "put-code": number;
  title: { title: Value };
  type: string;
  url?: Value | null;
  "journal-title"?: Value | null;
  "publication-date"?: { year?: Value; month?: Value; day?: Value } | null;
  "external-ids"?: { "external-id": ExternalId[] };
  "display-index"?: string;
  visibility: string;
};

export type ResearchWork = {
  id: number;
  title: string;
  type: string;
  venue: string;
  year: string;
  date: string;
  url: string;
};

function safeUrl(value?: string | null) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {}
}

export async function getResearchWorks(): Promise<ResearchWork[]> {
  try {
    const response = await fetch(
      `https://pub.orcid.org/v3.0/${ORCID_ID}/works`,
      { headers: { Accept: "application/json" }, cache: "force-cache", signal: AbortSignal.timeout(15000) },
    );
    if (!response.ok) throw new Error(`ORCID HTTP ${response.status}`);
    const data = await response.json() as { group: { "work-summary": Summary[] }[] };
    if (!Array.isArray(data.group)) throw new Error("Invalid ORCID response");
    return data.group.flatMap((group) => {
      const works = group["work-summary"].filter((work) => work.visibility === "public" && work.title?.title?.value);
      works.sort((a, b) => Number(b["display-index"] ?? 0) - Number(a["display-index"] ?? 0));
      const work = works[0];
      if (!work) return [];
      const ids = works.flatMap((item) => item["external-ids"]?.["external-id"] ?? []);
      const doi = ids.find((id) => id["external-id-type"].toLowerCase() === "doi" && id["external-id-relationship"] === "self");
      const date = work["publication-date"];
      const year = date?.year?.value ?? "";
      return [{
        id: work["put-code"],
        title: work.title.title.value!,
        type: work.type === "data-set" ? "Dataset" : work.type.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase()),
        venue: work["journal-title"]?.value ?? "",
        year,
        date: [year, date?.month?.value ?? "00", date?.day?.value ?? "00"].join("-"),
        url: (doi ? safeUrl("https://doi.org/" + doi["external-id-value"]) : undefined)
          ?? works.map((item) => safeUrl(item.url?.value)).find(Boolean)
          ?? `https://orcid.org/${ORCID_ID}`,
      }];
    }).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  } catch (error) {
    console.warn("Unable to fetch ORCID works:", error);
    return [];
  }
}
