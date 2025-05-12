import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export function AnimalCardSkeleton() {
  return (
    <Card className="overflow-hidden h-full border-none glass-card shadow-md">
      <div className="relative h-48 bg-muted">
        <Skeleton className="h-full w-full" />
      </div>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-4 w-32 mb-1" />
        <Skeleton className="h-4 w-20 mb-3" />
        <Skeleton className="h-4 w-full mb-4" />
        <Skeleton className="h-4 w-40 mb-6" />
        <div className="flex gap-3">
          <Skeleton className="h-9 w-full rounded-full" />
          <Skeleton className="h-9 w-full rounded-full" />
        </div>
      </CardContent>
    </Card>
  )
}

export function VetCardSkeleton() {
  return (
    <Card className="border-none glass-card shadow-md">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="md:w-1/4">
            <div className="flex flex-col items-center md:items-start">
              <Skeleton className="w-24 h-24 rounded-full mb-4" />
              <Skeleton className="h-4 w-24 mb-2" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
          <div className="md:w-2/4">
            <div className="mb-4">
              <Skeleton className="h-6 w-40 mb-2" />
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          </div>
          <div className="md:w-1/4 flex flex-col justify-center items-center md:items-end gap-3">
            <Skeleton className="h-9 w-full md:w-36 rounded-full" />
            <Skeleton className="h-9 w-full md:w-36 rounded-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function CampaignCardSkeleton() {
  return (
    <Card className="border-none glass-card shadow-md h-full">
      <CardContent className="p-6 h-full flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full mb-4 flex-grow" />
        <div className="space-y-4 mb-4">
          <div>
            <div className="flex justify-between items-center mb-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-2 w-full" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-full rounded-full" />
          <Skeleton className="h-9 w-full rounded-full" />
        </div>
      </CardContent>
    </Card>
  )
}

export function StatCardSkeleton() {
  return (
    <Card className="border-none glass-card shadow-md">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <Skeleton className="w-12 h-12 rounded-full" />
          <Skeleton className="w-5 h-5" />
        </div>
        <Skeleton className="h-8 w-16 mb-1" />
        <Skeleton className="h-4 w-24" />
      </CardContent>
    </Card>
  )
}

export function TableRowSkeleton({ columns = 6 }: { columns?: number }) {
  return (
    <tr className="border-b border-[#A0DADC]/30">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="py-3 px-4">
          <Skeleton className="h-5 w-full" />
        </td>
      ))}
    </tr>
  )
}
