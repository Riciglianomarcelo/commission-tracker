import React from 'react';
import { Inbox } from 'lucide-react';
import { Card, Button, money, monthName } from './ui.jsx';

// Students confirmed as Won in the Admissions Desk that nobody has added here yet.
export default function Incoming({ rows, canAdd, showRep, onAdd, onDismiss }) {
  return (
    <div className="mb-6">
      <Card title={<span className="inline-flex items-center gap-2"><Inbox size={18} /> New enrollments to review ({rows.length})</span>}>
        <p className="text-sm text-muted mb-3">Won in ActiveCampaign and sent by the Admissions Desk. No commission is recorded until someone adds them.</p>
        <ul className="divide-y divide-border">
          {rows.map((r) => (
            <li key={r.id} className="py-3 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[220px]">
                <div className="font-semibold text-ink">{r.name}</div>
                <div className="text-xs text-muted">{r.program} · {money(r.tuition_amount)} · won in {monthName(r.won_on.slice(0, 7))}{showRep ? ` · ${r.rep_name || 'no rep matched'}` : ''}</div>
              </div>
              {canAdd ? (
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => onDismiss(r)}>Leave out</Button>
                  <Button variant="primary" onClick={() => onAdd(r)}>Review and add</Button>
                </div>
              ) : <span className="text-xs text-muted">Waiting for the rep</span>}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
