export default function BlockchainBadge({ verified }) {
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sm font-medium ${verified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
        {verified ? '✓ Blockchain verified' : '○ Not on chain'}
      </span>
    );
  }