import type { Pendulum } from "@/lib/pendulum/engine";

/** Types for the pendulum engine (engine.js is plain JavaScript). */

export interface PendulumColors {
  bg: string;
  ink: string;
  paper: string;
  tile: string;
  bg2: string;
}

export interface PendulumQuestion {
  text: string;
  link?: string;
}

export interface PendulumOptions {
  questions: (string | PendulumQuestion)[];
  answer: string;
  answerLink?: string;
  colors: PendulumColors;
  wipe?: boolean;
  speed?: number;
  tileScale?: number;
  letters?: string;
  logo?: string;
  uppercase?: boolean;
}

export type { Pendulum };

export function createPendulum(element: HTMLElement, options?: Partial<PendulumOptions>): Pendulum;
