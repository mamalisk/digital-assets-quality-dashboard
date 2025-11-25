import { getRootNodes } from "@/app/actions/hierarchy";
import Link from "next/link";

export default async function Dashboard() {
  const rootNodes = await getRootNodes();

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Dashboard</h1>
        {/* Add Create Button here if needed */}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {rootNodes.map(node => (
          <div key={node.id} className="card">
            <h3>{node.name}</h3>
            <p className="text-sm text-gray-500">{node.type}</p>
            <Link href={`/dashboard/${node.id}`} className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
      
      {rootNodes.length === 0 && (
        <p>No programmes found. Please ask an admin to create one.</p>
      )}
    </div>
  );
}
