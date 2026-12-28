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

async function postJson(url: string, payload: object) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Delivery returned HTTP ${response.status}`);
  return response;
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
      message: "Belgilangan maydonlarni tekşiring.",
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

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const webhook = process.env.REPORT_WEBHOOK_URL?.trim();
  const destination =
    token || chatId ? "Telegram" : webhook ? "webhook" : "local storage";
  try {
    if (destination === "Telegram") {
      if (!token || !chatId) throw new Error("Incomplete Telegram configuration");

      // The hidden path is client-supplied. Keep the whole message under 4096 characters.
      const text = [
        `OpenStudent · ${report.page}`,
        report.path?.slice(0, 1000),
        `\n${report.issue}`,
        report.source && `\nManba: ${report.source}`,
      ]
        .filter(Boolean)
        .join("\n");

      const response = await postJson(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          chat_id: chatId,
          text,
          link_preview_options: { is_disabled: true },
        },
      );
      if ((await response.json()).ok !== true) {
        throw new Error("Telegram delivery failed");
      }
    } else if (webhook) {
      await postJson(webhook, report);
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
    // Keep report text and credentials out of server logs.
    console.error(`[openstudent:report] ${destination} failed`);
    return {
      ok: false,
      message:
        "Xabaringiz yuborilmadi. Yozganlaringiz öçmadi. Keyinroq qayta urinib köring.",
    };
  }

  return {
    ok: true,
    message: "Rahmat. Xabaringizni körib çiqamiz.",
  };
}
