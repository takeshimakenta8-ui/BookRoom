'use client'

import { useState } from 'react'
import Link from 'next/link'

// サンプルデータ
const GENRES = [
  {
    name: '小説',
    icon: '📖',
    books: [
      { id: 1, title: '夜は短し歩けよ乙女', author: '森見登美彦', rating: 5, color: '#c0392b' },
      { id: 2, title: 'コンビニ人間', author: '村田沙耶香', rating: 4, color: '#2980b9' },
      { id: 3, title: '君の膵臓をたべたい', author: '住野よる', rating: 5, color: '#27ae60' },
      { id: 4, title: '蜜蜂と遠雷', author: '恩田陸', rating: 4, color: '#8e44ad' },
      { id: 5, title: '流浪の月', author: '凪良ゆう', rating: 5, color: '#d35400' },
      { id: 6, title: 'かがみの孤城', author: '辻村深月', rating: 4, color: '#16a085' },
      { id: 7, title: '砂の女', author: '安部公房', rating: 4, color: '#2c3e50' },
      { id: 8, title: 'ノルウェイの森', author: '村上春樹', rating: 5, color: '#e74c3c' },
    ],
  },
  {
    name: 'ビジネス',
    icon: '💼',
    books: [
      { id: 9, title: '嫌われる勇気', author: '岸見一郎', rating: 5, color: '#e74c3c' },
      { id: 10, title: 'FACTFULNESS', author: 'ハンス・ロスリング', rating: 5, color: '#3498db' },
      { id: 11, title: '7つの習慣', author: 'コヴィー', rating: 4, color: '#2ecc71' },
      { id: 12, title: 'ゼロ・トゥ・ワン', author: 'ピーター・ティール', rating: 4, color: '#9b59b6' },
      { id: 13, title: 'GIVE & TAKE', author: 'アダム・グラント', rating: 4, color: '#e67e22' },
      { id: 14, title: '思考の整理学', author: '外山滋比古', rating: 5, color: '#1abc9c' },
    ],
  },
  {
    name: '自己啓発',
    icon: '🌱',
    books: [
      { id: 15, title: '夢をかなえるゾウ', author: '水野敬也', rating: 5, color: '#f39c12' },
      { id: 16, title: '多動力', author: '堀江貴文', rating: 4, color: '#e74c3c' },
      { id: 17, title: 'メモの魔力', author: '前田裕二', rating: 4, color: '#2980b9' },
      { id: 18, title: '人を動かす', author: 'カーネギー', rating: 5, color: '#27ae60' },
      { id: 19, title: 'ハーバード流交渉術', author: 'ロジャー・フィッシャー', rating: 4, color: '#8e44ad' },
    ],
  },
]

type Book = {
  id: number
  title: string
  author: string
  rating: number
  color: string
  width?: number
  height?: number
}

// 本ごとにランダムな高さ・幅を決める（シード的に固定）
function getBookSize(id: number) {
  const heights = [130, 145, 155, 140, 160, 135, 150, 148, 138, 152]
  const widths  = [28, 34, 38, 30, 36, 32, 40, 26, 35, 33]
  return {
    height: heights[id % heights.length],
    width:  widths[id % widths.length],
  }
}

