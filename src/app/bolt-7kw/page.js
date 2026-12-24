'use client'

import { useEffect } from 'react'
import { trackOutbound, EVENTS } from '@/src/utils/analytics'

// Tracked short link for the Bolt.Earth Blaze AC 7kW collaboration. The query
// string (UTMs, coupon) is exactly what Bolt.Earth supplied, including the
// stray "+" in utm_source: their reports match on it, so do not tidy it.
const DESTINATION =
  'https://bolt.earth/ev-charging-products/4-wheeler-chargers/blaze-ac-7kw?utm_source=social_media_influencer+&utm_medium=evgyanac7_yt&utm_campaign=blaze_ac&hideChrome=true&coupon=EVGYANAC7'

// Longest a visitor waits if gtag.js is slow or blocked.
const MAX_WAIT_MS = 2000

export default function Bolt7kwRedirect() {
  useEffect(() => {
    let left = false
    const go = () => {
      if (left) return
      left = true
      // replace, not href: otherwise Back lands here and bounces again.
      window.location.replace(DESTINATION)
    }

    // The event only leaves the browser once gtag.js has loaded, so move on
    // when GA4 confirms it was sent rather than after a fixed delay, which
    // on a slow phone would drop the click.
    trackOutbound(EVENTS.PARTNER_CLICK, {
      partner: 'bolt-earth',
      product: 'Blaze AC 7kW',
      link_type: 'collaboration',
      event_callback: go,
    })

    const timer = setTimeout(go, MAX_WAIT_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <p style={{ fontFamily: 'sans-serif', padding: 20 }}>
      Redirecting to Bolt.Earth… <a href={DESTINATION}>Continue</a>
    </p>
  )
}
