// server/governance/executiveController.ts
import { Request, Response, NextFunction } from "express";

/**
 * Executive Governance Layer
 * ROLE: Enforces strict adherence to Canadian AI Framework (C-27/PIPEDA).
 * MANDATE: Proactive security audit, PII masking, and human-in-the-loop oversight.
 */

export class ExecutiveGovernance {
    // Proactive PII Sanitization across request bodies
    public static sanitize(data: any): any {
        if (!data || typeof data !== 'object') return data;
        
        const sensitiveFields = ['email', 'phone', 'address', 'sin', 'creditCard'];
        const sanitized = Array.isArray(data) ? [...data] : { ...data };

        for (const key in sanitized) {
            if (sensitiveFields.includes(key)) {
                sanitized[key] = "[MASKED_COMPLIANT]";
            } else if (typeof sanitized[key] === 'object') {
                sanitized[key] = ExecutiveGovernance.sanitize(sanitized[key]);
            }
        }
        return sanitized;
    }

    // C-27 / PIPEDA Compliance Auditor & Gatekeeper
    public static auditRequest(req: Request, res: Response, next: NextFunction) {
        // 0. Sovereign Compliance Layer: Canadian Geo-Audit
        const countryCode = req.headers['x-geoip-country'] || req.headers['cf-ipcountry'];
        if (countryCode && countryCode !== 'CA') {
            console.error("[SOVEREIGN_COMPLIANCE]: HARD LOCKOUT - Unauthorized territory access:", req.originalUrl, "Detected Origin:", countryCode);
            // Administrative Alert Trigger would be added here
            return res.status(403).json({
                error: "Sovereign Compliance Layer: Access restricted to Canadian territory only.",
                code: "GEO_LOCATION_RESTRICTED_HARD_LOCKOUT"
            });
        }

        // 1. Audit Logging (PII-free)
        const auditLog = {
            timestamp: new Date().toISOString(),
            method: req.method,
            path: req.originalUrl,
            user_id: req.headers['x-user-id'] || 'anonymous',
            payload_meta: { body_size: JSON.stringify(req.body).length }
        };
        console.log(`[EXECUTIVE_GOVERNANCE_AUDIT]:`, JSON.stringify(auditLog));
        
        // 2. Proactive Masking
        if (req.body) {
            req.body = ExecutiveGovernance.sanitize(req.body);
        }

        // 3. Human-in-the-loop gate for critical operations
        if (req.method === 'POST' && req.body?.critical_op === true) {
            console.warn("[EXECUTIVE_GOVERNANCE]: Human oversight required for critical operation:", req.originalUrl);
            return res.status(403).json({ 
                error: "Compliance violation: Human oversight required for authorized operation.",
                code: "C27_HUMAN_OVERSIGHT_REQUIRED"
            });
        }
        
        next();
    }
}
