import { useMemo, useState } from 'react'
import { TOPIC_CATEGORIES, TOPICS } from '../data/mockData'

export default function Topics() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return TOPICS
    return TOPICS.filter(t => t.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Темы для разговора</h1>
        <p className="page-subtitle">Не знаете, с чего начать разговор с новым собеседником? Возьмите тему из подборки.</p>
      </div>

      <div className="filter-row">
        <button
          className={'filter-pill' + (activeCategory === 'all' ? ' filter-pill-active' : '')}
          onClick={() => setActiveCategory('all')}
        >
          Все темы
        </button>
        {TOPIC_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={'filter-pill' + (activeCategory === cat.id ? ' filter-pill-active' : '')}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span>{cat.emoji}</span> {cat.label}
          </button>
        ))}
      </div>

      <div className="topics-grid">
        {filtered.map(topic => {
          const cat = TOPIC_CATEGORIES.find(c => c.id === topic.category)
          return (
            <div className="topic-card" key={topic.id}>
              <span className="topic-badge">{cat?.emoji} {cat?.label}</span>
              <p className="topic-text">{topic.text}</p>
            </div>
          )
        })}
        {filtered.length === 0 && <p className="empty-state">В этой категории пока нет тем.</p>}
      </div>
    </div>
  )
}
