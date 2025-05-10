import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#E0FFFF] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-md">
        <h1 className="text-6xl font-bold text-[#2B6670] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-[#2B6670] mb-4">Page Not Found</h2>
        <p className="text-[#7AD3D1] mb-8">The page you are looking for doesn't exist or has been moved.</p>
        <Button asChild className="bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full px-6">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </div>
  )
}
