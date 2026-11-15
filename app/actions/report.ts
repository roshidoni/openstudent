"use server";

import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { headers } from "next/headers";
import {
  parseReportFields,
  validateReport,
  type ReportState,
} from "@/lib/report";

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
    typeof formData.get("path") === "string"
      ? formData.get("path")?.toString()
      : "";

  const report = {
    page: result.fields.page,
    path: pathHint || undefined,
    issue: result.fields.issue,
    source: result.fields.source || undefined,
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.REPORT_WEBHOOK_URL;
  try {
    if (webhook) {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) {
        throw new Error(`Webhook returned HTTP ${response.status}`);
      }
    } else {
      const dir = path.join(process.cwd(), "data", "reports");
      await fs.mkdir(dir, { recursive: true });
      const file = path.join(dir, `${Date.now()}-${randomUUID()}.json`);
      await fs.writeFile(file, `${JSON.stringify(report, null, 2)}\n`, {
        encoding: "utf8",
        flag: "wx",
      });
    }
  } catch {
    // Keep report text and webhook credentials out of server logs.
    console.error(
      `[openstudent:report] ${webhook ? "webhook delivery" : "local storage"} failed`,
    );
    return {
      ok: false,
      message:
        "Xabar yuborilmadi. Keyinroq qayta urinib köring. Matningiz şu sahifada saqlanib turadi.",
    };
  }

  return {
    ok: true,
    message: "Rahmat. Xabaringizni körib çiqamiz.",
  };
}
