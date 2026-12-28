export interface EvalCase {
  id: string;
  prompt: string;
  expectedContains: string;
}

export async function runEvaluations(_cases: EvalCase[]): Promise<{ passed: number; total: number }> {
  return { passed: 0, total: 0 };
}
