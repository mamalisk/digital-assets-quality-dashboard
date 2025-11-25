import { Objective, KeyResult } from "@/core/entities/OKR";
import { getKeyResults } from "@/app/actions/okr";

export default async function OKRTable({ objectives }: { objectives: Objective[] }) {
  return (
    <div className="card" style={{ overflowX: 'auto' }}>
      <table>
        <thead>
          <tr>
            <th style={{ width: '30%' }}>Objective</th>
            <th style={{ width: '30%' }}>Key Result</th>
            <th style={{ width: '10%' }}>Target</th>
            <th style={{ width: '10%' }}>Current</th>
            <th style={{ width: '10%' }}>Progress</th>
            <th style={{ width: '10%' }}>Owner</th>
          </tr>
        </thead>
        <tbody>
          {objectives.map(async (obj) => {
            const keyResults = await getKeyResults(obj.id);
            return (
              <>
                <tr key={`obj-${obj.id}`} style={{ backgroundColor: 'var(--secondary)' }}>
                  <td colSpan={6} style={{ fontWeight: 'bold' }}>{obj.title}</td>
                </tr>
                {keyResults.map((kr) => {
                  const progress = Math.round((kr.currentValue / kr.targetValue) * 100);
                  return (
                    <tr key={`kr-${kr.id}`}>
                      <td></td>
                      <td>{kr.title}</td>
                      <td>{kr.targetValue} {kr.unit}</td>
                      <td>{kr.currentValue} {kr.unit}</td>
                      <td>
                        <div style={{ width: '100%', backgroundColor: '#e5e7eb', borderRadius: '9999px', height: '0.5rem' }}>
                          <div style={{ width: `${Math.min(progress, 100)}%`, backgroundColor: 'var(--primary)', height: '100%', borderRadius: '9999px' }}></div>
                        </div>
                        <span style={{ fontSize: '0.75rem' }}>{progress}%</span>
                      </td>
                      <td>{/* Owner Name lookup needed */} Owner</td>
                    </tr>
                  );
                })}
                {keyResults.length === 0 && (
                  <tr key={`no-kr-${obj.id}`}>
                    <td></td>
                    <td colSpan={5} style={{ color: 'gray', fontStyle: 'italic' }}>No Key Results</td>
                  </tr>
                )}
              </>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
