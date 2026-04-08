import { useState, useEffect, useRef } from "react";

// ─── REAL DATA FROM SYSCON_ISSUE_TRACKER.xlsx ────────────────────────────────
const FINDINGS = [
  {
    id: "AUD 001", unit: "Corporate Comm", risk: "HIGH", status: "Overdue",
    title: "Two (2) instances where BVN linked to newly opened accounts were invalid. i.e., phone numbers were used as BVN.",
    rootCause: "PROCESS GAP",
    action: "Review all accounts, apply PND, correct BVNs via NIBSS, embed validation checkpoint",
    owner: "Ade", staffId: "2065", ownerEmail: "Ade.ife@gtbank.com",
    manager: "Kelani", managerEmail: "Kelani.Adebayo@gtbank.com",
    dueDate: "2026-03-02", updated: "2026-03-02", evidence: "NO", verifiedBy: "Faith", repeat: true, daysOpen: 37
  },
  {
    id: "AUD 002", unit: "Corporate Comm", risk: "LOW", status: "Overdue",
    title: "Four (4) instances where interest rates running on fixed deposits were higher than the rate stipulated on the approved rate guide.",
    rootCause: "SYSTEM ISSUE",
    action: "Investigate system override, reverse excess interest, configure hard rate cap in system",
    owner: "Ade", staffId: "2065", ownerEmail: "Ade.ife@gtbank.com",
    manager: "Kelani", managerEmail: "Kelani.Adebayo@gtbank.com",
    dueDate: "2026-03-03", updated: "2026-03-03", evidence: "NO", verifiedBy: "Mercy", repeat: true, daysOpen: 36
  },
  {
    id: "AUD 005", unit: "Corporate Comm", risk: "MEDIUM", status: "In Progress",
    title: "Appropriate charges were not taken on some processed Standing Instructions.",
    rootCause: "HUMAN ERROR",
    action: "Identify and recover all uncollected charges, introduce pre-processing checklist with supervisor sign-off",
    owner: "Ade", staffId: "2065", ownerEmail: "Ade.ife@gtbank.com",
    manager: "Kelani", managerEmail: "Kelani.Adebayo@gtbank.com",
    dueDate: "2026-03-06", updated: "2026-03-06", evidence: "NO", verifiedBy: "Mercy", repeat: false, daysOpen: 33
  },
  {
    id: "AUD 014", unit: "DOMOPS", risk: "HIGH", status: "In Progress",
    title: "Incorrect and inconsistent depreciation calculations were noted across various asset categories, including Equipment, Computer Software, and Leasehold Improvements.",
    rootCause: "HUMAN ERROR",
    action: "Reconcile all depreciation calculations, correct fixed asset register, institute second-level review before posting",
    owner: "Damilare", staffId: "1346", ownerEmail: "Damilare.Fadipe@gtbank.com",
    manager: "Victor", managerEmail: "Victor.Oseha@gtbank.com",
    dueDate: "2026-03-18", updated: "2026-03-18", evidence: "NO", verifiedBy: "Mercy", repeat: true, daysOpen: 21
  },
  {
    id: "AUD 017", unit: "DOMOPS", risk: "MEDIUM", status: "Closed",
    title: "VAT remitted (₦630,105,019.67) differed from the amount captured on the consolidated VAT returns schedule (₦535,609,674.07) for January 2025.",
    rootCause: "COMPLIANCE ISSUE",
    action: "Reconcile ₦94.5m VAT variance, remit any additional liability, institute monthly 3-way VAT reconciliation",
    owner: "Damilare", staffId: "1346", ownerEmail: "Damilare.Fadipe@gtbank.com",
    manager: "Victor", managerEmail: "Victor.Oseha@gtbank.com",
    dueDate: "2026-03-23", updated: "2026-03-23", evidence: "VAT_Reconciliation_Report.pdf", verifiedBy: "Mercy", repeat: true, daysOpen: 16
  },
  {
    id: "AUD 018", unit: "DOMOPS", risk: "LOW", status: "Closed",
    title: "The Unit does not submit information using VAT Form 002A as part of the returns rendered for Withholding VAT.",
    rootCause: "COMPLIANCE ISSUE",
    action: "File all outstanding VAT Form 002A, incorporate into monthly filing checklist going forward",
    owner: "Damilare", staffId: "1346", ownerEmail: "Damilare.Fadipe@gtbank.com",
    manager: "Victor", managerEmail: "Victor.Oseha@gtbank.com",
    dueDate: "2026-03-24", updated: "2026-03-24", evidence: "VAT_Form002A_Submission.pdf", verifiedBy: "Mercy", repeat: false, daysOpen: 15
  },
  {
    id: "AUD 059", unit: "Trading & Sales", risk: "HIGH", status: "Verified",
    title: "A transaction on Finacle Treasury was initiated and approved by the same dealer. A Treasury Bill trade valued at ₦3.5 billion was recorded and approved by the same individual.",
    rootCause: "SYSTEM ISSUE",
    action: "Reconfigure Finacle Treasury to enforce hard SOD block on self-approval, review all period trades",
    owner: "Isreal", staffId: "4565", ownerEmail: "Isreal.Kowobari@gtbank.com",
    manager: "Chioma", managerEmail: "Chioma.Udu@gtbank.com",
    dueDate: "2026-04-09", updated: "2026-04-09", evidence: "Finacle_SOD_Config.pdf", verifiedBy: "Faith", repeat: true, daysOpen: 0
  },
  {
    id: "AUD 060", unit: "Trading & Sales", risk: "LOW", status: "Verified",
    title: "A trade which was above the dealer limit was consummated with Keystone Bank without the requisite approval in place on Finacle Treasury.",
    rootCause: "SYSTEM ISSUE",
    action: "Ratify or unwind Keystone trade, configure system hard block on limit breaches, review all period trades",
    owner: "Isreal", staffId: "4565", ownerEmail: "Isreal.Kowobari@gtbank.com",
    manager: "Chioma", managerEmail: "Chioma.Udu@gtbank.com",
    dueDate: "2026-04-10", updated: "2026-04-10", evidence: "Keystone_Trade_Ratification.pdf", verifiedBy: "Faith", repeat: true, daysOpen: 0
  },
  {
    id: "AUD 062", unit: "Trading & Sales", risk: "MEDIUM", status: "Evidence Submitted",
    title: "Details of Interbank FX trades conducted with counterparties were wrongly captured on the monthly blotters when compared with the details entered on Finacle Treasury Application.",
    rootCause: "HUMAN ERROR",
    action: "Reconcile all blotters vs Finacle, correct errors, institute mandatory daily end-of-day reconciliation",
    owner: "Isreal", staffId: "4565", ownerEmail: "Isreal.Kowobari@gtbank.com",
    manager: "Chioma", managerEmail: "Chioma.Udu@gtbank.com",
    dueDate: "2026-04-14", updated: "2026-04-14", evidence: "FX_Blotter_Reconciliation.xlsx", verifiedBy: "", repeat: true, daysOpen: 5
  },
  {
    id: "AUD 065", unit: "ALM", risk: "MEDIUM", status: "Evidence Submitted",
    title: "A concessionary rate applied on a customer's account was lower than the rate approved by Management.",
    rootCause: "HUMAN ERROR",
    action: "Correct rate to approved level, quantify income loss, establish rate approval workflow",
    owner: "Peace", staffId: "5244", ownerEmail: "Peace.Igbinosa@gtbank.com",
    manager: "Joseph", managerEmail: "Joseph.Akinwunmi@gtbank.com",
    dueDate: "2026-04-16", updated: "2026-04-16", evidence: "Rate_Correction_Evidence.pdf", verifiedBy: "", repeat: true, daysOpen: 7
  },
  {
    id: "AUD 069", unit: "ALM", risk: "HIGH", status: "In Progress",
    title: "A fixed term placement with Citibank was recorded as CITI LONDON in Finacle Treasury. However, the same placement was listed as CITI NEW YORK on the Placement blotter.",
    rootCause: "HUMAN ERROR",
    action: "Confirm correct Citi entity via SWIFT, correct system record, mandate booking entity field on all placements",
    owner: "Peace", staffId: "5244", ownerEmail: "Peace.Igbinosa@gtbank.com",
    manager: "Joseph", managerEmail: "Joseph.Akinwunmi@gtbank.com",
    dueDate: "2026-04-22", updated: "2026-04-22", evidence: "NO", verifiedBy: "", repeat: true, daysOpen: 13
  },
  {
    id: "AUD 071", unit: "ALM", risk: "HIGH", status: "In Progress",
    title: "A CAMF rate of ₦0.95 per mille was incorrectly applied on GTBusiness accounts for turnover within the ₦20 million threshold.",
    rootCause: "HUMAN ERROR",
    action: "Identify all affected accounts, reverse overcharges, update system CAMF parameters, notify customers",
    owner: "Peace", staffId: "5244", ownerEmail: "Peace.Igbinosa@gtbank.com",
    manager: "Joseph", managerEmail: "Joseph.Akinwunmi@gtbank.com",
    dueDate: "2026-04-23", updated: "2026-04-23", evidence: "NO", verifiedBy: "", repeat: true, daysOpen: 14
  },
];

