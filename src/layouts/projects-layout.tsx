import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { ArrowCornerUpLeft } from '@/components/icons/index'

export default function ProjectsLayout() {
  return (
    <div className="w-full flex justify-center">
      <div className="w-full pb-24 flex flex-col max-w-2xl p-6 gap-4 sm:gap-16 sm:pt-16 sm:px-4 sm:pb-24 self-center">
        <div className="flex justify-between">
          <Button variant="secondary" size="sm" asChild>
            <Link to="/projects" className="flex gap-2">
              <ArrowCornerUpLeft className="size-[18px]" />
              Projects
            </Link>
          </Button>
        </div>
        <article>
          <Outlet />
        </article>
      </div>
    </div>
  )
}
