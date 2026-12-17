import { useState } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import VideoModal from './VideoModal'

export default function ProjectCard({ project }) {
  const [playing, setPlaying] = useState(false)
  const { title, description, image, video, url, live } = project
  const isLiveLink = live && url
  const Card = isLiveLink ? 'a' : 'article'

  return (
    <>
      <Card
        {...(isLiveLink
          ? {
              href: url,
              target: '_blank',
              rel: 'noopener noreferrer',
              'aria-label': `Open ${title} live site`,
            }
          : {})}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-black shadow-md transition-all duration-200 hover:-translate-y-1 hover:border-black/20 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      >
        <div className="relative">
          <img src={image} alt={`${description} shown on laptop, tablet and phone`} loading="lazy" className="aspect-[4/3] w-full bg-neutral-100 object-contain p-4" />
          {isLiveLink && (
            <span className="absolute right-4 top-4 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
              Live
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-6">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-neutral-600">{description}</p>
          {!isLiveLink && (
            <div className="mt-auto pt-4">
              {video ? (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  Watch demo <Play size={16} aria-hidden="true" />
                </button>
              ) : url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                >
                  View project <ArrowRight size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          )}
        </div>
      </Card>
      {playing && <VideoModal src={video} title={title} onClose={() => setPlaying(false)} />}
    </>
  )
}
