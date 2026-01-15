
import React from "react";

export default function ReminderList({ reminders }) {
  if (!reminders.length) return <p className="text-gray-500">No reminders</p>;
  return (
    <div className="space-y-2">
      {reminders.sort((a,b) => new Date(a.date) - new Date(b.date)).map(r => (
        <p key={r.id} className="flex items-center gap-2">
          <span>📅</span>
          <span>{r.date} — {r.text}</span>
        </p>
      ))}
    </div>
  );
}