const STATUS_CFG = {
  "Raised":             { color: "#3B82F6", bg: "#EFF6FF", dark: "#1D4ED8" },
  "In Progress":        { color: "#F59E0B", bg: "#FFFBEB", dark: "#B45309" },
  "Evidence Submitted": { color: "#8B5CF6", bg: "#F5F3FF", dark: "#6D28D9" },
  "Verified":           { color: "#06B6D4", bg: "#ECFEFF", dark: "#0E7490" },
  "Overdue":            { color: "#EF4444", bg: "#FEF2F2", dark: "#B91C1C" },
  "Closed":             { color: "#10B981", bg: "#ECFDF5", dark: "#065F46" },
};
const RISK_CFG = {
  "HIGH":   { color: "#EF4444", bg: "#FEF2F2" },
  "MEDIUM": { color: "#F59E0B", bg: "#FFFBEB" },
  "LOW":    { color: "#10B981", bg: "#ECFDF5" },
};

// ─── EMAIL TEMPLATES ─────────────────────────────────────────────────────────
function buildEmail(type, finding) {
  const templates = {
    new_finding: {
      to: finding.ownerEmail,
      cc: finding.managerEmail,
      subject: `New Audit Finding Assigned — ${finding.id} | Action Required by ${finding.dueDate}`,
      preview: "A new audit finding has been raised and assigned to you for remediation...",
      body: `Dear ${finding.owner},\n\nA new audit finding has been raised and assigned to you for remediation. Please review the details below and begin working on the agreed action immediately.\n\nFinding ID: ${finding.id}\nTitle: ${finding.title}\nDivision: ${finding.unit}\nRisk Rating: ${finding.risk}\nDue Date: ${finding.dueDate}\n\nAgreed Action Required:\n${finding.action}\n\nYou are required to update the status in the Audit Issue Tracker as you make progress, and submit closure evidence by the due date above.\n\nFailure to act by the due date will result in automatic escalation to your line manager (${finding.manager}).\n\nSYSCON Internal Audit Team`,
      icon: "📋", color: "#3B82F6"
    },
    weekly_reminder: {
      to: finding.ownerEmail,
      cc: "",
      subject: `⏰ Weekly Reminder — Audit Finding ${finding.id} | Due: ${finding.dueDate}`,
      preview: "This is your weekly reminder that an audit finding is assigned to you...",
      body: `Dear ${finding.owner},\n\nThis is your weekly reminder that the following audit finding is assigned to you and requires your attention.\n\nFinding ID: ${finding.id}\nTitle: ${finding.title}\nRisk Rating: ${finding.risk}\nDue Date: ${finding.dueDate}\nCurrent Status: ${finding.status}\n\nPlease log into the Audit Issue Tracker and update your progress or submit closure evidence by the due date.\n\nIf you have already taken action, please update the status in the system so the audit team can verify.\n\nSYSCON Internal Audit Team\n\n[This is an automated reminder sent every Monday at 8:00 AM]`,
      icon: "⏰", color: "#F59E0B"
    },
    escalation: {
      to: finding.managerEmail,
      cc: finding.ownerEmail + ", audit@syscon.com",
      subject: `🚨 ESCALATION — Overdue Audit Finding ${finding.id} | ${finding.owner} | ${finding.daysOpen} Days Overdue`,
      preview: "This finding has passed its due date with no action recorded...",
      body: `Dear ${finding.manager},\n\nThis message is to formally notify you that the following audit finding assigned to your direct report has passed its due date with no action recorded in the system.\n\nFinding ID: ${finding.id}\nTitle: ${finding.title}\nRisk Rating: ${finding.risk}\nAction Owner: ${finding.owner} (Staff ID: ${finding.staffId})\nOriginal Due Date: ${finding.dueDate}\nDays Overdue: ${finding.daysOpen} days\n\nPlease follow up with ${finding.owner} immediately and ensure the Audit Issue Tracker is updated with progress or closure evidence.\n\nContinued non-response within 14 days will trigger a further escalation to the Divisional Head.\n\nSYSCON Internal Audit Team\n\n[This is an automated escalation triggered by Power Automate]`,
      icon: "🚨", color: "#EF4444"
    },
    evidence_submitted: {
      to: "audit@syscon.com",
      cc: finding.ownerEmail,
      subject: `📎 Verification Required — Evidence Submitted for ${finding.id}`,
      preview: "An action owner has submitted closure evidence and is requesting verification...",
      body: `Dear Audit Team,\n\n${finding.owner} has submitted closure evidence for the following finding and is requesting verification:\n\nFinding ID: ${finding.id}\nTitle: ${finding.title}\nDivision: ${finding.unit}\nRisk Rating: ${finding.risk}\nEvidence File: ${finding.evidence !== "NO" ? finding.evidence : "Attached in SharePoint"}\n\nPlease review the evidence in the Audit Issue Tracker and update the status to Verified — or return it with comments — within 5 working days.\n\nDirect link to finding: [SharePoint — Audit Issue Register]\n\nSYSCON Internal Audit Team\n\n[This is an automated notification triggered when status changes to Evidence Submitted]`,
      icon: "📎", color: "#8B5CF6"
    },
    closure_confirmed: {
      to: finding.ownerEmail,
      cc: finding.managerEmail,
      subject: `✅ CLOSED — Audit Finding ${finding.id} | ${finding.title.slice(0, 50)}...`,
      preview: "This is your formal closure confirmation for the audit finding assigned to you...",
      body: `Dear ${finding.owner},\n\nThis is to formally confirm that the following audit finding has been reviewed by the Internal Audit team and is now marked as CLOSED.\n\nFinding ID: ${finding.id}\nTitle: ${finding.title}\nDivision: ${finding.unit}\nOriginal Due Date: ${finding.dueDate}\nDate Closed: ${new Date().toISOString().slice(0, 10)}\nVerified by: SYSCON Internal Audit\n\nThank you for your cooperation in remediating this finding. Please retain this email as your formal closure confirmation.\n\nNote: If this finding recurs in a future audit cycle, it will be flagged as a Repeat Finding.\n\nSYSCON Internal Audit Team\n\n[This is an automated confirmation triggered when status changes to Closed]`,
      icon: "✅", color: "#10B981"
    },
  };
  return templates[type];
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
function Badge({ label, type }) {
  const cfg = type === "risk" ? RISK_CFG[label] : STATUS_CFG[label];
  if (!cfg) return null;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 99, background: cfg.bg, color: cfg.color, fontSize: 11, fontWeight: 700, letterSpacing: 0.3, border: `1px solid ${cfg.color}33`, whiteSpace: "nowrap" }}>
      {type === "status" && <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.color, display: "inline-block", flexShrink: 0 }} />}
      {label}
    </span>
  );
}

