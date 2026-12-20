import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import type { Grade } from "../src/i18n/types.js";
import { GRADE_THRESHOLDS, grade, gradeMinimum } from "../src/score/index.js";
import { neededGrade, parseThreshold } from "../src/threshold.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(ROOT, "src", "cli.ts");

describe("grades and thresholds", () => {
  test("grade() boundaries are unchanged", () => {
    expect(grade(85)).toBe("A");
    expect(grade(84.99)).toBe("B");
    expect(grade(70)).toBe("B");
    expect(grade(69.99)).toBe("C");
    expect(grade(55)).toBe("C");
    expect(grade(40)).toBe("D");
    expect(grade(39.99)).toBe("F");
  });

  test("gradeMinimum() matches each grade and stays in sync with grade()", () => {
    const grades: [Grade, number][] = [
      ["A", 85],
      ["B", 70],
      ["C", 55],
      ["D", 40],
      ["F", 0],
    ];
    for (const [g, min] of grades) {
      expect(gradeMinimum(g)).toBe(min);
      expect(grade(gradeMinimum(g))).toBe(g);
    }
  });

  test("GRADE_THRESHOLDS is the single source of truth", () => {
    for (const [g, min] of GRADE_THRESHOLDS) {
      expect(gradeMinimum(g)).toBe(min);
      expect(grade(min)).toBe(g);
      expect(grade(min - 0.01)).not.toBe(g);
      expect(neededGrade(min)).toBe(g);
    }
    expect(gradeMinimum("F")).toBe(0);
    expect(grade(0)).toBe("F");
  });
});

describe("parseThreshold", () => {
  test("accepts valid numeric and grade thresholds", () => {
    expect(parseThreshold("70")).toEqual({ ok: true, score: 70 });
    expect(parseThreshold("0")).toEqual({ ok: true, score: 0 });
    expect(parseThreshold("100")).toEqual({ ok: true, score: 100 });
    expect(parseThreshold("69.5")).toEqual({ ok: true, score: 69.5 });
    expect(parseThreshold(" 70 ")).toEqual({ ok: true, score: 70 });
    expect(parseThreshold("B")).toEqual({ ok: true, score: 70, grade: "B" });
    expect(parseThreshold("b")).toEqual({ ok: true, score: 70, grade: "B" });
    expect(parseThreshold("a")).toEqual({ ok: true, score: 85, grade: "A" });
    expect(parseThreshold("f")).toEqual({ ok: true, score: 0, grade: "F" });
  });

  test("rejects invalid, out-of-range, and non-plain numeric inputs", () => {
    const invalid = ["", " ", "abc", "NaN", "Infinity", "-1", "101", "100.1", "70abc", "1e2", "0x10", "G", "E", "AB"];
    for (const input of invalid) {
      expect(parseThreshold(input)).toEqual({ ok: false });
    }
  });
});

describe("CLI --fail-under end-to-end", () => {
  let fixtureDir: string;

  beforeAll(() => {
    fixtureDir = mkdtempSync(path.join(os.tmpdir(), "fsc-fail-under-"));
    mkdirSync(path.join(fixtureDir, "src"), { recursive: true });
    writeFileSync(
      path.join(fixtureDir, "package.json"),
      JSON.stringify({ name: "fixture-app", dependencies: { react: "^19.0.0" } }),
    );
    writeFileSync(
      path.join(fixtureDir, "src", "App.tsx"),
      "export function App() {\n  return <main>Hello</main>;\n}\n",
    );
    writeFileSync(
      path.join(fixtureDir, "src", "Button.tsx"),
      "export function Button({ label }: { label: string }) {\n  return <button>{label}</button>;\n}\n",
    );
  });

  afterAll(() => {
    rmSync(fixtureDir, { recursive: true, force: true });
  });

  function runCli(args: string[]) {
    return spawnSync("node", ["--import", "tsx", CLI, fixtureDir, ...args], {
      cwd: ROOT,
      env: { ...process.env, CI: "1" },
      encoding: "utf8",
    });
  }

  test("exits 0 when --fail-under is met (--fail-under 0)", () => {
    const res = runCli(["--fail-under", "0"]);
    expect(res.status).toBe(0);
    expect(res.stderr.trim()).toBe("");
  }, 15000);

  test("exits 1 and prints final failure line when below threshold (--fail-under 100)", () => {
    const res = runCli(["--fail-under", "100"]);
    expect(res.status).toBe(1);
    const lines = res.stderr.trim().split(/\r?\n/);
    expect(lines.at(-1)).toMatch(/Score \d+ is below the required 100 \(grade [A-F], need A\)\./);
  }, 15000);

  test("exits 2 on invalid --fail-under values", () => {
    for (const bad of ["abc", "150"]) {
      const res = runCli(["--fail-under", bad]);
      expect(res.status).toBe(2);
      expect(res.stderr).toContain("--fail-under");
    }
  }, 15000);

  test("works with --json: exits 1, keeps stdout valid JSON without failure text", () => {
    const res = runCli(["--json", "--fail-under", "100"]);
    expect(res.status).toBe(1);
    const data = JSON.parse(res.stdout) as { scorecard: { overall: number; grade: string } };
    expect(typeof data.scorecard.overall).toBe("number");
    expect(res.stdout).not.toContain("is below the required");
    expect(res.stderr.trim()).toMatch(/^Score \d+ is below the required 100 \(grade [A-F], need A\)\.$/);
  }, 15000);

  test("exits 0 with no --fail-under option (unchanged behaviour)", () => {
    const res = runCli([]);
    expect(res.status).toBe(0);
    expect(res.stderr.trim()).toBe("");
  }, 15000);
});
