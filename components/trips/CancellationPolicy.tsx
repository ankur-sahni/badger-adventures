import { cancellationNote, cancellationPolicy } from "@/data/cancellation";

export function CancellationPolicy() {
  return (
    <div id="cancellation" className="scroll-mt-20 rounded-[var(--radius-card)] bg-snow p-6 shadow-[var(--shadow-card)]">
      <h3 className="font-display text-2xl">Cancellation policy</h3>
      <table className="mt-4 w-full text-left text-[15px]">
        <thead>
          <tr className="border-b border-ice">
            <th scope="col" className="eyebrow pb-2.5 font-medium text-slate">
              When you cancel
            </th>
            <th scope="col" className="eyebrow pb-2.5 text-right font-medium text-slate">
              Deduction
            </th>
          </tr>
        </thead>
        <tbody>
          {cancellationPolicy.map((row, index) => {
            const last = index === cancellationPolicy.length - 1;
            return (
              <tr key={row.when} className={last ? "bg-ice/30" : "border-b border-ice"}>
                <td className={`py-3 text-slate ${last ? "rounded-l-xl pl-3" : ""}`}>{row.when}</td>
                <td className={`py-3 text-right font-semibold whitespace-nowrap ${last ? "rounded-r-xl pr-3" : ""}`}>
                  {row.deduction}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-4 text-sm leading-relaxed text-slate">
        <span className="font-medium text-navy">Please note:</span> {cancellationNote}
      </p>
    </div>
  );
}
