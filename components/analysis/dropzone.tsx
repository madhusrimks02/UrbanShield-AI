'use client'

import { useRef, useState } from 'react'
import { UploadCloud } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Dropzone({
  accept,
  hint,
  onFile,
}: {
  accept: string
  hint: string
  onFile: (file: File) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)

  function handle(files: FileList | null) {
    const file = files?.[0]
    if (file) onFile(file)
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        handle(e.dataTransfer.files)
      }}
      className={cn(
        'grid-bg relative flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed px-6 py-14 text-center transition-colors',
        dragging ? 'border-primary bg-primary/5' : 'border-border bg-card/30 hover:border-primary/50',
      )}
    >
      <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
        <UploadCloud className="size-5" aria-hidden />
      </span>
      <div>
        <p className="font-medium">
          Drag & drop, or{' '}
          <button type="button" onClick={() => inputRef.current?.click()} className="text-primary underline-offset-4 hover:underline">
            browse files
          </button>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="sr-only"
        aria-label="Upload file"
        onChange={(e) => handle(e.target.files)}
      />
    </div>
  )
}
