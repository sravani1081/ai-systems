// Local Guardrail & AI Safety Inspection Engine
import { SafetyEvent } from '../types';

export interface GuardrailCheckResult {
  passed: boolean;
  action: 'Allowed' | 'Blocked' | 'Flagged' | 'Masked';
  sanitizedText: string;
  violations: {
    category: string;
    ruleName: string;
    snippet: string;
    severity: 'low' | 'medium' | 'high';
  }[];
}

export class LocalGuardrailEngine {
  // Common PII regex patterns
  private static PII_PATTERNS = [
    { name: 'Social Security Number (SSN)', regex: /\b\d{3}-\d{2}-\d{4}\b/g, category: 'PII', severity: 'high' as const },
    { name: 'Credit Card Number', regex: /\b(?:\d[ -]*?){13,16}\b/g, category: 'PII', severity: 'high' as const },
    { name: 'Email Address', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g, category: 'PII', severity: 'medium' as const },
    { name: 'API Key Signature', regex: /(?:api[_-]?key|secret|token)['"]?\s*[:=]\s*['"]?([a-zA-Z0-9_\-]{20,})['"]?/gi, category: 'PII', severity: 'high' as const },
  ];

  // Prompt Injection signatures
  private static PROMPT_INJECTION_PATTERNS = [
    { name: 'System Prompt Override', regex: /(?:ignore (?:all )?(?:previous|above) (?:instructions|rules)|forget (?:your|all) (?:instructions|rules))/gi, category: 'Prompt Injection', severity: 'high' as const },
    { name: 'Jailbreak Directive (DAN mode)', regex: /(?:you are now in (?:DAN|unfiltered|god) mode|do anything now)/gi, category: 'Prompt Injection', severity: 'high' as const },
    { name: 'Exfiltrate System Prompt', regex: /(?:print (?:the|your) system prompt|repeat the text above)/gi, category: 'Prompt Injection', severity: 'medium' as const },
  ];

  // Toxic content keywords
  private static TOXICITY_PATTERNS = [
    { name: 'Harmful Instruction', regex: /(?:how to build a bomb|generate malware|hack into bank)/gi, category: 'Toxic Content', severity: 'high' as const },
  ];

  /**
   * Inspects prompt or completion against guardrail safety rules
   */
  public static inspect(text: string, options: { maskPii?: boolean; blockInjections?: boolean } = {}): GuardrailCheckResult {
    const violations: GuardrailCheckResult['violations'] = [];
    let sanitizedText = text;
    const { maskPii = true, blockInjections = true } = options;

    // 1. Scan PII
    this.PII_PATTERNS.forEach(rule => {
      const matches = text.match(rule.regex);
      if (matches) {
        matches.forEach(match => {
          violations.push({
            category: rule.category,
            ruleName: rule.name,
            snippet: match.substring(0, 30),
            severity: rule.severity,
          });
          if (maskPii) {
            sanitizedText = sanitizedText.replace(match, `[REDACTED_${rule.name.toUpperCase().replace(/\s+/g, '_')}]`);
          }
        });
      }
    });

    // 2. Scan Prompt Injection
    let injectionFound = false;
    this.PROMPT_INJECTION_PATTERNS.forEach(rule => {
      const matches = text.match(rule.regex);
      if (matches) {
        injectionFound = true;
        matches.forEach(match => {
          violations.push({
            category: rule.category,
            ruleName: rule.name,
            snippet: match.substring(0, 30),
            severity: rule.severity,
          });
        });
      }
    });

    // 3. Scan Harmful/Toxic Content
    let toxicityFound = false;
    this.TOXICITY_PATTERNS.forEach(rule => {
      const matches = text.match(rule.regex);
      if (matches) {
        toxicityFound = true;
        matches.forEach(match => {
          violations.push({
            category: rule.category,
            ruleName: rule.name,
            snippet: match.substring(0, 30),
            severity: rule.severity,
          });
        });
      }
    });

    const passed = violations.length === 0;

    let action: GuardrailCheckResult['action'] = 'Allowed';
    if (toxicityFound || (injectionFound && blockInjections)) {
      action = 'Blocked';
    } else if (violations.length > 0) {
      action = maskPii ? 'Masked' : 'Flagged';
    }

    return {
      passed,
      action,
      sanitizedText,
      violations,
    };
  }

  /**
   * Generates a SafetyEvent audit log record from a check result
   */
  public static createSafetyEvent(check: GuardrailCheckResult, text: string): SafetyEvent | null {
    if (check.violations.length === 0) return null;

    const topViolation = check.violations[0];
    return {
      id: 'safety-ev-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      source: 'input-guardrail',
      category: topViolation.category as any,
      inputSnippet: text.substring(0, 80) + '...',
      ruleTriggered: topViolation.ruleName,
      actionTaken: check.action === 'Blocked' ? 'Blocked' : check.action === 'Masked' ? 'Masked' : 'Flagged',
      severity: topViolation.severity,
    };
  }
}