function EmailToast({ email, onClose }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
    const t = setTimeout(() => { setVisible(false); setTimeout(onClose, 400); }, 6000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{ position: "fixed", top: 20, right: 20, width: 380, background: "#fff", borderRadius: 14, boxShadow: "0 8px 40px rgba(0,0,0,0.18)", zIndex: 9999, overflow: "hidden", transform: visible ? "translateX(0)" : "translateX(420px)", transition: "transform 0.4s cubic-bezier(.22,1,.36,1)" }}>
      <div style={{ background: email.color, padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 20 }}>{email.icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ color: "#fff", fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>AUTOMATED EMAIL SENT</div>
          <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 10, marginTop: 1 }}>Power Automate Flow triggered</div>
        </div>
        <button onClick={() => { setVisible(false); setTimeout(onClose, 400); }} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 16 }}>✕</button>
      </div>
      <div style={{ padding: "12px 16px" }}>
        <div style={{ fontSize: 11, color: "#64748B", marginBottom: 4 }}>
          <span style={{ fontWeight: 700 }}>To:</span> {email.to}
        </div>
        {email.cc && <div style={{ fontSize: 11, color: "#64748B", marginBottom: 4 }}><span style={{ fontWeight: 700 }}>CC:</span> {email.cc}</div>}
        <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A", marginBottom: 6, lineHeight: 1.3 }}>{email.subject}</div>
        <div style={{ fontSize: 11, color: "#64748B", fontStyle: "italic" }}>{email.preview}</div>
      </div>
      <div style={{ height: 3, background: "#F1F5F9" }}>
        <div style={{ height: "100%", background: email.color, animation: "shrink 6s linear forwards" }} />
      </div>
      <style>{`@keyframes shrink { from { width: 100% } to { width: 0% } }`}</style>
    </div>
  );
}

