"use client"

import { useEffect } from "react"

const BoardModelViewer = ({ src, alt }: { src: string; alt: string }) => {
  useEffect(() => {
    void import("@google/model-viewer")
  }, [])

  return (
    <div className="mb-8 h-[min(70vh,560px)] overflow-hidden rounded-xl border border-rule bg-card">
      <model-viewer
        src={src}
        alt={alt}
        camera-controls
        auto-rotate
        environment-image="neutral"
        tone-mapping="neutral"
        shadow-intensity="0.8"
        shadow-softness="0.9"
        exposure="1.25"
        camera-orbit="35deg 55deg auto"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  )
}

export default BoardModelViewer
