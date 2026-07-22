import { Search } from "lucide-react";

export function SearchBar({ placeholder = "Search songs, artists, jams…" }: { placeholder?: string }) {
  return (
    <div className="glass flex items-center gap-3 rounded-full px-5 py-3.5 shadow-lg">
      <Search className="h-4 w-4 text-white/50" />
      <input
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
      />
      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/50">
        ⌘K
      </span>
    </div>
  );
}
