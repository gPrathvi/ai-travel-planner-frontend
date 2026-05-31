"use client";

export default function BudgetCard({ budget }) {
if (!budget) return null;

const symbol = budget.currencySymbol || "";

const rows = [
{
label: "Transport",
value: budget.transport || 0,
},
{
label: "Accommodation",
value: budget.accommodation || 0,
},
{
label: "Food",
value: budget.food || 0,
},
{
label: "Activities",
value: budget.activities || 0,
},
{
label: "Miscellaneous",
value: budget.miscellaneous || 0,
},
];

return ( <div className="card"> <h2 className="text-2xl font-bold text-slate-900 mb-4">
Budget Breakdown </h2>

```
  <div className="space-y-3">
    {rows.map((row) => (
      <div
        key={row.label}
        className="flex justify-between text-slate-700 py-1"
      >
        <span>{row.label}</span>

        <span className="font-medium">
          {symbol}
          {row.value}
        </span>
      </div>
    ))}

    <hr className="border-slate-200" />

    <div className="flex justify-between text-lg font-bold text-slate-900 pt-1">
      <span>Total</span>

      <span className="text-indigo-600">
        {symbol}
        {budget.total || 0}
      </span>
    </div>

    {budget.note && (
      <p className="text-sm text-slate-500 mt-4 rounded-lg bg-slate-50 p-3 border border-slate-100">
        {budget.note}
      </p>
    )}

    {budget.currency && (
      <p className="text-xs text-slate-400 mt-2">
        Currency: {budget.currency}
      </p>
    )}
  </div>
</div>

);
}
