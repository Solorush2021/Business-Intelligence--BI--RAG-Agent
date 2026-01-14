import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { recentQueriesData } from "@/lib/placeholder-data"
import { Badge } from "@/components/ui/badge"

export function RecentQueries() {
  return (
    <div className="space-y-6">
      {recentQueriesData.map((query) => (
        <div key={query.id} className="flex items-center gap-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={query.avatar} alt="Avatar" data-ai-hint="person face" />
            <AvatarFallback>{query.user.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <p className="text-sm font-medium leading-none">{query.user}</p>
            <p className="text-sm text-muted-foreground truncate">{query.query}</p>
          </div>
          <div className="ml-auto flex flex-col items-end">
            <Badge variant={query.type === 'SQL' ? 'default' : 'secondary'}>{query.type}</Badge>
            <span className="text-xs text-muted-foreground mt-1">{query.time}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
