'use client'

import Link from 'next/link'

export default function Header() {
  return (
    <header
      style={{
        background: 'linear-gradient(180deg, #0d0804 0%, #1a1008 100%)',
        borderBottom: '2px solid #5c3a1e',
      }}
      className="sticky top-0 z-50 px-6 py-4"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* ロゴ */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">📚</span>
          <span
            className="text-2xl font-bold tracking-wider group-hover:opacity-80 transition-opacity"
            style={{ color: '#c8973a', fontFamily: 'Georgia, serif' }}
          >
            BookRoom
          </span>
        </Link>

        {/* ナビゲーション */}
        <nav className="flex items-center gap-4">
          <Link
            href="/post"
            className="px-4 py-2 rounded-lg text-sm font-bold transition-all hover:scale-105"
            style={{
              background: '#c8973a',
              color: '#1a1008',
            }}
          >
            ＋ 本を投稿する
          </Link>
          <Link
            href="/mypage"
            className="px-4 py-2 rounded-lg text-sm border transition-all hover:opacity-80"
            style={{
              borderColor: '#c8973a',
              color: '#c8973a',
            }}
          >
            👤 マイページ
          </Link>
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg text-sm border transition-all hover:opacity-80"
            style={{
              borderColor: '#5c3a1e',
              color: '#f5e6d0',
              opacity: 0.7,
            }}
          >
            ログイン
          </Link>
        </nav>
      </div>
    </header>
  )
}
