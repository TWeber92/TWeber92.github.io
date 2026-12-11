import { TerminalException } from "../weber-profile-exception/WeberProfileError.js";

const JSON_LITERAL_RE = /^(true|false|null|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)$/;

export class ProjectFormValidator {
  static normalizeRelaxedJson(rawText) {
    const trimmed = rawText.trim();

    if (
      !trimmed.startsWith("{") ||
      !trimmed.endsWith("}") ||
      !trimmed.includes(":")
    ) {
      return {
        ok: false,
        reason: "Expected a top-level object with key: value pairs.",
      };
    }

    // 1. Quote unquoted object keys (skip keys already in "..." or '...')
    let normalized = trimmed.replace(
      /(^|[{,\s])([A-Za-z_$][\w$-]*)\s*:/g,
      '$1"$2":',
    );

    // 2. Convert single-quoted strings to double-quoted strings (basic handling)
    normalized = normalized.replace(
      /:\s*'([^'\\]*(?:\\.[^'\\]*)*)'/g,
      (_, val) => `: ${JSON.stringify(val)}`,
    );

    // 3. Quote unquoted scalar values up to , } or ] (preserving booleans, null, and numbers)
    normalized = normalized.replace(
      /:\s*([^,\}\]\s][^,\}\]]*?)\s*(?=[,}\]])/g,
      (_, rawVal) => {
        const value = rawVal.trim();
        if (
          value.startsWith('"') ||
          value.startsWith("{") ||
          value.startsWith("[") ||
          JSON_LITERAL_RE.test(value)
        ) {
          return `: ${value}`;
        }
        return `: ${JSON.stringify(value)}`;
      },
    );

    // 4. Remove trailing commas before } or ]
    normalized = normalized.replace(/,\s*([}\]])/g, "$1");

    try {
      const parsed = JSON.parse(normalized);
      if (
        typeof parsed !== "object" ||
        parsed === null ||
        Array.isArray(parsed)
      ) {
        return {
          ok: false,
          reason: "Top-level payload must be a JSON object.",
        };
      }
      return {
        ok: true,
        parsed,
        formatted: JSON.stringify(parsed, null, 2),
      };
    } catch (err) {
      return { ok: false, reason: err.message };
    }
  }

  static validateFormPayload(text, terminal) {
    if (typeof text !== "string" || !text.trim()) {
      return new TerminalException(
        'Payload cannot be empty. Expected an object like { "email": "user@example.com" }.',
        text,
        terminal,
        400,
      );
    }

    const result = this.normalizeRelaxedJson(text);
    if (!result.ok) {
      return new TerminalException(
        `Invalid payload format (${result.reason}). Use valid object/JSON syntax, e.g., { "id": 1 }`,
        text,
        terminal,
        400,
      );
    }

    return {
      success: true,
      parsed: result.parsed,
      formatted: result.formatted,
    };
  }
}
