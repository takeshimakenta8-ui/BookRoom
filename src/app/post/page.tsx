'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

const GENRES = ['小説', 'ビジネス', '自己啓発', '歴史', '科学', '哲学', '漫画', 'その他']

type Step = 'closed' | 'opening' | 'open' | 'closing' | 'done'

export default function PostPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('closed')
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [genre, setGenre] = useState('')
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [loading, setLoading] = useState(false)

  // 本を開くアニメーション開始
  const openBook = () => {
    setStep('opening')
    setTimeout(() => setStep('open'), 600)
  }

  // 投稿して本棚へ収納
  const handleSubmit = async () => {
    if (!title || !author || !genre || !comment || !rating) return
    setLoading(true)
    setStep('closing')

    const { data: { user } } = await supabase.auth.getUser()

    await supabase.from('booking').insert({
      title,
      author,
      genre,
      comment,
      rating,
      user_id: user?.id ?? null,
    })

    setTimeout(() => {
      setStep('done')
      setLoading(false)
      setTimeout(() => router.push('/'), 1200)
    }, 800)
  }

  return (
    <div
      style={{
        minHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
      }}
    >
      {/* タイトル */}
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          color: '#c8973a',
          fontSize: '16px',
          fontStyle: 'italic',
          marginBottom: '36px',
          opacity: 0.85,
        }}
      >
        📖 おすすめの本を書き込んでください
      </motion.p>

      {/* 閉じた本（最初の状態） */}
      {step === 'closed' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          onClick={openBook}
          style={{
            width: '180px',
            height: '240px',
            background: 'linear-gradient(135deg, #c8973a 0%, #a07028 100%)',
            borderRadius: '4px 12px 12px 4px',
            boxShadow: '6px 6px 20px rgba(0,0,0,0.6), inset -4px 0 8px rgba(0,0,0,0.2)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '12px',
            border: '2px solid #8b6020',
            position: 'relative',
            overflow: 'hidden',
          }}
          whileHover={{ scale: 1.05, y: -6 }}
          whileTap={{ scale: 0.97 }}
        >
          {/* 光沢 */}
          <div style={{
            position: 'absolute', top: 0, left: '8px',
            width: '6px', height: '100%',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), rgba(255,255,255,0.05))',
            borderRadius: '4px',
          }} />
          <span style={{ fontSize: '40px' }}>📝</span>
          <span style={{
            color: '#fff',
            fontSize: '14px',
            fontWeight: 'bold',
            textShadow: '0 1px 3px rgba(0,0,0,0.4)',
          }}>
            タップして開く
          </span>
        </motion.div>
      )}

      {/* 開くアニメーション中 */}
      {step === 'opening' && (
        <motion.div
          initial={{ rotateY: 0 }}
          animate={{ rotateY: 90 }}
          transition={{ duration: 0.3 }}
          style={{
            width: '180px', height: '240px',
            background: 'linear-gradient(135deg, #c8973a 0%, #a07028 100%)',
            borderRadius: '4px 12px 12px 4px',
            boxShadow: '6px 6px 20px rgba(0,0,0,0.6)',
          }}
        />
      )}

      {/* 本が開いた状態 */}
      <AnimatePresence>
        {step === 'open' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'flex',
              width: '100%',
              maxWidth: '700px',
              minHeight: '380px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.7)',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
          >
            {/* 左ページ：本の情報 */}
            <div
              style={{
                flex: 1,
                background: 'linear-gradient(to right, #f5edd8 0%, #fdf6e3 100%)',
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                borderRight: '2px solid #d4c4a0',
                boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.08)',
              }}
            >
              <h2 style={{ color: '#5c3a1e', fontSize: '16px', fontWeight: 'bold', marginBottom: '4px', fontFamily: 'Georgia, serif' }}>
                📚 本の情報
              </h2>

              {/* タイトル */}
              <div>
                <label style={{ color: '#7a5230', fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  タイトル *
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="本のタイトルを入力..."
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid #c8a870',
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: '#3d2008',
                    outline: 'none',
                    boxSizing: 'border-box',
                    fontFamily: 'Georgia, serif',
                  }}
                />
              </div>

              {/* 著者 */}
              <div>
                <label style={{ color: '#7a5230', fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  著者名 *
                </label>
                <input
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="著者名を入力..."
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid #c8a870',
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: '#3d2008',
                    outline: 'none',
                    boxSizing: 'border-box',
                    fontFamily: 'Georgia, serif',
                  }}
                />
              </div>

              {/* ジャンル */}
              <div>
                <label style={{ color: '#7a5230', fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  ジャンル *
                </label>
                <select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid #c8a870',
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: genre ? '#3d2008' : '#9a7a50',
                    outline: 'none',
                    boxSizing: 'border-box',
                    fontFamily: 'Georgia, serif',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">ジャンルを選択...</option>
                  {GENRES.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 中央の綴じ目 */}
            <div style={{
              width: '12px',
              background: 'linear-gradient(to right, #c8a870, #e8d4a0, #c8a870)',
              flexShrink: 0,
            }} />

            {/* 右ページ：感想 */}
            <div
              style={{
                flex: 1,
                background: 'linear-gradient(to left, #f5edd8 0%, #fdf6e3 100%)',
                padding: '36px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <h2 style={{ color: '#5c3a1e', fontSize: '16px', fontWeight: 'bold', marginBottom: '4px', fontFamily: 'Georgia, serif' }}>
                ✍️ あなたの感想
              </h2>

              {/* 評価 */}
              <div>
                <label style={{ color: '#7a5230', fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '8px' }}>
                  評価 *
                </label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{
                        fontSize: '28px',
                        cursor: 'pointer',
                        transition: 'transform 0.15s',
                        transform: (hoverRating || rating) >= star ? 'scale(1.2)' : 'scale(1)',
                        filter: (hoverRating || rating) >= star ? 'none' : 'grayscale(1) opacity(0.4)',
                      }}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
              </div>

              {/* コメント */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <label style={{ color: '#7a5230', fontSize: '12px', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                  おすすめコメント *
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="この本の魅力を教えてください..."
                  style={{
                    flex: 1,
                    minHeight: '120px',
                    padding: '10px 12px',
                    background: 'rgba(255,255,255,0.7)',
                    border: '1px solid #c8a870',
                    borderRadius: '6px',
                    fontSize: '14px',
                    color: '#3d2008',
                    outline: 'none',
                    resize: 'none',
                    fontFamily: 'Georgia, serif',
                    lineHeight: 1.7,
                  }}
                />
              </div>

              {/* 投稿ボタン */}
              <motion.button
                onClick={handleSubmit}
                disabled={!title || !author || !genre || !comment || !rating || loading}
                whileHover={title && author && genre && comment && rating ? { scale: 1.03 } : {}}
                whileTap={title && author && genre && comment && rating ? { scale: 0.97 } : {}}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: title && author && genre && comment && rating
                    ? 'linear-gradient(135deg, #c8973a, #a07028)'
                    : '#c8a870',
                  color: '#1a1008',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  cursor: title && author && genre && comment && rating ? 'pointer' : 'not-allowed',
                  opacity: title && author && genre && comment && rating ? 1 : 0.5,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  fontFamily: 'Georgia, serif',
                }}
              >
                {loading ? '📚 本棚に入れています...' : '📚 本棚に入れる'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 完了アニメーション */}
      {step === 'done' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center' }}
        >
          <p style={{ fontSize: '60px', marginBottom: '16px' }}>📚</p>
          <p style={{ color: '#c8973a', fontSize: '20px', fontWeight: 'bold', marginBottom: '8px' }}>
            本棚に入りました！
          </p>
          <p style={{ color: '#f5e6d0', fontSize: '14px', opacity: 0.7 }}>
            トップページに戻ります...
          </p>
        </motion.div>
      )}
    </div>
  )
}
