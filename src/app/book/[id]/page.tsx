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
  comment: string
  rating: number
  created_at: string
  user_id: string | null
}

// 本の色をタイトルから決める
function getBookColor(title: string) {
  const colors = ['#c0392b','#2980b9','#27ae60','#8e44ad','#d35400','#16a085','#2c3e50','#e74c3c','#f39c12','#1abc9c']
  let hash = 0
  for (let i = 0; i < title.length; i++) hash = title.charCodeAt(i) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <span style={{ fontSize: '16px', letterSpacing: '2px' }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ filter: i <= rating ? 'none' : 'grayscale(1) opacity(0.3)' }}>⭐</span>
      ))}
    </span>
  )
}

export default function BookDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReviews = async () => {
      const { data } = await supabase
        .from('booking')
        .select('*')
        .eq('title', decodeURIComponent(id as string))
        .order('created_at', { ascending: false })

      setReviews(data ?? [])
      setLoading(false)
    }
    fetchReviews()
  }, [id])

  const avgRating = reviews.length
    ? Math.round(reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length)
    : 0

  const bookTitle = reviews[0]?.title ?? decodeURIComponent(id as string)
  const bookAuthor = reviews[0]?.author ?? ''
  const bookGenre = reviews[0]?.genre ?? ''
  const bookColor = getBookColor(bookTitle)

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const days = Math.floor(diff / 86400000)
    if (days === 0) return '今日'
    if (days < 7) return `${days}日前`
    if (days < 30) return `${Math.floor(days / 7)}週間前`
    return `${Math.floor(days / 30)}ヶ月前`
  }

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto', padding: '40px 20px' }}>

      {/* 戻るボタン */}
      <button
        onClick={() => router.back()}
        style={{
          color: '#c8973a', background: 'none', border: 'none',
          cursor: 'pointer', fontSize: '14px', marginBottom: '28px',
          display: 'flex', alignItems: 'center', gap: '6px', opacity: 0.8,
        }}
      >
        ← 本棚に戻る
      </button>

      {loading ? (
        <p style={{ color: '#f5e6d0', textAlign: 'center', opacity: 0.6 }}>読み込み中...</p>
      ) : (
        <>
          {/* 本の情報 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: '#2d1f0e',
              border: '1px solid #5c3a1e',
              borderRadius: '16px',
              padding: '32px',
              marginBottom: '32px',
              display: 'flex',
              gap: '28px',
              alignItems: 'flex-start',
            }}
          >
            {/* 本の表紙（色で表現） */}
            <div style={{
              width: '80px', flexShrink: 0,
              display: 'flex', gap: '0',
            }}>
              {/* 背表紙 */}
              <div style={{
                width: '70px', height: '100px',
                background: `linear-gradient(135deg, ${bookColor} 0%, ${bookColor}bb 100%)`,
                borderRadius: '3px 0 0 3px',
                boxShadow: '-3px 3px 10px rgba(0,0,0,0.5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{
                  writingMode: 'vertical-rl',
                  fontSize: '8px', color: 'rgba(255,255,255,0.9)',
                  fontWeight: 'bold', padding: '4px 0',
                  overflow: 'hidden', maxHeight: '85px',
                }}>
                  {bookTitle}
                </span>
              </div>
              {/* ページ */}
              <div style={{
                width: '8px', height: '100px',
                background: 'linear-gradient(to right, #e8e0d0, #f5f0e8)',
                borderRadius: '0 2px 2px 0',
              }} />
            </div>

            {/* テキスト情報 */}
            <div style={{ flex: 1 }}>
              <span style={{
                background: '#3d2410', color: '#c8973a',
                fontSize: '11px', padding: '3px 10px',
                borderRadius: '20px', fontWeight: 'bold',
                marginBottom: '10px', display: 'inline-block',
              }}>
                {bookGenre}
              </span>
              <h1 style={{
                color: '#f5e6d0', fontSize: '22px',
                fontWeight: 'bold', marginBottom: '6px',
                fontFamily: 'Georgia, serif', lineHeight: 1.4,
              }}>
                {bookTitle}
              </h1>
              <p style={{ color: '#c8973a', fontSize: '14px', marginBottom: '14px' }}>
                {bookAuthor}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <StarDisplay rating={avgRating} />
                <span style={{ color: '#f5e6d0', fontSize: '13px', opacity: 0.7 }}>
                  {reviews.length}人がおすすめ
                </span>
              </div>
            </div>
          </motion.div>

          {/* おすすめボタン */}
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <Link href="/post">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '14px 36px',
                  background: 'linear-gradient(135deg, #c8973a, #a07028)',
                  color: '#1a1008', border: 'none',
                  borderRadius: '30px', fontSize: '15px',
                  fontWeight: 'bold', cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(200,151,58,0.3)',
                }}
              >
                📖 この本をおすすめする
              </motion.button>
            </Link>
          </div>

          {/* コメント一覧 */}
          <div>
            <h2 style={{
              color: '#c8973a', fontSize: '16px',
              fontWeight: 'bold', marginBottom: '20px',
              borderBottom: '1px solid #5c3a1e', paddingBottom: '12px',
            }}>
              💬 みんなのおすすめコメント（{reviews.length}件）
            </h2>

            {reviews.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', opacity: 0.5 }}>
                <p style={{ fontSize: '40px', marginBottom: '12px' }}>📭</p>
                <p style={{ color: '#f5e6d0', fontSize: '14px' }}>
                  まだコメントがありません。最初のおすすめを書いてみましょう！
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {reviews.map((review, i) => (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    style={{
                      background: '#2d1f0e',
                      border: '1px solid #3d2810',
                      borderRadius: '12px',
                      padding: '20px 24px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '34px', height: '34px',
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${bookColor}, ${bookColor}88)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '14px', color: '#fff', fontWeight: 'bold',
                        }}>
                          👤
                        </div>
                        <div>
                          <p style={{ color: '#f5e6d0', fontSize: '13px', fontWeight: 'bold' }}>
                            読者
                          </p>
                          <StarDisplay rating={review.rating} />
                        </div>
                      </div>
                      <span style={{ color: '#f5e6d0', fontSize: '12px', opacity: 0.4 }}>
                        {timeAgo(review.created_at)}
                      </span>
                    </div>
                    <p style={{
                      color: '#f5e6d0', fontSize: '14px',
                      lineHeight: 1.8, opacity: 0.9,
                    }}>
                      {review.comment}
                    </p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
