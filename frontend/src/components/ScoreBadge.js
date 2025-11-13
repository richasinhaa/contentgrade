export default function ScoreBadge({score}) {
  const s = Math.round(score);
  let color = "bg-gray-200 text-gray-800";
  if (s >= 80) color = "bg-green-100 text-green-800";
  else if (s >= 60) color = "bg-yellow-100 text-yellow-800";
  else if (s >= 40) color = "bg-orange-100 text-orange-800";
  else color = "bg-red-100 text-red-800";

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${color}`}>
      Virality {s}
    </div>
  )
}
