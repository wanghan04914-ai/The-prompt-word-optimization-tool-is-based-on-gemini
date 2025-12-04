export enum OptimizationFramework {
  AUTO = "Auto",
  CO_STAR = "CO-STAR",
  BROKE = "BROKE",
  COT = "Chain of Thought (CoT)"
}

export interface OptimizationResponse {
  thought_process: string;
  optimized_prompt: string;
  enhancements: string[];
}

export interface FrameworkOption {
  id: OptimizationFramework;
  label: string;
  description: string;
  icon: string;
}