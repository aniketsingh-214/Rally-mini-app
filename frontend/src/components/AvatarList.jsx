export default function AvatarList({ avatars = [] }) {
  return (
    <div className="flex -space-x-2">
      {avatars.slice(0, 4).map((a, i) => (
        <div key={i} className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs text-gray-700 ring-2 ring-white">{a.name[0]}</div>
      ))}
      <div className="text-xs text-gray-500 ml-2">{avatars.length} joining</div>
    </div>
  );
}
