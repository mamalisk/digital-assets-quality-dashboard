import { getChildren } from "@/app/actions/hierarchy";
import { getObjectives } from "@/app/actions/okr";
import { container } from "@/di/container";
import { TYPES } from "@/di/types";
import { IHierarchyRepository } from "@/core/interfaces/IRepositories";
import Link from "next/link";
import OKRTable from "@/components/OKRTable";

// We need to fetch the node details. Since we don't have a direct action for getById exposed yet (oops),
// let's quickly add it or use the repo directly here since it's a server component.
// Using repo directly is fine in server components.

export default async function NodeDetail({ params }: { params: { nodeId: string } }) {
  const { nodeId } = await params;
  const repo = container.get<IHierarchyRepository>(TYPES.IHierarchyRepository);
  const node = await repo.findById(nodeId);
  
  if (!node) {
    return <div>Node not found</div>;
  }

  const children = await getChildren(nodeId);
  const objectives = await getObjectives(nodeId);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <Link href="/dashboard" style={{ color: 'var(--primary)', textDecoration: 'none' }}>&larr; Back to Dashboard</Link>
        <h1>{node.name} <span style={{ fontSize: '1rem', fontWeight: 'normal', color: 'gray' }}>({node.type})</span></h1>
      </div>

      {/* Children Nodes */}
      {children.length > 0 && (
        <div style={{ marginBottom: '3rem' }}>
          <h2>Sub-levels</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
            {children.map(child => (
              <div key={child.id} className="card">
                <h4>{child.name}</h4>
                <Link href={`/dashboard/${child.id}`} className="btn" style={{ fontSize: '0.875rem' }}>
                  View
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* OKRs */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>OKRs</h2>
          {/* Add Create OKR Button */}
        </div>
        
        {objectives.length === 0 ? (
          <p>No OKRs defined for this level.</p>
        ) : (
          <OKRTable objectives={objectives} />
        )}
      </div>
    </div>
  );
}
