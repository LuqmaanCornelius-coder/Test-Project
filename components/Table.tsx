type TableProps = {
  columns: string[];
  rows: Array<(string | JSX.Element)[]>;
  caption?: string;
};

export default function Table({ columns, rows, caption }: TableProps) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/90 shadow-soft">
      {caption ? <div className="px-6 py-4 text-sm text-slate-400">{caption}</div> : null}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-800">
          <thead className="bg-slate-950/90 text-left text-xs uppercase tracking-[0.22em] text-slate-500">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-6 py-4">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950 text-sm text-slate-200">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="even:bg-slate-900/50">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-6 py-4 align-top">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