function EmailInbox({ log }) {
  const [expanded, setExpanded] = useState(null);
  if (log.length === 0) return (
    <div style={{ textAlign: "center", padding: "48px 24px", color: "#94A3B8" }}>
      <div style={{ fontSize: 36, marginBottom: 8 }}>📭</div>
      <div style={{ fontSize: 13, fontWeight: 600 }}>No automated emails yet</div>
      <div style={{ fontSize: 12, marginTop: 4 }}>Update a finding status to trigger an email flow</div>
    </div>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {[...log].reverse().map((entry, i) => (
        <div key={i} onClick={() => setExpanded(expanded === i ? null : i)}
          style={{ background: "#fff", borderRadius: 10, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", cursor: "pointer", border: `1px solid ${expanded === i ? entry.email.color + "44" : "#F1F5F9"}`, transition: "border 0.2s" }}>
          <div style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: entry.email.color + "18", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
              {entry.email.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{entry.email.subject}</div>
              <div style={{ fontSize: 11, color: "#64748B", marginTop: 2 }}>
                <span style={{ fontWeight: 600 }}>To:</span> {entry.email.to} · {entry.timestamp}
              </div>
            </div>
            <div style={{ fontSize: 18, color: "#94A3B8", flexShrink: 0 }}>{expanded === i ? "▲" : "▼"}</div>
          </div>
          {expanded === i && (
            <div style={{ padding: "0 16px 16px", borderTop: "1px solid #F1F5F9" }}>
              <div style={{ background: "#F8FAFC", borderRadius: 8, padding: 14, marginTop: 12 }}>
                <div style={{ fontSize: 11, color: "#64748B", marginBottom: 3 }}><span style={{ fontWeight: 700 }}>To:</span> {entry.email.to}</div>
                {entry.email.cc && <div style={{ fontSize: 11, color: "#64748B", marginBottom: 8 }}><span style={{ fontWeight: 700 }}>CC:</span> {entry.email.cc}</div>}
                <pre style={{ fontSize: 11.5, color: "#334155", whiteSpace: "pre-wrap", fontFamily: "Calibri, sans-serif", lineHeight: 1.7, margin: 0 }}>{entry.email.body}</pre>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function DetailPanel({ finding, onClose, onStatusChange }) {
  const [newStatus, setNewStatus] = useState(finding.status);
  const [comment, setComment] = useState("");
  const [saved, setSaved] = useState(false);

  const statusFlow = ["Raised", "In Progress", "Evidence Submitted", "Verified", "Closed"];
  const currentIdx = statusFlow.indexOf(finding.status === "Overdue" ? "In Progress" : finding.status);

  const handleSave = () => {
    if (newStatus === finding.status) return;
    onStatusChange(finding.id, newStatus, comment);
    setSaved(true);
    setTimeout(() => { setSaved(false); setComment(""); }, 2000);
  };

  return (
    <div style={{ position: "fixed", top: 0, right: 0, bottom: 0, width: 480, background: "#fff", boxShadow: "-4px 0 40px rgba(0,0,0,0.14)", zIndex: 200, overflowY: "auto", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#0D1B3E", padding: "20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{finding.id} · {finding.unit}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginTop: 5, lineHeight: 1.4 }}>{finding.title}</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", fontSize: 16, cursor: "pointer", padding: "6px 10px", borderRadius: 6, marginLeft: 12, flexShrink: 0 }}>✕</button>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
          <Badge label={finding.risk} type="risk" />
          <Badge label={finding.status} type="status" />
          {finding.repeat && <span style={{ fontSize: 10, background: "#7F1D1D", color: "#FCA5A5", border: "1px solid #991B1B", borderRadius: 99, padding: "3px 10px", fontWeight: 700 }}>REPEAT FINDING</span>}
        </div>
      </div>

      <div style={{ padding: 22, flex: 1 }}>
        {/* Meta grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
          {[
            { l: "Owner", v: `${finding.owner} (${finding.staffId})` },
            { l: "Line Manager", v: finding.manager },
            { l: "Owner Email", v: finding.ownerEmail },
            { l: "Manager Email", v: finding.managerEmail },
            { l: "Due Date", v: finding.dueDate },
            { l: "Days Open", v: `${finding.daysOpen} days` },
            { l: "Root Cause", v: finding.rootCause },
            { l: "Verified By", v: finding.verifiedBy || "Pending" },
          ].map(({ l, v }) => (
            <div key={l} style={{ background: "#F8FAFC", borderRadius: 8, padding: "9px 12px" }}>
              <div style={{ fontSize: 9, color: "#94A3B8", fontWeight: 700, letterSpacing: 0.8, textTransform: "uppercase" }}>{l}</div>
              <div style={{ fontSize: 12, color: "#0F172A", fontWeight: 600, marginTop: 2, wordBreak: "break-all" }}>{v}</div>
            </div>
          ))}
        </div>

        {/* Agreed action */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 6 }}>Agreed Management Action</div>
          <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 8, padding: "10px 12px", fontSize: 12, color: "#334155", lineHeight: 1.65 }}>{finding.action}</div>
        </div>

        {/* Evidence */}
        {finding.evidence !== "NO" && (
          <div style={{ marginBottom: 18, background: "#F0FDF4", border: "1px solid #BBF7D0", borderRadius: 8, padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>📎</span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#166534" }}>Evidence on File</div>
              <div style={{ fontSize: 12, color: "#16A34A" }}>{finding.evidence}</div>
            </div>
          </div>
        )}

        {/* Progress tracker */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>Finding Progress</div>
          {statusFlow.map((st, i) => {
            const done = i <= currentIdx;
            const active = i === currentIdx;
            return (
              <div key={st} style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: done ? "#0D1B3E" : "#F1F5F9", border: `2px solid ${done ? "#0D1B3E" : "#E2E8F0"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: done ? "#fff" : "#CBD5E1", fontWeight: 700, flexShrink: 0 }}>
                    {done ? "✓" : i + 1}
                  </div>
                  {i < statusFlow.length - 1 && <div style={{ width: 2, height: 16, background: done ? "#0D1B3E" : "#E2E8F0", margin: "2px 0" }} />}
                </div>
                <div style={{ paddingTop: 3 }}>
                  <div style={{ fontSize: 12, fontWeight: active ? 800 : done ? 600 : 400, color: active ? "#0D1B3E" : done ? "#334155" : "#94A3B8" }}>{st}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Status update */}
        {finding.status !== "Closed" && (
          <div style={{ background: "#F8FAFC", border: "1px solid #E2E8F0", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#64748B", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 12 }}>Update Status</div>
            <select value={newStatus} onChange={e => setNewStatus(e.target.value)}
              style={{ width: "100%", padding: "9px 12px", borderRadius: 7, border: "1px solid #CBD5E1", fontSize: 13, marginBottom: 10, background: "#fff", color: "#0F172A", fontWeight: 600, boxSizing: "border-box" }}>
              {["Raised", "In Progress", "Evidence Submitted", "Verified", "Closed"].map(s => <option key={s}>{s}</option>)}
            </select>
            <textarea value={comment} onChange={e => setComment(e.target.value)}
              placeholder="Add a comment (optional)..."
              rows={2}
              style={{ width: "100%", padding: "9px 12px", borderRadius: 7, border: "1px solid #CBD5E1", fontSize: 12, resize: "none", boxSizing: "border-box", marginBottom: 10, fontFamily: "inherit" }} />
            <button onClick={handleSave}
              style={{ width: "100%", padding: 11, borderRadius: 7, border: "none", background: saved ? "#10B981" : newStatus !== finding.status ? "#0D1B3E" : "#CBD5E1", color: "#fff", fontSize: 13, fontWeight: 700, cursor: newStatus !== finding.status ? "pointer" : "default", transition: "background 0.2s" }}>
              {saved ? "✓ Status Updated — Email Sent!" : "Save Update"}
            </button>
            {newStatus !== finding.status && (
              <div style={{ marginTop: 8, fontSize: 11, color: "#8B5CF6", textAlign: "center" }}>
                ⚡ This will trigger an automated email to {newStatus === "Evidence Submitted" ? "the audit team" : newStatus === "Closed" ? `${finding.owner} & ${finding.manager}` : finding.ownerEmail}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function SysconTracker() {
  const [findings, setFindings] = useState(FINDINGS);
  const [selected, setSelected] = useState(null);
  const [activeTab, setActiveTab] = useState("register");
  const [unitFilter, setUnitFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [riskFilter, setRiskFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [emailLog, setEmailLog] = useState([]);
  const [toast, setToast] = useState(null);
  const [justUpdated, setJustUpdated] = useState(null);

  const units = ["All", ...Array.from(new Set(FINDINGS.map(f => f.unit.trim())))];

  const filtered = findings.filter(f => {
    if (unitFilter !== "All" && f.unit.trim() !== unitFilter) return false;
    if (statusFilter !== "All" && f.status !== statusFilter) return false;
    if (riskFilter !== "All" && f.risk !== riskFilter) return false;
    if (search && !f.title.toLowerCase().includes(search.toLowerCase()) && !f.id.toLowerCase().includes(search.toLowerCase()) && !f.owner.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const kpi = {
    open: findings.filter(f => !["Closed"].includes(f.status)).length,
    overdue: findings.filter(f => f.status === "Overdue").length,
    highRisk: findings.filter(f => f.risk === "HIGH" && f.status !== "Closed").length,
    evidencePending: findings.filter(f => f.status === "Evidence Submitted").length,
    closed: findings.filter(f => f.status === "Closed").length,
    repeat: findings.filter(f => f.repeat).length,
  };

  const handleStatusChange = (id, newStatus, comment) => {
    const finding = findings.find(f => f.id === id);
    let emailType = null;
    if (newStatus === "Evidence Submitted") emailType = "evidence_submitted";
    else if (newStatus === "Closed") emailType = "closure_confirmed";
    else if (newStatus === "In Progress") emailType = "weekly_reminder";
    else if (newStatus === "Verified") emailType = "closure_confirmed";

    setFindings(prev => prev.map(f => f.id === id ? { ...f, status: newStatus } : f));
    if (selected?.id === id) setSelected(prev => ({ ...prev, status: newStatus }));
    setJustUpdated(id);
    setTimeout(() => setJustUpdated(null), 3000);

    if (emailType) {
      const email = buildEmail(emailType, { ...finding, status: newStatus });
      const entry = { email, timestamp: new Date().toLocaleTimeString(), findingId: id };
      setEmailLog(prev => [...prev, entry]);
      setToast(entry);
    }
  };

  const unitStats = units.slice(1).map(u => ({
    name: u,
    open: findings.filter(f => f.unit.trim() === u && f.status !== "Closed").length,
    overdue: findings.filter(f => f.unit.trim() === u && f.status === "Overdue").length,
    closed: findings.filter(f => f.unit.trim() === u && f.status === "Closed").length,
  }));

  const statusBreakdown = Object.keys(STATUS_CFG).map(st => ({
    status: st, count: findings.filter(f => f.status === st).length,
    pct: Math.round((findings.filter(f => f.status === st).length / findings.length) * 100)
  }));

  return (
    <div style={{ fontFamily: "'Segoe UI', Calibri, sans-serif", background: "#F0F4F8", minHeight: "100vh" }}>

      {/* TOP BAR */}
      <div style={{ background: "#0D1B3E", borderBottom: "3px solid #06B6D4" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", gap: 0 }}>
          <div style={{ padding: "14px 0", flex: 1, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 38, height: 38, background: "#06B6D4", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>📋</div>
            <div>
              <div style={{ color: "#fff", fontSize: 15, fontWeight: 800 }}>SYSCON Audit Issue Tracker</div>
              <div style={{ color: "#94A3B8", fontSize: 10 }}>Issue Tracker & Remediation Monitor · Live System Demo</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 4 }}>
            {[{ id: "register", label: "📑 Register" }, { id: "dashboard", label: "📊 Dashboard" }, { id: "inbox", label: `📧 Email Log ${emailLog.length > 0 ? `(${emailLog.length})` : ""}` }].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{ background: activeTab === tab.id ? "#06B6D4" : "transparent", color: activeTab === tab.id ? "#fff" : "#94A3B8", border: "none", padding: "10px 16px", cursor: "pointer", fontSize: 12, fontWeight: 700, borderRadius: 6 }}>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 22 }}>

        {/* KPI CARDS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12, marginBottom: 22 }}>
          {[
            { label: "Open Findings", value: kpi.open, color: "#0E7490" },
            { label: "Overdue", value: kpi.overdue, color: "#EF4444" },
            { label: "High Risk Open", value: kpi.highRisk, color: "#F59E0B" },
            { label: "Evidence Pending", value: kpi.evidencePending, color: "#8B5CF6" },
            { label: "Closed", value: kpi.closed, color: "#10B981" },
            { label: "Repeat Findings", value: kpi.repeat, color: "#F43F5E" },
          ].map(k => (
            <div key={k.label} style={{ background: "#fff", borderRadius: 12, padding: "16px 18px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", borderLeft: `4px solid ${k.color}` }}>
              <div style={{ fontSize: 30, fontWeight: 900, color: k.color, lineHeight: 1 }}>{k.value}</div>
              <div style={{ fontSize: 11, color: "#64748B", marginTop: 4, fontWeight: 600 }}>{k.label}</div>
            </div>
          ))}
        </div>

        {/* REGISTER TAB */}
        {activeTab === "register" && (
          <>
            {/* Overdue alert */}
            {kpi.overdue > 0 && (
              <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "12px 18px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 20 }}>🚨</span>
                <div>
                  <strong style={{ color: "#991B1B", fontSize: 13 }}>Escalation Alert — {kpi.overdue} finding{kpi.overdue > 1 ? "s" : ""} overdue</strong>
                  <div style={{ fontSize: 12, color: "#B91C1C", marginTop: 2 }}>
                    {findings.filter(f => f.status === "Overdue").map(f => f.id).join(", ")} — Automated escalation emails sent to line managers
                  </div>
                </div>
              </div>
            )}

            {/* Filters */}
            <div style={{ background: "#fff", borderRadius: 12, padding: "14px 18px", marginBottom: 14, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search findings, owners, IDs..."
                style={{ flex: 1, minWidth: 180, padding: "8px 12px", borderRadius: 7, border: "1px solid #E2E8F0", fontSize: 13, outline: "none" }} />
              {[
                { val: unitFilter, setter: setUnitFilter, opts: units, label: "Unit" },
                { val: statusFilter, setter: setStatusFilter, opts: ["All", "Raised", "In Progress", "Evidence Submitted", "Verified", "Overdue", "Closed"], label: "Status" },
                { val: riskFilter, setter: setRiskFilter, opts: ["All", "HIGH", "MEDIUM", "LOW"], label: "Risk" },
              ].map(f => (
                <select key={f.label} value={f.val} onChange={e => f.setter(e.target.value)}
                  style={{ padding: "8px 12px", borderRadius: 7, border: "1px solid #E2E8F0", fontSize: 13, color: "#334155", background: "#fff" }}>
                  {f.opts.map(o => <option key={o}>{o === "All" ? `All ${f.label}s` : o}</option>)}
                </select>
              ))}
              <div style={{ fontSize: 12, color: "#94A3B8", whiteSpace: "nowrap" }}>{filtered.length} / {findings.length} findings</div>
            </div>

            {/* Table */}
            <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F8FAFC", borderBottom: "2px solid #E2E8F0" }}>
                    {["ID", "Finding", "Unit", "Risk", "Status", "Owner", "Manager", "Due Date", ""].map(h => (
                      <th key={h} style={{ padding: "11px 14px", fontSize: 10, fontWeight: 700, color: "#64748B", textAlign: "left", letterSpacing: 0.8, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(f => (
                    <tr key={f.id} onClick={() => setSelected(f)}
                      style={{ cursor: "pointer", background: justUpdated === f.id ? "#ECFDF5" : selected?.id === f.id ? "#EFF6FF" : f.status === "Overdue" ? "#FFF7F7" : "#fff", borderBottom: "1px solid #F1F5F9", transition: "background 0.4s" }}>
                      <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748B", fontWeight: 700, whiteSpace: "nowrap" }}>{f.id}</td>
                      <td style={{ padding: "11px 14px", maxWidth: 260 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{f.title}</div>
                        <div style={{ fontSize: 10, color: "#94A3B8", marginTop: 2 }}>{f.rootCause}</div>
                      </td>
                      <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748B", whiteSpace: "nowrap" }}>{f.unit.trim()}</td>
                      <td style={{ padding: "11px 14px" }}><Badge label={f.risk} type="risk" /></td>
                      <td style={{ padding: "11px 14px" }}><Badge label={f.status} type="status" /></td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ fontSize: 12, color: "#334155", fontWeight: 600 }}>{f.owner}</div>
                        <div style={{ fontSize: 10, color: "#94A3B8" }}>{f.ownerEmail}</div>
                      </td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ fontSize: 12, color: "#334155" }}>{f.manager}</div>
                        <div style={{ fontSize: 10, color: "#94A3B8" }}>{f.managerEmail}</div>
                      </td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: f.status === "Overdue" ? "#EF4444" : "#64748B", fontWeight: f.status === "Overdue" ? 700 : 400, whiteSpace: "nowrap" }}>{f.dueDate}</td>
                      <td style={{ padding: "11px 14px" }}>
                        {f.repeat && <span style={{ fontSize: 9, background: "#FEF2F2", color: "#EF4444", border: "1px solid #FECACA", borderRadius: 99, padding: "2px 7px", fontWeight: 700, whiteSpace: "nowrap" }}>REPEAT</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "40px", color: "#94A3B8" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>🔎</div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>No findings match your filters</div>
                </div>
              )}
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: "#94A3B8", textAlign: "right" }}>💡 Click any row to view full details and update status — email flows trigger automatically</div>
          </>
        )}

        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>

            {/* Status Breakdown */}
            <div style={{ background: "#fff", borderRadius: 12, padding: 22, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A", marginBottom: 18, textTransform: "uppercase", letterSpacing: 0.8 }}>Findings by Status</div>
              {statusBreakdown.map(({ status, count, pct }) => (
                <div key={status} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: STATUS_CFG[status]?.color, display: "inline-block", flexShrink: 0 }} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#334155" }}>{status}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 800, color: STATUS_CFG[status]?.color }}>{count}</span>
                  </div>
                  <div style={{ height: 8, background: "#F1F5F9", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: STATUS_CFG[status]?.color, borderRadius: 99, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Unit Exposure */}
            <div style={{ background: "#fff", borderRadius: 12, padding: 22, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A", marginBottom: 18, textTransform: "uppercase", letterSpacing: 0.8 }}>Open Findings by Unit</div>
              {unitStats.map(u => (
                <div key={u.name} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 12, color: "#334155", fontWeight: 600 }}>{u.name}</span>
                    <div style={{ display: "flex", gap: 12 }}>
                      {u.overdue > 0 && <span style={{ fontSize: 11, color: "#EF4444", fontWeight: 700 }}>🚨 {u.overdue} overdue</span>}
                      <span style={{ fontSize: 13, fontWeight: 800, color: "#0D1B3E" }}>{u.open} open</span>
                    </div>
                  </div>
                  <div style={{ height: 8, background: "#F1F5F9", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${Math.min((u.open / 4) * 100, 100)}%`, background: u.overdue > 0 ? "#EF4444" : "#0E7490", borderRadius: 99, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Top open findings */}
            <div style={{ background: "#fff", borderRadius: 12, padding: 22, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", gridColumn: "1 / -1" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A", marginBottom: 16, textTransform: "uppercase", letterSpacing: 0.8 }}>🏆 Management Accountability View — Oldest Open Findings</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F8FAFC" }}>
                    {["ID", "Finding", "Unit", "Owner", "Risk", "Days Open", "Status", ""].map(h => (
                      <th key={h} style={{ padding: "9px 12px", fontSize: 10, fontWeight: 700, color: "#64748B", textAlign: "left", textTransform: "uppercase", letterSpacing: 0.5 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {findings.filter(f => f.status !== "Closed").sort((a, b) => b.daysOpen - a.daysOpen).slice(0, 6).map(f => (
                    <tr key={f.id} style={{ borderBottom: "1px solid #F1F5F9", cursor: "pointer" }} onClick={() => { setSelected(f); setActiveTab("register"); }}>
                      <td style={{ padding: "10px 12px", fontSize: 11, color: "#64748B", fontWeight: 700 }}>{f.id}</td>
                      <td style={{ padding: "10px 12px", fontSize: 12, color: "#0F172A", maxWidth: 220 }}>
                        <div style={{ display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{f.title}</div>
                      </td>
                      <td style={{ padding: "10px 12px", fontSize: 11, color: "#64748B" }}>{f.unit.trim()}</td>
                      <td style={{ padding: "10px 12px", fontSize: 12, color: "#334155" }}>{f.owner}</td>
                      <td style={{ padding: "10px 12px" }}><Badge label={f.risk} type="risk" /></td>
                      <td style={{ padding: "10px 12px", fontSize: 14, fontWeight: 900, color: f.daysOpen > 30 ? "#EF4444" : f.daysOpen > 14 ? "#F59E0B" : "#64748B" }}>{f.daysOpen}d</td>
                      <td style={{ padding: "10px 12px" }}><Badge label={f.status} type="status" /></td>
                      <td style={{ padding: "10px 12px", fontSize: 11, color: "#06B6D4", fontWeight: 600 }}>Open →</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Automation status */}
            <div style={{ background: "#0D1B3E", borderRadius: 12, padding: 22, gridColumn: "1 / -1" }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#fff", marginBottom: 16, textTransform: "uppercase", letterSpacing: 0.8 }}>⚡ Power Automate — 6 Active Flows</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {[
                  { name: "New Finding Alert", icon: "🔔", status: "Active", detail: "Triggers on record creation → owner + manager", color: "#3B82F6" },
                  { name: "Weekly Reminder", icon: "⏰", status: "Active", detail: "Every Monday 8AM → all open finding owners", color: "#F59E0B" },
                  { name: "Overdue Escalation", icon: "🚨", status: "Active", detail: `${kpi.overdue} escalation${kpi.overdue !== 1 ? "s" : ""} sent today`, color: "#EF4444" },
                  { name: "Evidence Alert", icon: "📎", status: "Active", detail: "Triggers on Evidence Submitted → audit team", color: "#8B5CF6" },
                  { name: "Closure Confirmation", icon: "✅", status: "Active", detail: `${kpi.closed} closure${kpi.closed !== 1 ? "s" : ""} confirmed this cycle`, color: "#10B981" },
                  { name: "Monthly Summary", icon: "📊", status: "Scheduled", detail: "1st of month 7AM → each divisional head", color: "#06B6D4" },
                ].map(flow => (
                  <div key={flow.name} style={{ background: "rgba(255,255,255,0.07)", borderRadius: 10, padding: "14px 16px", border: `1px solid rgba(255,255,255,0.08)` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 18 }}>{flow.icon}</span>
                      <span style={{ fontSize: 10, fontWeight: 800, color: flow.status === "Active" ? "#34D399" : "#F59E0B", letterSpacing: 0.5 }}>● {flow.status.toUpperCase()}</span>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 3 }}>{flow.name}</div>
                    <div style={{ fontSize: 10, color: "#94A3B8" }}>{flow.detail}</div>
                  </div>
                ))}
              </div>
              {emailLog.length > 0 && (
                <div style={{ marginTop: 14, background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.25)", borderRadius: 8, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 16 }}>📧</span>
                  <span style={{ fontSize: 12, color: "#67E8F9", fontWeight: 600 }}>{emailLog.length} automated email{emailLog.length !== 1 ? "s" : ""} sent this session — view full log in the Email Log tab</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* EMAIL LOG TAB */}
        {activeTab === "inbox" && (
          <div>
            <div style={{ background: "#fff", borderRadius: 12, padding: 22, boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0F172A", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.8 }}>📧 Automated Email Log</div>
              <div style={{ fontSize: 12, color: "#64748B" }}>Every status change triggers a real email via Power Automate. This log shows exactly what gets sent, to whom, and when. Update a finding to see a new entry appear here.</div>
            </div>
            <EmailInbox log={emailLog} />
          </div>
        )}
      </div>

      {/* Detail Panel */}
      {selected && <DetailPanel finding={selected} onClose={() => setSelected(null)} onStatusChange={handleStatusChange} />}

      {/* Email Toast */}
      {toast && <EmailToast email={toast.email} onClose={() => setToast(null)} />}
    </div>
  );
}
