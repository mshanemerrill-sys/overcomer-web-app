import { useEffect, useRef } from 'react'
import { canRenderAd, type AdSurface } from '../lib/advertisingPolicy'

interface SafeAdSlotProps {
  surface: AdSurface
  isPlusSubscriber?: boolean
  className?: string
}

/** Safe, non-personalized AdSense slot. It renders nothing unless policy allows it. */
export default function SafeAdSlot({ surface, isPlusSubscriber = false, className = '' }: SafeAdSlotProps) {
  const slotRef = useRef<HTMLModElement>(null)
  const allowed = canRenderAd({ surface, isPlusSubscriber })

  useEffect(() => {
    if (!allowed) return
    const clientId = import.meta.env.VITE_ADSENSE_CLIENT_ID as string
    const slotId = import.meta.env.VITE_ADSENSE_SLOT_ID as string
    const scriptId = 'overcomer-adsense-script'
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script')
      script.id = scriptId
      script.async = true
      script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + clientId
      script.crossOrigin = 'anonymous'
      document.head.appendChild(script)
    }
    const element = slotRef.current
    if (!element || element.dataset.loaded === 'true') return
    element.dataset.loaded = 'true'
    element.setAttribute('data-ad-client', clientId)
    element.setAttribute('data-ad-slot', slotId)
    element.setAttribute('data-ad-format', 'auto')
    element.setAttribute('data-full-width-responsive', 'true')
    element.setAttribute('data-adtest', import.meta.env.DEV ? 'on' : 'off')
    window.setTimeout(() => {
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch {
        element.remove()
      }
    }, 0)
  }, [allowed])

  if (!allowed) return null
  return <div className={'overcomer-ad-slot ' + className} aria-label='Advertisement'><ins ref={slotRef} className='adsbygoogle' style={{ display: 'block', minHeight: 90 }} /></div>
}