function BookSpine({ book }: { book: Book }) {
  const [hovered, setHovered] = useState(false)
  const { height, width } = getBookSize(book.id)

  return (
    <div
      className="relative"
      style={{ display: 'inline-flex', alignItems: 'flex-end' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* 本全体のWrapper */}
      <div
        style={{
          display: 'flex',
          alignItems: 'stretch',
          transform: hovered ? 'translateY(-16px)' : 'translateY(0)',
          transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          cursor: 'pointer',
          filter: hovered ? 'brightness(1.15)' : 'brightness(1)',
        }}
      >
        {/* 背表紙（メイン） */}
        <div
          style={{
            width: `${width}px`,
            height: `${height}px`,
            background: `linear-gradient(
              to right,
              ${book.color}99 0%,
              ${book.color} 15%,
              ${book.color}ee 85%,
              ${book.color}88 100%
            )`,
            borderRadius: '2px 0 0 2px',
            boxShadow: hovered
              ? `-3px 0 8px rgba(0,0,0,0.5), inset 2px 0 6px rgba(255,255,255,0.1)`
              : `-2px 0 5px rgba(0,0,0,0.4), inset 1px 0 3px rgba(255,255,255,0.08)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* 光沢ライン */}
          <div style={{
            position: 'absolute',
            top: 0, left: '4px',
            width: '3px', height: '100%',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.05) 100%)',
            borderRadius: '2px',
          }} />

          {/* 縦書きタイトル */}
          <span
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              fontSize: width > 32 ? '10px' : '8px',
              color: 'rgba(255,255,255,0.95)',
              fontWeight: 'bold',
              lineHeight: 1.3,
              padding: '8px 0',
              overflow: 'hidden',
              maxHeight: `${height - 16}px`,
              textShadow: '0 1px 3px rgba(0,0,0,0.6)',
              letterSpacing: '0.05em',
            }}
          >
            {book.title}
          </span>
        </div>

        {/* ページ部分（側面） */}
        <div
          style={{
            width: '6px',
            height: `${height}px`,
            background: 'linear-gradient(to right, #e8e0d0 0%, #f5f0e8 40%, #ede6d8 100%)',
            borderRadius: '0 2px 2px 0',
            boxShadow: 'inset -1px 0 3px rgba(0,0,0,0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* ページの線 */}
          {Array.from({ length: Math.floor(height / 4) }).map((_, i) => (
            <div key={i} style={{
              height: '1px',
              background: 'rgba(180,170,155,0.4)',
              marginTop: '3px',
            }} />
          ))}
        </div>
      </div>

      {/* ホバーポップアップ */}
      {hovered && (
        <div
          style={{
            position: 'absolute',
            bottom: `${height + 24}px`,
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#2d1f0e',
            border: '1px solid #c8973a',
            borderRadius: '8px',
            padding: '10px 14px',
            width: '170px',
            zIndex: 100,
            boxShadow: '0 8px 24px rgba(0,0,0,0.7)',
            pointerEvents: 'none',
          }}
        >
          {/* 三角形 */}
          <div style={{
            position: 'absolute',
            bottom: '-7px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0, height: 0,
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderTop: '7px solid #c8973a',
          }} />
          <p style={{ color: '#f5e6d0', fontSize: '12px', fontWeight: 'bold', marginBottom: '4px', lineHeight: 1.4 }}>
            {book.title}
          </p>
          <p style={{ color: '#c8973a', fontSize: '11px', marginBottom: '6px' }}>
            {book.author}
          </p>
          <p style={{ fontSize: '13px' }}>
            {'⭐'.repeat(book.rating)}
          </p>
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '40px 20px' }}>
      {/* キャッチコピー */}
      <div className="text-center mb-10">
        <p
          style={{
            color: '#c8973a',
            fontSize: '20px',
            fontStyle: 'italic',
            opacity: 0.9,
            letterSpacing: '0.05em',
          }}
        >
          " あなたのお気に入りを、本棚へ。 "
        </p>
      </div>

      {/* 本棚ユニット全体 */}
      <div
        style={{
          background: 'linear-gradient(to right, #7a4f28 0%, #8b5e32 3%, #8b5e32 97%, #7a4f28 100%)',
          borderRadius: '8px',
          padding: '12px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.7), inset 0 2px 4px rgba(255,255,255,0.1)',
          border: '4px solid #5c3a1e',
        }}
      >
        {/* 棚の天板 */}
        <div style={{
          height: '14px',
          background: 'linear-gradient(180deg, #a06830 0%, #7a4f28 100%)',
          borderRadius: '4px 4px 0 0',
          marginBottom: '0',
          boxShadow: '0 3px 8px rgba(0,0,0,0.4)',
        }} />

        {/* ジャンルごとの段 */}
        {GENRES.map((genre, index) => (
          <div key={genre.name}>
            {/* 本が並ぶエリア */}
            <div
              style={{
                background: 'linear-gradient(180deg, #3d2008 0%, #2a1505 100%)',
                minHeight: '190px',
                display: 'flex',
                alignItems: 'flex-end',
                padding: '20px 20px 0 20px',
                position: 'relative',
                overflowX: 'auto',
                overflowY: 'visible',
              }}
            >
              <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end' }}>
                {genre.books.map((book) => (
                  <Link key={book.id} href={`/book/${book.id}`}>
                    <BookSpine book={book} />
                  </Link>
                ))}
              </div>
            </div>

            {/* 棚板（ジャンル名入り） */}
            <div
              style={{
                height: '28px',
                background: 'linear-gradient(180deg, #a06830 0%, #7a4f28 60%, #6b4220 100%)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '20px',
                paddingRight: '20px',
              }}
            >
              <span style={{
                color: '#f5e6d0',
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.1em',
                textShadow: '0 1px 2px rgba(0,0,0,0.5)',
                opacity: 0.9,
              }}>
                {genre.icon} {genre.name}
              </span>
              <Link
                href={`/genre/${genre.name}`}
                style={{
                  color: '#f5e6d0',
                  fontSize: '11px',
                  opacity: 0.7,
                  textDecoration: 'none',
                }}
                className="hover:opacity-100 transition-opacity"
              >
                もっと見る →
              </Link>
            </div>
          </div>
        ))}

        {/* 棚の底板 */}
        <div style={{
          height: '14px',
          background: 'linear-gradient(180deg, #7a4f28 0%, #5c3a1e 100%)',
          borderRadius: '0 0 4px 4px',
        }} />
      </div>
    </div>
  )
}
