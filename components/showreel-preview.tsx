'use client'

import { useState } from 'react'

export function ShowreelPreview() {
  const [playing, setPlaying] = useState(false)
  return (
    <div className={`reel-frame${playing ? ' is-playing' : ''}`}>
      <div className="reel-art" aria-hidden="true"><span className="reel-orbit" /><span className="reel-shape reel-shape-one" /><span className="reel-shape reel-shape-two" /><span className="reel-light" /></div>
      <button className="reel-play" type="button" aria-pressed={playing} onClick={() => setPlaying(!playing)}><span>{playing ? 'Ⅱ' : '▶'}</span><small>{playing ? 'PAUSE MOTION STUDY' : 'PLAY MOTION STUDY'}</small></button>
      <p className="reel-placeholder">{playing ? 'MOTION PLACEHOLDER ACTIVE — REPLACE WITH ARTIST REEL' : 'SHOWREEL PLACEHOLDER — NO VIDEO ASSET PROVIDED'}</p>
      <span className="reel-time">00:00 / 00:45</span>
    </div>
  )
}
