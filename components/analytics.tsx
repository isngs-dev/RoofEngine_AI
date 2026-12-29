"use client";

import Script from "next/script";
import { useEffect } from "react";
import { ids, track } from "@/lib/analytics";

const tagId = ids.ga4 || ids.ads;

export function Analytics() {
  // One delegated listener covers every CTA, so the CTAs themselves stay server-rendered.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const cta = (e.target as Element).closest?.<HTMLElement>("[data-cta]");
      if (cta) track("cta_click", { location: cta.dataset.cta! });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      {ids.gtm && (
        <Script id="gtm">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${ids.gtm}');`}</Script>
      )}
      {tagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`} />
          <Script id="gtag">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());${[ids.ga4, ids.ads]
            .filter(Boolean)
            .map((id) => `gtag('config','${id}');`)
            .join("")}`}</Script>
        </>
      )}
      {ids.pixel && (
        <Script id="meta-pixel">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${ids.pixel}');fbq('track','PageView');`}</Script>
      )}
    </>
  );
}
