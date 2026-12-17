import React, { useState } from 'react';
import { Download, Play, Share, Smartphone, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card' | 'footer';
  onReplaySplash?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
  onReplaySplash,
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  const handlePrimaryClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) return;
    }
    setShowGuideModal(true);
  };

  if (isInstalled && variant !== 'footer' && !onReplaySplash) {
    return null;
  }

  return (
    <>
      {variant === 'card' ? (
        <div className="rounded-2xl bg-gradient-to-br from-[#181326] via-[#261B3D] to-[#181326] p-4 text-white space-y-3 border border-white/10">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="ZARIFLY App"
              className="w-11 h-11 rounded-xl border border-white/15 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">ZARIFLY Mobile App</p>
              <p className="text-[11px] text-[#C8BEDF] truncate">
                {isInstalled ? 'Installed on your device' : 'Fast Checkout · Offline Ready'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!isInstalled && (
              <button
                type="button"
                onClick={handlePrimaryClick}
                className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-gradient-to-r from-[#FF4D8D] to-[#7C3AED] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:brightness-105 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isInstallable ? 'Install App' : 'Get App'}</span>
              </button>
            )}
            {onReplaySplash && (
              <button
                type="button"
                onClick={onReplaySplash}
                className="min-h-[40px] px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                title="Preview Animated Splash Screen"
              >
                <Play className="w-3.5 h-3.5 text-[#E2B76B]" />
                <span>Intro</span>
              </button>
            )}
          </div>
        </div>
      ) : variant === 'footer' ? (
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {!isInstalled && (
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="min-h-[40px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/18 border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#E2B76B]" />
              <span>{isInstallable ? 'Install ZARIFLY App' : 'Get Mobile App / APK'}</span>
            </button>
          )}
          {onReplaySplash && (
            <button
              type="button"
              onClick={onReplaySplash}
              className="min-h-[40px] px-4 py-2 rounded-full bg-transparent hover:bg-white/10 border border-white/10 text-[#C8BEDF] hover:text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3 text-[#E2B76B]" />
              <span>Replay Splash</span>
            </button>
          )}
        </div>
      ) : !isInstalled ? (
        <button
          type="button"
          onClick={handlePrimaryClick}
          className="min-h-[40px] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#7C3AED] px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-105 transition-all whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Install App</span>
        </button>
      ) : null}

      {showGuideModal && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#181326]/65 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-[#EDE9FE] space-y-5 text-[#181326]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/pwa-192x192.png"
                  alt="ZARIFLY"
                  className="w-12 h-12 rounded-2xl shadow-sm shrink-0"
                />
                <div>
                  <h3 className="text-lg font-extrabold text-[#181326]">ZARIFLY Mobile App</h3>
                  <p className="text-xs text-[#6B6180]">
                    Install directly on your phone · Zero store wait
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="Close app install guide"
                className="w-9 h-9 rounded-full bg-[#F3EEFF] text-[#7C3AED] flex items-center justify-center hover:bg-[#EDE9FE]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="rounded-2xl bg-[#FAFAFF] border border-[#EDE9FE] p-4 space-y-2 text-sm text-[#4B445C]">
                <p className="font-bold text-[#181326] flex items-center gap-2">
                  <Share className="w-4 h-4 text-[#7C3AED]" />
                  Install on iPhone / iPad (Safari)
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs leading-relaxed">
                  <li>
                    Tap the <strong>Share</strong> icon in Safari&apos;s toolbar.
                  </li>
                  <li>
                    Scroll down and select <strong>Add to Home Screen</strong>.
                  </li>
                  <li>Tap <strong>Add</strong> to launch ZARIFLY with the animated intro.</li>
                </ol>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#FAFAFF] border border-[#EDE9FE] p-4 space-y-2 text-sm text-[#4B445C]">
                <p className="font-bold text-[#181326] flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#FF4D8D]" />
                  {isAndroid ? 'Install on Android Phone' : 'Install on Android / Desktop'}
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs leading-relaxed">
                  <li>
                    Open your browser menu (<strong>⋮</strong> in Chrome or Edge).
                  </li>
                  <li>
                    Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                  </li>
                  <li>
                    Full Capacitor Android source (<code>/android</code>) and APK workflow are also
                    included in the project for Play Store / direct <code>.apk</code> builds.
                  </li>
                </ol>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await install();
                    if (ok) setShowGuideModal(false);
                  }}
                  className="flex-1 min-h-[44px] rounded-full bg-gradient-to-r from-[#FF4D8D] to-[#7C3AED] text-white text-xs font-bold uppercase tracking-wider hover:brightness-105"
                >
                  Install Now
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="flex-1 min-h-[44px] rounded-full bg-[#F3EEFF] text-[#7C3AED] text-xs font-bold hover:bg-[#EDE9FE]"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-16 lg:top-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#181326] border border-[#E2B76B]/40 px-4 py-2 text-xs font-semibold text-white shadow-xl whitespace-nowrap"
    >
      <span>Offline Mode — Showing saved boutique catalog</span>
    </div>
  );
};
