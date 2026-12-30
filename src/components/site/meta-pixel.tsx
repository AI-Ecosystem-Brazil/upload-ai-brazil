import { useEffect } from "react";

import { canTrack, onConsentChange } from "@/lib/consent";

export const META_PIXEL_ID = "1810258256802374";

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __loadMetaPixel?: () => void;
  }
}

/**
 * Meta's official base code, kept in <head> on every route. It is wrapped in
 * a loader so nothing is requested from Meta until advertising tracking is
 * permitted for the visitor (see MetaPixel below). The tag is appended to
 * <head> rather than before the first <script>, which here sits inside the
 * React tree and would break hydration.
 */
export const META_PIXEL_HEAD_SCRIPT = `window.__loadMetaPixel=function(){
if(window.__metaPixelLoaded)return;window.__metaPixelLoaded=true;
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;b.head.appendChild(t)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}', {}, {agent:'lovable'});
fbq('track', 'PageView');
};`;

/** Loads the pixel once advertising tracking is permitted; renders nothing. */
export function MetaPixel() {
  useEffect(() => {
    let active = true;
    const sync = () => {
      void canTrack("advertising").then((allowed) => {
        if (!active) return;
        if (allowed) {
          window.__loadMetaPixel?.();
          window.fbq?.("consent", "grant");
        } else {
          window.fbq?.("consent", "revoke");
        }
      });
    };
    sync();
    const unsubscribe = onConsentChange(sync);
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return null;
}
