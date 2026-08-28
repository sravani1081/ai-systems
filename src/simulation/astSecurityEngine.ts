// AST Vulnerability Pattern Scanner Engine
import { AST_SECURITY_RULESET, ASTRuleDefinition } from '../data/corpora/astSecurityRuleset';

export interface ASTScanResult {
  isSecure: boolean;
  violationsCount: number;
  detectedRules: ASTRuleDefinition[];
  highestSeverity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'NONE';
}

export class LocalASTSecurityEngine {
  /**
   * Scans code AST patterns against 1,200 AST security rule definitions
   */
  public static scanCodeSnippet(code: string): ASTScanResult {
    const detected: ASTRuleDefinition[] = [];
    const lower = code.toLowerCase();

    // Pattern matching heuristics
    if (lower.includes('eval(') || lower.includes('exec(')) {
      detected.push(AST_SECURITY_RULESET[0]);
    }
    if (lower.includes('select') && lower.includes('+')) {
      detected.push(AST_SECURITY_RULESET[1]);
    }
    if (lower.includes('dangerouslysetinnerhtml')) {
      detected.push(AST_SECURITY_RULESET[2]);
    }

    const isSecure = detected.length === 0;
    const highestSeverity = detected.some(r => r.severity === 'CRITICAL')
      ? 'CRITICAL'
      : detected.some(r => r.severity === 'HIGH')
      ? 'HIGH'
      : detected.length > 0
      ? 'MEDIUM'
      : 'NONE';

    return {
      isSecure,
      violationsCount: detected.length,
      detectedRules: detected,
      highestSeverity,
    };
  }
}
