'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Review = {
  id: string
  title: string
  author: string
  genre: string
  comment: string
  rating: number
  created_at: string
}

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

export default function MyPage() {
  const router = useRouter()
  const [reviews, setReviews] = useState<Review[]>([])
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      setEmail(user.email ?? '')
      const { data } = await supabase
        .from('booking')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      setReviews(data ?? [])
      setLoading(false)
    }
    fetchData()
  }, [router])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const days = Math.floor(diff / 86400000)
    if (days === 0) return '今日'
    if (days < 7) return `${days}日前`
    if (days < 30) return `${Math.floor(days / 7)}週間前`
    return `${Math.floor(days / 30)}ヶ月前`
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '80px 20px', color: '#f5e6d0', opacity: 0.6 }}>
      読み込み中...
    </div>
  )

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>

      {/* プロフィール */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: '#2d1f0e',
          border: '1px solid #5c3a1e',
          borderRadius: '16px',
          padding: '28px 32px',
          marginBottom: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #c8973a, #a07028)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px',
          }}>
            👤
          </div>
          <div>
            <p style={{ color: '#f5e6d0', fontSize: '18px', fontWeight: 'bold', marginBottom: '4px' }}>
              {email.split('@')[0]} さんの本棚
            </p>
            <p style={{ color: '#c8973a', fontSize: '13px', opacity: 0.8 }}>
              📮 投稿した本：{reviews.length}冊
            </p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 18px',
            background: 'transparent',
            border: '1px solid #5c3a1e',
            borderRadius: '8px',
            color: '#f5e6d0',
            fontSize: '13px',
            cursor: 'pointer',
            opacity: 0.7,
            whiteSpace: 'nowrap',
          }}
        >
          ログアウト
        </button>
      </motion.div>

      {/* マイ本棚 */}
      {reviews.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ marginBottom: '40px' }}
        >
          <h2 style={{ color: '#c8973a', fontSize: '16px', fontWeight: 'bold', marginBottom: '12px' }}>
            📚 わたしの本棚
          </h2>
          {/* 本棚 */}
          <div style={{
            background: 'linear-gradient(180deg, #3d2008 0%, #2a1505 100%)',
            borderBottom: '8px solid #5c3a1e',
            borderRadius: '4px 4px 0 0',
            padding: '20px 20px 0',
            minHeight: '190px',
            display: 'flex',
            alignItems: 'flex-end',
            overflowX: 'auto',
            boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
          }}>
            <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end' }}>
              {reviews.map((review) => {
                const color = getBookColor(review.title)
                const { height, width } = getBookSize(review.title)
                return (
                  <Link key={review.id} href={`/book/${encodeURIComponent(review.title)}`}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', cursor: 'pointer' }}>
                      <div
                        style={{
                          width: `${width}px`,
                          height: `${height}px`,
                          background: `linear-gradient(to right, ${color}99 0%, ${color} 15%, ${color}ee 85%, ${color}88 100%)`,
                          borderRadius: '2px 0 0 2px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: '-2px 0 5px rgba(0,0,0,0.4)',
                          transition: 'transform 0.2s',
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
        </motion.div>
      )}

      {/* 投稿履歴リスト */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 style={{
          color: '#c8973a', fontSize: '16px', fontWeight: 'bold',
          marginBottom: '16px', borderBottom: '1px solid #5c3a1e', paddingBottom: '12px',
        }}>
          📝 最近おすすめした本
        </h2>

        {reviews.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', opacity: 0.5 }}>
            <p style={{ fontSize: '40px', marginBottom: '12px' }}>📭</p>
            <p style={{ color: '#f5e6d0', fontSize: '14px', marginBottom: '20px' }}>
              まだ投稿がありません
            </p>
            <Link href="/post">
              <button style={{
                padding: '12px 28px',
                background: '#c8973a', color: '#1a1008',
                border: 'none', borderRadius: '8px',
                fontSize: '14px', fontWeight: 'bold', cursor: 'pointer',
              }}>
                最初の本を投稿する 📖
              </button>
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link href={`/book/${encodeURIComponent(review.title)}`} style={{ textDecoration: 'none' }}>
                  <div
                    style={{
                      background: '#2d1f0e',
                      border: '1px solid #3d2810',
                      borderRadius: '10px',
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      cursor: 'pointer',
                      transition: 'border-color 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#c8973a' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#3d2810' }}
                  >
                    {/* 色ドット */}
                    <div style={{
                      width: '12px', height: '44px', flexShrink: 0,
                      background: getBookColor(review.title),
                      borderRadius: '3px',
                    }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ color: '#f5e6d0', fontSize: '14px', fontWeight: 'bold', marginBottom: '2px' }}>
                        {review.title}
                      </p>
                      <p style={{ color: '#c8973a', fontSize: '12px' }}>{review.author}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '13px', marginBottom: '2px' }}>
                        {'⭐'.repeat(review.rating)}
                      </p>
                      <p style={{ color: '#f5e6d0', fontSize: '11px', opacity: 0.4 }}>
                        {timeAgo(review.created_at)}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
