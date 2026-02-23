import { Redirect } from '@/components/redirect/Redirect';
import { Button } from '@/components/ui/button';
import QrScanner from 'qr-scanner';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import ChevronLeftIcon from '@assets/svgs/chevron-left.svg?react';
import { SquareArrowOutUpRight } from 'lucide-react';
import { useTourSelectionStore } from '@/store/useTourSelectionStore';

export default function CameraPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState<string>('');

  const isIOSSafari = useRef<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const qrScannerRef = useRef<QrScanner | null>(null);

  const [qrErr, setQrErr] = useState<boolean>(false);
  const [dest, setDest] = useState<string>('');

  const selectedTourId = useTourSelectionStore((s) => s.selected.tourId);

  const stayCallback = () => {
    if (!qrScannerRef.current) return;
    // Initialize Camera
    qrScannerRef.current.start();
    setDest('');
    setCode('');
  };

  useEffect(() => {
    const ua = navigator.userAgent;
    isIOSSafari.current = /iP(ad|hone|od)/.test(ua) && /Safari/.test(ua) && !/CriOS|FxiOS|OPT|EdgiOS|DuckDuckGo/.test(ua);

    QrScanner.hasCamera().then(async (hasCamera) => {
      if (!hasCamera) {
        setQrErr(true);
        return;
      }
      if (!videoRef.current) return;

      const onDecode = (result: QrScanner.ScanResult) => {
        if (!qrScannerRef.current) return;
        qrScannerRef.current.pause();
        setDest(result.data);
      };

      const qrScanner = new QrScanner(videoRef.current, onDecode, {
        preferredCamera: 'environment',
        maxScansPerSecond: 12,
        highlightScanRegion: true,
        highlightCodeOutline: true,
        returnDetailedScanResult: true,

        calculateScanRegion: (video: HTMLVideoElement) => {
          const vw = video.videoWidth || 1280;
          const vh = video.videoHeight || 720;
          const size = Math.floor(Math.min(vw, vh) * 0.7);
          const x = Math.floor((vw - size) / 2);
          const y = Math.floor((vh - size) / 2);
          return {
            x,
            y,
            width: size,
            height: size,

            downScaledWidth: 480,
            downScaledHeight: 480,
          };
        },
      });

      qrScanner.setInversionMode('both');
      qrScanner.setGrayscaleWeights(0.2126, 0.7152, 0.0722, true);

      qrScannerRef.current = qrScanner;
      await qrScannerRef.current.start();
    });

    return () => {
      if (!qrScannerRef.current) return;
      qrScannerRef.current.stop();
      qrScannerRef.current.destroy();
      qrScannerRef.current = null;
      setDest('');
      setCode('');
    };
  }, []);

  useEffect(() => {
    if (!dest) return;

    if (dest.indexOf('/explore/') > -1) {
      const splitDest = dest.split('/');
      const code = splitDest[splitDest.length - 1];
      setCode(code);
    } else {
      if (window.location.host === new URL(dest).host) {
        navigate('/');
      } else {
        window.open(dest, '_blank');
      }
    }

    setDest('');

    const onFocus = () => {
      qrScannerRef.current?.start();
      setDest('');
      window.removeEventListener('focus', onFocus);
    };
    window.addEventListener('focus', onFocus);
  }, [dest, navigate]);

  return (
    <>
      {!qrErr ? (
        <div>
          <div className="absolute z-10 container flex h-15 w-full items-center justify-between px-5">
            <Button
              aria-label="Prev"
              onClick={() => {
                if (selectedTourId === null) {
                  navigate('/tours');
                  return;
                }
                navigate(-1);
              }}
              size="icon"
              variant="ghost"
            >
              <ChevronLeftIcon fill="#fff" className="size-6" />
            </Button>
          </div>
          <div className="bg-background relative flex h-svh items-center justify-center">
            {/* playsInline/muted 유지 (iOS 자동재생 정책 회피) */}
            <video ref={videoRef} className="aspect-video h-full bg-[#171719]" autoPlay playsInline muted />
            <div className="font-head absolute top-3/4 -translate-y-1/2 text-sm font-bold text-white">Please scan the QR code.</div>

            {dest && (
              <div className="fixed bottom-10 z-20 flex items-end justify-center">
                <div className="flex gap-3">
                  <Link
                    to={dest}
                    className="font-head bg-secondary text-secondary-foreground inline-flex items-center justify-center gap-2 rounded-3xl px-3 py-2 text-sm font-medium whitespace-nowrap"
                  >
                    <SquareArrowOutUpRight className="size-4" /> <span>Open Link</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}

      {code && <Redirect code={code} stayCallback={stayCallback} />}
    </>
  );
}
