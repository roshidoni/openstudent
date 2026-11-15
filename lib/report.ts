export type ReportFields = {
  page: string;
  issue: string;
  source: string;
  website: string;
};

export type ReportErrors = {
  page?: string;
  issue?: string;
  source?: string;
};

export type ReportState = {
  ok: boolean;
  message: string;
  errors?: ReportErrors;
};

export const initialReportState: ReportState = {
  ok: false,
  message: "",
};

export type ReportValidation =
  | { ok: true; fields: Omit<ReportFields, "website">; spam: boolean }
  | { ok: false; errors: ReportErrors };

const PAGE_MAX = 200;
const ISSUE_MAX = 2000;
const SOURCE_MAX = 500;

function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function parseReportFields(formData: FormData): ReportFields {
  return {
    page: readString(formData.get("page")),
    issue: readString(formData.get("issue")),
    source: readString(formData.get("source")),
    website: readString(formData.get("website")),
  };
}

export function validateReport(fields: ReportFields): ReportValidation {
  if (fields.website) {
    return {
      ok: true,
      spam: true,
      fields: { page: fields.page, issue: fields.issue, source: fields.source },
    };
  }

  const errors: ReportErrors = {};

  if (!fields.page) errors.page = "Sahifa nomini kiriting.";
  else if (fields.page.length > PAGE_MAX) {
    errors.page = `Sahifa nomi ${PAGE_MAX} belgidan oşmasin.`;
  }

  if (!fields.issue) errors.issue = "Eskirgan yoki xato maʼlumotni yozing.";
  else if (fields.issue.length > ISSUE_MAX) {
    errors.issue = `Matn ${ISSUE_MAX} belgidan oşmasin.`;
  }

  if (fields.source.length > SOURCE_MAX) {
    errors.source = `Havola ${SOURCE_MAX} belgidan oşmasin.`;
  } else if (fields.source) {
    try {
      const url = new URL(fields.source);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.source = "http yoki https bilan boşlanadigan havolani kiriting.";
      }
    } catch {
      errors.source = "Rasmiy saytning töliq havolasini kiriting.";
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    spam: false,
    fields: { page: fields.page, issue: fields.issue, source: fields.source },
  };
}
