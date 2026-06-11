import type { Discipline, Student } from "../store/types";
import { clamp } from "./format";

export interface SimConfig {
  /** Disciplines added/removed vs. the standard load of 4 per semester */
  extraDisciplines: number;
  /** Summer/intensive courses enabled */
  summerCourses: boolean;
  /** Number of disciplines locked (trancamentos) */
  lockedDisciplines: number;
  /** Target average grade for upcoming disciplines */
  targetGrade: number;
  /** Credits recognized from a previous course (troca de curso) */
  transferCredits: number;
}

export interface SimResult {
  remainingCredits: number;
  effectiveLoad: number;
  baselineSemesters: number;
  projectedSemesters: number;
  deltaSemesters: number;
  graduationDate: string;
  baselineGraduationDate: string;
  projectedCra: number;
  craDelta: number;
  conclusionProbability: number;
  workload: { level: "Leve" | "Equilibrada" | "Elevada" | "Crítica"; index: number };
  headline: string;
}

export const STANDARD_LOAD = 18; // credits/semester
const CREDITS_PER_DISCIPLINE = 5;
const MONTHS_PER_SEMESTER = 6;

export const defaultConfig: SimConfig = {
  extraDisciplines: 0,
  summerCourses: false,
  lockedDisciplines: 0,
  targetGrade: 8.5,
  transferCredits: 0,
};

export interface SimPreset {
  id: string;
  label: string;
  description: string;
  config: SimConfig;
}

export const presets: SimPreset[] = [
  {
    id: "balanced",
    label: "Ritmo equilibrado",
    description: "Mantém a carga padrão priorizando bom rendimento.",
    config: { ...defaultConfig },
  },
  {
    id: "accelerate",
    label: "Antecipar formação",
    description: "Adiciona disciplinas e cursos de férias para concluir antes.",
    config: { extraDisciplines: 2, summerCourses: true, lockedDisciplines: 0, targetGrade: 8, transferCredits: 0 },
  },
  {
    id: "lighten",
    label: "Aliviar a carga",
    description: "Tranca disciplinas para reduzir o estresse acadêmico.",
    config: { extraDisciplines: -1, summerCourses: false, lockedDisciplines: 1, targetGrade: 8.8, transferCredits: 0 },
  },
  {
    id: "transfer",
    label: "Troca de curso",
    description: "Aproveita créditos de um curso anterior.",
    config: { extraDisciplines: 0, summerCourses: false, lockedDisciplines: 0, targetGrade: 8.5, transferCredits: 48 },
  },
];

function addMonths(months: number): string {
  const d = new Date();
  d.setMonth(d.getMonth() + Math.round(months));
  return d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
}

export function simulate(
  student: Student,
  _disciplines: Discipline[],
  config: SimConfig,
): SimResult {
  const remainingTotal = Math.max(0, student.totalCredits - student.credits);
  const remainingCredits = Math.max(0, remainingTotal - config.transferCredits);

  let load = STANDARD_LOAD + config.extraDisciplines * CREDITS_PER_DISCIPLINE;
  if (config.summerCourses) load += 3;
  load = clamp(load, 8, 34);

  const baselineSemesters = Math.max(
    1,
    Math.ceil(remainingTotal / STANDARD_LOAD),
  );
  const projectedSemesters =
    Math.max(1, Math.ceil(remainingCredits / load)) +
    config.lockedDisciplines * 0.5;

  const deltaSemesters = baselineSemesters - projectedSemesters;

  // CRA projection — blend current CRA with the achievable target grade.
  const overloadPenalty = Math.max(0, load - 22) * 0.15;
  const effectiveTarget = clamp(config.targetGrade - overloadPenalty, 0, 10);
  const projectedCra =
    student.credits + remainingCredits === 0
      ? student.cra
      : (student.cra * student.credits + effectiveTarget * remainingCredits) /
        (student.credits + remainingCredits);
  const craDelta = projectedCra - student.cra;

  // Conclusion probability
  let probability = 92;
  probability -= Math.max(0, load - 22) * 2.4;
  probability -= config.lockedDisciplines * 5;
  probability += (config.targetGrade - 8) * 2;
  if (config.summerCourses) probability -= 3;
  probability = clamp(Math.round(probability), 42, 99);

  // Workload classification
  const index = clamp(Math.round((load / 28) * 100), 0, 120);
  let level: SimResult["workload"]["level"];
  if (load <= 14) level = "Leve";
  else if (load <= 22) level = "Equilibrada";
  else if (load <= 28) level = "Elevada";
  else level = "Crítica";

  let headline: string;
  if (deltaSemesters >= 1) {
    headline = `Você pode concluir o curso ${deltaSemesters % 1 === 0 ? deltaSemesters : deltaSemesters.toFixed(1)} semestre(s) antes.`;
  } else if (deltaSemesters <= -1) {
    headline = `Esse cenário adia a formação em ${Math.abs(deltaSemesters).toFixed(deltaSemesters % 1 === 0 ? 0 : 1)} semestre(s).`;
  } else {
    headline = "Cenário mantém o tempo de formação previsto.";
  }

  return {
    remainingCredits,
    effectiveLoad: load,
    baselineSemesters,
    projectedSemesters,
    deltaSemesters,
    graduationDate: addMonths(projectedSemesters * MONTHS_PER_SEMESTER),
    baselineGraduationDate: addMonths(baselineSemesters * MONTHS_PER_SEMESTER),
    projectedCra: Number(projectedCra.toFixed(2)),
    craDelta: Number(craDelta.toFixed(2)),
    conclusionProbability: probability,
    workload: { level, index },
    headline,
  };
}
