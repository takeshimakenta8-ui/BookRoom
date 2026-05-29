'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

type Review = {
  id: string
  title: string
  author: string
  genre: string
  rating: number
  created_at: string
}

type SortKey = 'new' | 'rating' | 'popular'

function getBookColor(title: string) {
  const colors = ['#c0392b','#2980b9','#27ae60','#8e44ad','#d35400','#16a085','#2c3e50','#e74c3c','#f39c12','#1abc9c']
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = title.charCodeAt(i) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}

function getBookSize(title: string) {
  const heights = [130, 145, 155, 140, 160, 135, 150, 148]
  const widths = [28, 34, 38, 30, 36, 32, 40, 26]
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = title.charCodeAt(i) + ((hash << 5) - hash)
  return {
    height: heights[Math.abs(hash) % heights.length],
    width: widths[Math.abs(hash) % widths.length],
  }
}

export default function GenrePage() {
  const { name } = useParams()
  const router = useRouter()
  const genreName = decodeURIComponent(name as string)

  const [reviews, setReviews] = useState<Review[]>([])
  const [sort, setSort] = useState<SortKey>('new')
  const [loading, setLoading] = useState(true)
  const [visibleCount, setVisibleCount] = useState(20)

  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await supabase
        .from('booking')
        .select('*')
        .eq('genre', genreName)
        .order('created_at', { ascending: false })

      setReviews(data ?? [])
      setLoading(false)
    }
    fetchReviews()
  }, [genreName])

  const sorted = [...reviews].sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating
    return 0
  })

  const visible = sorted.slice(0, visibleCount)

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>

      {/* 戻るボタン */}
      <button
        onClick={() => router.back()}
        style={{
          color: '#c8973a', background: 'none', border: 'none',
          cursor: 'pointer', fontSize: '14px', marginBottom: '24px',
          display: 'flex', alignItems: 'center', gap: '6px', opacity: 0.8,
        }}
      >
        ← 本棚に戻る
      </button>

      {/* ヘッダー */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <h1 style={{ color: '#c8973a', fontSize: '24px', fontWeight: 'bold', fontFamily: 'Georgia, serif' }}>
          📖 {genreName}の本棚
        </h1>

        {/* 並び替え */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {([['new', '新着順'], ['rating', '評価順']] as [SortKey, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSort(key)}
              style={{
                padding: '7px 16px',
                borderRadius: '20px',
                border: '1px solid',
                borderColor: sort === key ? '#c8973a' : '#5c3a1e',
                background: sort === key ? '#c8973a' : 'transparent',
                color: sort === key ? '#1a1008' : '#f5e6d0',
                fontSize: '13px',
                fontWeight: sort === key ? 'bold' : 'normal',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p style={{ color: '#f5e6d0', textAlign: 'center', opacity: 0.6 }}>読み込み中...</p>
      ) : reviews.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', opacity: 0.6 }}>
          <p style={{ fontSize: '48px', marginBottom: '16px' }}>📭</p>
          <p style={{ color: '#f5e6d0', fontSize: '15px', marginBottom: '20px' }}>
            まだこのジャンルの本がありません
          </p>
          <Link href="/post">
            <button style={{
              padding: '12px 28px', background: '#c8973a',
              color: '#1a1008', border: 'none', borderRadius: '8px',
              fontSize: '14px', fontWeight: 'bold', cursor: 'pointer',
            }}>
              最初の本を投稿する 📖
            </button>
          </Link>
        </div>
      ) : (
        <>
          {/* 本棚 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'linear-gradient(to right, #7a4f28 0%, #8b5e32 3%, #8b5e32 97%, #7a4f28 100%)',
              borderRadius: '8px',
              padding: '12px',
              boxShadow: '0 12px 40px rgba(0,0,0,0.7)',
              border: '4px solid #5c3a1e',
              marginBottom: '40px',
            }}
          >
            {/* 天板 */}
            <div style={{
              height: '14px',
              background: 'linear-gradient(180deg, #a06830 0%, #7a4f28 100%)',
              borderRadius: '4px 4px 0 0',
              boxShadow: '0 3px 8px rgba(0,0,0,0.4)',
            }} />

            {/* 本エリア */}
            <div style={{
              background: 'linear-gradient(180deg, #3d2008 0%, #2a1505 100%)',
              minHeight: '200px',
              display: 'flex',
              alignItems: 'flex-end',
              padding: '20px 20px 0',
              overflowX: 'auto',
            }}>
              <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end' }}>
                {visible.map((review) => {
                  const color = getBookColor(review.title)
                  const { height, width } = getBookSize(review.title)
                  return (
                    <Link key={review.id} href={`/book/${encodeURIComponent(review.title)}`}>
                      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                        <div
                          style={{
                            width: `${width}px`, height: `${height}px`,
                            background: `linear-gradient(to right, ${color}99 0%, ${color} 15%, ${color}ee 85%, ${color}88 100%)`,
                            borderRadius: '2px 0 0 2px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '-2px 0 5px rgba(0,0,0,0.4)',
                            transition: 'transform 0.2s',
                            cursor: 'pointer',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-12px)' }}
                          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)' }}
                        >
                          <span style={{
                            writingMode: 'vertical-rl', fontSize: '8px',
                            color: 'rgba(255,255,255,0.9)', fontWeight: 'bold',
                            overflow: 'hidden', maxHeight: `${height - 16}px`,
                          }}>
                            {review.title}
                          </span>
                        </div>
                        <div style={{
                          width: '5px', height: `${height}px`,
                          background: 'linear-gradient(to right, #e8e0d0, #f5f0e8)',
                          borderRadius: '0 2px 2px 0',
                        }} />
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* 棚板 */}
            <div style={{
              height: '22px',
              background: 'linear-gradient(180deg, #a06830 0%, #6b4220 100%)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
              display: 'flex', alignItems: 'center', paddingLeft: '20px',
            }}>
              <span style={{ color: '#f5e6d0', fontSize: '11px', opacity: 0.7 }}>
                {reviews.length}冊
              </span>
            </div>
            {/* 底板 */}
            <div style={{
              height: '14px',
              background: 'linear-gradient(180deg, #7a4f28 0%, #5c3a1e 100%)',
              borderRadius: '0 0 4px 4px',
            }} />
          </motion.div>

          {/* もっと読み込む */}
          {visibleCount < reviews.length && (
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={() => setVisibleCount(v => v + 20)}
                style={{
                  padding: '12px 32px',
                  background: 'transparent',
                  border: '1px solid #c8973a',
                  borderRadius: '24px',
                  color: '#c8973a',
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#c8973a'; e.currentTarget.style.color = '#1a1008' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#c8973a' }}
              >
                もっと読み込む
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
