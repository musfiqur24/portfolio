import React from 'react'
// import { useEffect } from 'react'
import { Footer } from './components/Footer/Footer'
import { Header } from './components/Header/Header'
import { Main } from './components/Main/Main'
import { SmoothScroll } from './components/SmoothScroll/SmoothScroll'
import { GlobalStyle } from './styles/global'
import { Analytics } from "@vercel/analytics/react"
import { domAnimation, LazyMotion, MotionConfig } from "framer-motion"
import './styles.css'

function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <GlobalStyle />
          <Header />
          <Main />
          <Analytics />
          <Footer />
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
