'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

type Mode = 'login' | 'register'

export default function LoginPage() {
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // メール・パスワードでログイン
  const handleEmailLogin = async () => {
    setLoading(true)
    setError('')
    setMessage('')

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError('メールアドレスまたはパスワードが違います')
      } else {
        router.push('/')
      }
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setError('登録に失敗しました。もう一度お試しください')
      } else {
        setMessage('確認メールを送りました！メールを確認してください📩')
      }
    }
    setLoading(false)
  }

  // Googleでログイン
  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/` },
    })
    if (error) setError('Googleログインに失敗しました')
  }

  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: '#2d1f0e',
          border: '1px solid #5c3a1e',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* ロゴ */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ fontSize: '36px', marginBottom: '8px' }}>📚</p>
          <h1
            style={{
              color: '#c8973a',
              fontSize: '24px',
              fontWeight: 'bold',
              fontFamily: 'Georgia, serif',
              marginBottom: '6px',
            }}
          >
            BookRoom
          </h1>
          <p style={{ color: '#f5e6d0', fontSize: '13px', opacity: 0.6 }}>
            あなたのお気に入りを、本棚へ。
          </p>
        </div>

        {/* タブ */}
        <div
          style={{
            display: 'flex',
            background: '#1a1008',
            borderRadius: '8px',
            padding: '4px',
            marginBottom: '28px',
          }}
        >
          {(['login', 'register'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setMode(m); setError(''); setMessage('') }}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
                transition: 'all 0.2s',
                background: mode === m ? '#c8973a' : 'transparent',
                color: mode === m ? '#1a1008' : '#f5e6d0',
                opacity: mode === m ? 1 : 0.6,
              }}
            >
              {m === 'login' ? 'ログイン' : '新規登録'}
            </button>
          ))}
        </div>

        {/* フォーム */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* メールアドレス */}
          <div>
            <label style={{ color: '#f5e6d0', fontSize: '13px', opacity: 0.8, display: 'block', marginBottom: '6px' }}>
              メールアドレス
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              style={{
                width: '100%',
                padding: '12px 14px',
                background: '#1a1008',
                border: '1px solid #5c3a1e',
                borderRadius: '8px',
                color: '#f5e6d0',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* パスワード */}
          <div>
            <label style={{ color: '#f5e6d0', fontSize: '13px', opacity: 0.8, display: 'block', marginBottom: '6px' }}>
              パスワード
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              onKeyDown={(e) => e.key === 'Enter' && handleEmailLogin()}
              style={{
                width: '100%',
                padding: '12px 14px',
                background: '#1a1008',
                border: '1px solid #5c3a1e',
                borderRadius: '8px',
                color: '#f5e6d0',
                fontSize: '14px',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          {/* エラー・メッセージ */}
          {error && (
            <p style={{ color: '#e74c3c', fontSize: '13px', textAlign: 'center' }}>
              ⚠️ {error}
            </p>
          )}
          {message && (
            <p style={{ color: '#2ecc71', fontSize: '13px', textAlign: 'center' }}>
              ✅ {message}
            </p>
          )}

          {/* ログイン/登録ボタン */}
          <button
            onClick={handleEmailLogin}
            disabled={loading || !email || !password}
            style={{
              width: '100%',
              padding: '13px',
              background: loading || !email || !password ? '#5c3a1e' : '#c8973a',
              color: '#1a1008',
              border: 'none',
              borderRadius: '8px',
              fontSize: '15px',
              fontWeight: 'bold',
              cursor: loading || !email || !password ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              opacity: loading || !email || !password ? 0.5 : 1,
            }}
          >
            {loading ? '処理中...' : mode === 'login' ? 'ログインする' : '登録する'}
          </button>

          {/* 区切り線 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ flex: 1, height: '1px', background: '#5c3a1e' }} />
            <span style={{ color: '#f5e6d0', fontSize: '12px', opacity: 0.5 }}>または</span>
            <div style={{ flex: 1, height: '1px', background: '#5c3a1e' }} />
          </div>

          {/* Googleボタン */}
          <button
            onClick={handleGoogleLogin}
            style={{
              width: '100%',
              padding: '13px',
              background: '#fff',
              color: '#333',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'opacity 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            <svg width="18" height="18" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.29-8.16 2.29-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Googleでログイン
          </button>
        </div>
      </div>
    </div>
  )
}
