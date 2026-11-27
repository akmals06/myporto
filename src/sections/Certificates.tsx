import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Paper } from '../components/Paper';
import { sertifikat } from '../data/site';
import type { Penghargaan } from '../data/site';
import { Modal } from '../components/Modal';
import { ScribbleLine, RibbonMedalDoodle } from '../components/Doodles';

export function Certificates() {
  const track = useRef<HTMLDivElement>(null);
  const [lihat, set_lihat] = useState<Penghargaan | null>(null);

  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const hasDraggedRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!track.current) return;
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    scrollLeftRef.current = track.current.scrollLeft;
    hasDraggedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !track.current) return;
    const delta = e.clientX - startXRef.current;
    if (Math.abs(delta) > 8) {
      hasDraggedRef.current = true;
      track.current.scrollLeft = scrollLeftRef.current - delta;
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 60);
  };

  const handleCardClick = (item: Penghargaan) => {
    if (hasDraggedRef.current) return;
    set_lihat(item);
  };

  const geser = (arah: number) => {
    const el = track.current;
    if (el) {
      const scrollAmount = arah * 340;
      gsap.to(el, {
        scrollLeft: el.scrollLeft + scrollAmount,
        duration: 0.45,
        ease: 'power2.out',
      });
    }
  };

  return (
    <Paper id="certificates" warna="#cff24d" above="#faf5eb" seed={167}>
      <div className="cert-grid page-width relative">
        <div className="cert-heading">
          <span className="eyebrow">05. CERTIFICATES ⟶</span>
          <div className="cert-title-wrap relative">
            <h2>
              CERTI-<br />
              FICATES
            </h2>
            <div className="absolute top-1 right-2" aria-hidden="true">
              <RibbonMedalDoodle width={34} height={46} color="#161615" />
            </div>
          </div>
          <div className="cert-scribble-wrap" aria-hidden="true">
            <ScribbleLine width={100} height={14} color="#161615" />
            <p className="hand-small">
              VALIDATED SKILLS &amp;<br />
              PROFESSIONAL CERTIFICATIONS.
            </p>
          </div>
        </div>

        <div className="cert-area relative">
          <div className="cert-toolbar">
            <span className="cert-count-tag">{sertifikat.length} VERIFIED CREDENTIALS</span>
            <div className="carousel-actions">
              <button
                type="button"
                aria-label="Previous certificates"
                onClick={() => geser(-1)}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next certificates"
                onClick={() => geser(1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div
            className="cert-track"
            ref={track}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {sertifikat.map((item, index) => (
              <button
                type="button"
                id={`cert-${item.id}`}
                className={`cert-card cert-card-${index % 2}`}
                key={item.id}
                onClick={() => handleCardClick(item)}
                aria-label={`View details: ${item.judul}`}
              >
                <span className="tape cert-tape" aria-hidden="true" />

                <div className="cert-top-badge">
                  <span className="cert-badge-tag">{item.badge}</span>
                </div>

                <div className="cert-art">
                  <img
                    src={item.berkas}
                    alt={item.judul}
                    className="cert-img"
                    width={640}
                    height={450}
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                <span className="cert-caption">
                  <span className="cert-caption-text">
                    <strong>{item.judul}</strong>
                    <small>{item.keterangan}</small>
                  </span>
                  <span className="cert-arrow-icon" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="cert-keep-growing" aria-hidden="true">
            <span>VERIFIED ✦</span>
          </div>
        </div>
      </div>

      {/* Modal for Certificate Detail */}
      {lihat && (
        <Modal title={lihat.judul} onClose={() => set_lihat(null)}>
          <div className="cert-modal-cover-wrap">
            <img
              className="modal-image cert-modal-img"
              src={lihat.berkas}
              alt={lihat.judul}
            />
          </div>
          <span className="eyebrow">{lihat.badge}</span>
          <h2>{lihat.judul}</h2>
          <p>{lihat.deskripsi}</p>
          {lihat.credentialId && (
            <p className="cert-modal-meta mb-1">
              <strong>Credential / No:</strong> {lihat.credentialId}
            </p>
          )}
          <p className="cert-modal-meta">
            <strong>Publisher / Date:</strong> {lihat.keterangan}
          </p>
        </Modal>
      )}
    </Paper>
  );
}

export default Certificates;
