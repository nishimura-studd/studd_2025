/* eslint-disable @next/next/no-html-link-for-pages */

import type { Metadata } from 'next'

const APP_URL =
  'https://dripdrop.studd.workers.dev/?utm_source=portfolio&utm_medium=referral&utm_campaign=launch'
const ASSETS = '/assets/products/dripdrop'
const TITLE = 'dripdrop'
const DESCRIPTION =
  'レシピを選ぶだけ。注ぐタイミングと量を、タイマーと音声で案内するコーヒー抽出タイマーです。'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/products/dripdrop/'
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: '/products/dripdrop/',
    title: `${TITLE} | studd.`,
    description: DESCRIPTION,
    siteName: 'studd. Portfolio',
    images: [{ url: `${ASSETS}/ogp.png`, width: 1200, height: 630, alt: 'dripdrop' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TITLE} | studd.`,
    description: DESCRIPTION,
    images: [`${ASSETS}/ogp.png`]
  }
}

const STEPS = [
  {
    label: 'Choose',
    title: 'レシピを選ぶ',
    text: '一覧から、今日淹れたいレシピを選びます。'
  },
  {
    label: 'Prepare',
    title: '準備する',
    text: '豆量や湯温を確認し、チェックリストに沿って道具をそろえます。'
  },
  {
    label: 'Pour',
    title: '声に合わせて注ぐ',
    text: '注ぐタイミングと量を音声でお知らせします。画面を見続ける必要はありません。'
  },
  {
    label: 'Taste',
    title: '味を振り返る',
    text: '次の一杯をどうしたいかを選ぶと、次回の挽き目や湯量を少しだけ調整します。'
  }
]

const FEATURES = [
  {
    title: '画面を、コーヒーサーバーに',
    text: '抽出が始まると、画面全体がサーバーに変わります。1秒ごとに雫が落ち、液面が次の目盛りへ向かって上がるので、進み具合がひと目で分かります。液面の揺れは Canvas で描いています。'
  },
  {
    title: '録音を使わない、声と音',
    text: '手順の読み上げには Web Speech API、カウントや切り替わりの音には Web Audio API を使い、すべてブラウザの機能で鳴らしています。'
  },
  {
    title: 'AI に任せる範囲を決める',
    text: '味の振り返りでは、挽き目と湯量のどちらを動かすかを AI（Claude）が選びます。動かす向きと量、上限はアプリが決めるので、提案が極端になりません。'
  },
  {
    title: 'ホーム画面から、すぐ淹れられる',
    text: 'PWA に対応しているので、ホーム画面に追加すればアプリのように開けます。電波が届かない場所でも、最後まで淹れられます。味の振り返りも、ネットワークにつながらないときは AI の代わりにアプリの基本ルールで調整を提案します。'
  }
]

const TAGS = ['Nuxt 4', 'TypeScript', 'Cloudflare Workers', 'Claude API', 'PWA']

const h2Style = {
  color: 'var(--foreground)',
  lineHeight: '32px',
  transform: 'translateY(-3px)',
  marginBottom: '40px'
}

const textStyle = {
  color: 'var(--foreground-muted)',
  lineHeight: '28px',
  marginBottom: 0
}

function AppLink() {
  return (
    <a
      href={APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-sm font-light underline hover:opacity-70 transition-opacity duration-200"
      style={{color: 'var(--foreground)'}}
    >
      アプリを開く
      <svg className="w-4 h-4" style={{marginLeft: '8px'}} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
      </svg>
    </a>
  )
}

export default function DripdropPage() {
  return (
    <div className="theme-dark min-h-screen flex justify-center pt-8 md:pt-10" style={{background: 'var(--background)'}}>
      <div className="max-w-4xl w-full" style={{paddingLeft: '24px', paddingRight: '24px'}}>
        <div style={{marginBottom: '100px'}}>
          <nav style={{height: '20px', alignItems: 'baseline'}}>
            <a
              href="/"
              className="text-sm font-light hover:opacity-70 transition-opacity duration-200 flex items-center"
              style={{
                color: 'var(--foreground)',
                lineHeight: '20px',
                transform: 'translateX(-2px)',
                textDecoration: 'none'
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '8px'}} aria-hidden="true">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
              Home
            </a>
          </nav>
        </div>

        <header style={{marginBottom: '60px'}}>
          <p style={{fontSize: '12px', color: 'var(--foreground-subtle)', marginBottom: '20px'}}>Coffee brew timer</p>
          <h1 className="text-3xl md:text-5xl" style={{color: 'var(--foreground)', lineHeight: '48px', transform: 'translateY(-6px)', marginBottom: '20px'}}>dripdrop</h1>
          <p className="text-sm md:text-base" style={textStyle}>レシピを選ぶだけ。あとは声が案内します。</p>
        </header>

        {/* 音声付きのため自動再生はしない */}
        <video
          className="block w-full"
          style={{aspectRatio: '16 / 9', border: '1px solid var(--border)'}}
          src={`${ASSETS}/promo-v2.mp4`}
          poster={`${ASSETS}/poster.jpg`}
          width={1920}
          height={1080}
          controls
          playsInline
          preload="metadata"
          aria-label="dripdrop のプロモーションムービー"
        />
        <div style={{marginTop: '20px', marginBottom: '100px'}}>
          <AppLink />
        </div>

        <div className="flex flex-col gap-16 md:gap-24">
          <section>
            <h2 className="text-xl md:text-2xl" style={h2Style}>Overview</h2>
            <div className="flex flex-col gap-7 ml-3 md:ml-5">
              <p className="text-sm md:text-base" style={textStyle}>
                dripdrop は、ハンドドリップの手順をタイマーと音声で案内する Web アプリです。登録なしで、無料で使えます。
              </p>
              <p className="text-sm md:text-base" style={textStyle}>
                きっかけは、自分でコーヒーを淹れるときのちょっとした不便さでした。レシピを変えると手順を忘れてしまう。抽出量を確認していると、時間を見落としてしまう。そこで、視線を動かさなくても次にすることが分かるように、手順とタイミングを声で伝える仕組みにしました。
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl" style={h2Style}>How it works</h2>
            <ol className="grid md:grid-cols-2 md:gap-x-10 list-none">
              {STEPS.map((step, index) => (
                <li key={step.label} style={{borderTop: '1px solid var(--border)', padding: '20px 0 40px'}}>
                  <p style={{fontSize: '12px', color: 'var(--foreground-subtle)', marginBottom: '12px'}}>
                    {String(index + 1).padStart(2, '0')} {step.label}
                  </p>
                  <h3 style={{fontSize: '18px', lineHeight: '28px', marginBottom: '8px'}}>{step.title}</h3>
                  <p style={{...textStyle, fontSize: '14px'}}>{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl" style={h2Style}>Design &amp; Tech</h2>
            <div className="flex flex-col gap-10 ml-3 md:ml-5">
              {FEATURES.map((feature) => (
                <div key={feature.title}>
                  <h3 style={{fontSize: '18px', lineHeight: '28px', marginBottom: '8px'}}>{feature.title}</h3>
                  <p className="text-sm md:text-base" style={textStyle}>{feature.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3" style={{marginTop: '80px'}}>
          {TAGS.map((tag) => (
            <span key={tag} className="text-xs font-light" style={{color: 'var(--foreground-muted)', lineHeight: '16px'}}>
              #{tag}
            </span>
          ))}
        </div>
        <div style={{borderTop: '1px solid var(--border)', marginTop: '20px', padding: '40px 0 100px'}}>
          <AppLink />
        </div>
      </div>
    </div>
  )
}
