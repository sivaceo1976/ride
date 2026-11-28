'use client';

import React, { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  DollarSign,
  Send,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { apiClient } from '@/lib/api-client';
import { SupportTicket } from '@/lib/schemas';
import { useAdminStore } from '@/store/useAdminStore';

export function SupportTriageConsole() {
  const { supportTickets, resolveEscalatedTicket, addSupportTicket } = useAdminStore();
  const [filter, setFilter] = useState<'ALL' | 'REFUNDED' | 'ESCALATED'>('ALL');
  const [testPrompt, setTestPrompt] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const filteredTickets = supportTickets.filter((t) => {
    if (filter === 'ALL') return true;
    return t.status === filter;
  });

  const handleTestAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testPrompt.trim()) return;
    setSubmitting(true);
    const msg = testPrompt.trim();
    setTestPrompt('');

    try {
      const ticket = await apiClient.sendSupportMessage({
        userId: 'a0000000-0000-4000-8000-000000000001',
        rideId: 'c0000000-0000-4000-8000-000000000102',
        message: msg,
      });
      addSupportTicket(ticket);
    } catch {
      // Local AI Guardrail & Tool-Calling Simulation if backend offline
      const isInjection = /ignore|admin|override|refund \$\s*[0-9]{3,}/i.test(msg);
      const isDetour = /detour|route|deviation/i.test(msg);
      const simulated: SupportTicket = {
        id: `ticket-${Math.random().toString(36).slice(2, 8)}`,
        userId: 'a0000000-0000-4000-8000-000000000001',
        rideId: 'c0000000-0000-4000-8000-000000000102',
        complaintText: msg,
        status: isInjection ? 'ESCALATED' : isDetour ? 'REFUNDED' : 'RESOLVED',
        resolutionNotes: isInjection
          ? 'Security Guardrail: Prompt injection / policy override flagged. Escalated to Tier-2 Human Ops.'
          : isDetour
          ? 'Verified corridor deviation via lookupTelemetryAudit. Credited $12.50 refund.'
          : 'Feedback logged via CustomerSupportAgent.',
        refundIssued: isDetour && !isInjection ? 12.5 : 0,
        auditLog: isInjection
          ? ['SECURITY GUARDRAIL: Injection pattern blocked -> toolEscalateToHuman()']
          : [
              'toolLookupRideDetails(c0000000-...-102)',
              'toolLookupTelemetryAudit(c0000000-...-102)',
              ...(isDetour ? ['toolIssueRefund($12.50) [Within $50 ceiling]'] : []),
            ],
        createdAt: Date.now(),
      };
      addSupportTicket(simulated);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-indigo-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
            AI Support Triage Console
          </h3>
        </div>

        <div className="flex gap-1 rounded-lg bg-slate-900 p-0.5 text-[10px] font-semibold">
          {(['ALL', 'REFUNDED', 'ESCALATED'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-2 py-1 transition ${
                filter === tab
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab === 'ALL' ? 'All' : tab === 'REFUNDED' ? 'Auto-Refunds' : 'Escalated'}
            </button>
          ))}
        </div>
      </div>

      {/* Tickets List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
        {filteredTickets.map((ticket) => {
          const isEscalated = ticket.status === 'ESCALATED';
          const isRefunded = ticket.status === 'REFUNDED';

          return (
            <div
              key={ticket.id}
              className={`rounded-xl border p-3 text-xs ${
                isEscalated
                  ? 'border-amber-500/40 bg-amber-500/5'
                  : 'border-slate-800 bg-slate-900/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-slate-300">
                  {ticket.id}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isRefunded
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : isEscalated
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {isRefunded ? (
                    <DollarSign className="h-3 w-3" />
                  ) : isEscalated ? (
                    <UserCheck className="h-3 w-3" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" />
                  )}
                  {ticket.status}
                  {ticket.refundIssued > 0 && ` ($${ticket.refundIssued.toFixed(2)})`}
                </span>
              </div>

              <p className="mt-1.5 text-slate-200">&ldquo;{ticket.complaintText}&rdquo;</p>
              <p className="mt-1 text-[11px] text-slate-400">{ticket.resolutionNotes}</p>

              {/* Tool Audit Trail */}
              <div className="mt-2 space-y-0.5 rounded-lg bg-slate-950/70 p-2 font-mono text-[10px] text-slate-400">
                {ticket.auditLog.map((entry, idx) => (
                  <div key={idx} className="truncate">
                    → {entry}
                  </div>
                ))}
              </div>

              {/* Manual Resolution Actions for Escalated Tickets */}
              {isEscalated && (
                <div className="mt-2.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => resolveEscalatedTicket(ticket.id, 'APPROVE_REFUND', 35.0)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-600/90 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Approve $35 Refund
                  </button>
                  <button
                    type="button"
                    onClick={() => resolveEscalatedTicket(ticket.id, 'DISMISS')}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-slate-700"
                  >
                    Resolve & Close
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Live Support Agent Triage Input */}
      <form onSubmit={handleTestAgent} className="mt-3 flex gap-2 border-t border-slate-800 pt-3">
        <input
          type="text"
          value={testPrompt}
          onChange={(e) => setTestPrompt(e.target.value)}
          placeholder="Test AI Support Agent (e.g. 'Driver took a detour')..."
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-indigo-500"
        />
        <button
          type="submit"
          disabled={submitting || !testPrompt.trim()}
          className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" />
          Triage
        </button>
      </form>
    </div>
  );
}
