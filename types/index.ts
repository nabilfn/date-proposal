export interface TimelineEvent {
  time: string;
  emoji: string;
  title: string;
}

export interface Memory {
  src: string;
  caption: string;
  date: string;
  rotation: number;
}

export interface AdventureStop {
  emoji: string;
  label: string;
}

export interface DateInfo {
  date: string;
  time: string;
  location: string;
  dressCode: string;
  duration: string;
  note: string;
  /** ISO string used by the countdown */
  target: string;
}

export type ProposalAnswer = "yes" | "think" | null;
