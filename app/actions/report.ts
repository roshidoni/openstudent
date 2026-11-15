"use server";

import fs from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import { after } from "next/server";
import { parseReportFields, validateReport, type ReportState } from "@/lib/report";

async function sameOriginRequest(): Promise<boolean> {
  const headerStore = await headers();
  const origin = headerStore.get("origin");
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function submitReport(
  _prev: ReportState,
  formData: FormData,
): Promise<ReportState> {
  if (!(await sameOriginRequest())) {
    return {
      ok: false,
      message: "Xabar yuborilmadi. Sahifani yangilab, qayta urinib köring.",
    };
  }

  const parsed = parseReportFields(formData);
  const result = validateReport(parsed);

  if (!result.ok) {
    return {
      ok: false,
      message: "Quyidagi maydonlarni tekşirib, qayta urinib köring.",
      errors: result.errors,
    };
  }

  if (result.spam) {
    return {
      ok: true,
      message: "Rahmat. Xabaringizni körib çiqamiz.",
    };
  }

  const pathHint =
    typeof formData.get("path") === "string" ? formData.get("path")?.toString() : "";

  const report = {
    page: result.fields.page,
    path: pathHint || undefined,
    issue: result.fields.issue,
    source: result.fields.source || undefined,
    submittedAt: new Date().toISOString(),
  };

  after(async () => {
    console.info("[openstudent:report]", report);

    const webhook = process.env.REPORT_WEBHOOK_URL;
    if (webhook) {
      try {
        await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(report),
        });
      } catch (error) {
        console.error("[openstudent:report] webhook failed", error);
      }
    }

    try {
      const dir = path.join(process.cwd(), "data", "reports");
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, `${Date.now()}.json`);
      await fs.writeFile(file, `${JSON.stringify(report, null, 2)}\n`, "utf8");
    } catch (error) {
      console.error("[openstudent:report] file write failed", error);
    }
  });

  return {
    ok: true,
    message: "Rahmat. Xabaringizni körib çiqamiz.",
  };
}
