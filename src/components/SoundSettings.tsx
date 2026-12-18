import { useGameStore } from '../store/useGameStore'
import { audition, useAudioStatus } from '../audio/player'
import { Art } from './Art'
export function SoundSettings() {
  const { title, state } = useAudioStatus()
  const { sound, mute, musicVolume, effectsVolume, setVolume } = useGameStore()
  return (
    <div className="mixer">
      <h2>
        <Art id="feather" /> 音乐与音效
      </h2>
      <p>
        {!sound
          ? '已静音'
          : !musicVolume
            ? '配乐已关闭'
            : state === 'unavailable'
              ? '当前浏览器未能播放音乐'
              : state === 'playing'
                ? '正在播放'
                : state === 'loading'
                  ? '正在调弦'
                  : '等待首次操作'}{' '}
        · 《{title}》
      </p>
      {(['music', 'effects'] as const).map((key) => {
        const value = key === 'music' ? musicVolume : effectsVolume
        const label = key === 'music' ? '背景音乐' : '动作音效'
        return (
          <label key={key}>
            {label}
            <input
              type="range"
              aria-label={label}
              min="0"
              max="100"
              value={value}
              onChange={(e) => setVolume(key, Number(e.target.value))}
            />
            <b>{value}%</b>
          </label>
        )
      })}
      <div className="actions">
        <button className="royal" onClick={mute}>
          {sound ? '全部静音' : '恢复声音'}
        </button>
        <button className="brass" disabled={!sound || !effectsVolume} onClick={audition}>
          试听音效
        </button>
      </div>
    </div>
  )
}
