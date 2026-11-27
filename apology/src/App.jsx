// React hooks:
// - useState: tracks current spread (-1 = cover, 0..11 = spreads), active 3D flip,
//   touch start X for swipe/slide gestures, and which peek-note is open in full view.
// - useEffect: enables Left/Right arrow keys on desktop.
import { useEffect, useState } from "react";
import "./App.css";

// Import photos and videos directly from src/assets/ so Vite bundles them cleanly
import img1 from "./assets/WhatsApp Image 2026-11-25 at 9.43.20 AM.jpeg";
import img2 from "./assets/WhatsApp Image 2026-11-25 at 9.43.29 AM.jpeg";
import img3 from "./assets/WhatsApp Image 2026-11-27 at 11.44.05 AM.jpeg";
import img4 from "./assets/WhatsApp Image 2026-11-27 at 11.44.13 AM.jpeg";
import img5 from "./assets/WhatsApp Image 2026-11-27 at 11.44.13 AM (1).jpeg";
import img6 from "./assets/WhatsApp Image 2026-11-27 at 11.44.14 AM.jpeg";
import img7 from "./assets/WhatsApp Image 2026-11-27 at 11.44.14 AM (1).jpeg";
import img8 from "./assets/WhatsApp Image 2026-11-27 at 12.08.39 PM.jpeg";
import img9 from "./assets/WhatsApp Image 2026-11-27 at 12.08.41 PM.jpeg";
import img10 from "./assets/WhatsApp Image 2026-11-27 at 12.08.41 PM (1).jpeg";
import img11 from "./assets/WhatsApp Image 2026-11-27 at 12.08.41 PM (2).jpeg";
import img12 from "./assets/WhatsApp Image 2026-11-27 at 12.08.41 PM (3).jpeg";
import img13 from "./assets/WhatsApp Image 2026-11-27 at 12.08.41 PM (4).jpeg";
import img14 from "./assets/WhatsApp Image 2026-11-27 at 12.08.41 PM (5).jpeg";
import img15 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM.jpeg";
import img16 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (1).jpeg";
import img17 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (2).jpeg";
import img18 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (3).jpeg";
import img19 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (4).jpeg";
import img20 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (5).jpeg";
import img21 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (6).jpeg";
import img22 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (7).jpeg";
import img23 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (8).jpeg";
import img24 from "./assets/WhatsApp Image 2026-11-27 at 12.08.46 PM (9).jpeg";
import img25 from "./assets/WhatsApp Image 2026-11-27 at 12.10.43 PM.jpeg";
import img26 from "./assets/WhatsApp Image 2026-11-27 at 12.10.43 PM (1).jpeg";
import img27 from "./assets/WhatsApp Image 2026-11-27 at 12.10.43 PM (2).jpeg";
import img28 from "./assets/WhatsApp Image 2026-11-27 at 12.10.56 PM.jpeg";
import img29 from "./assets/WhatsApp Image 2026-11-27 at 3.48.23 PM.jpeg";
import vid1 from "./assets/WhatsApp Video 2026-11-27 at 11.44.04 AM.mp4";
import vid2 from "./assets/WhatsApp Video 2026-11-27 at 11.44.11 AM.mp4";
import vid3 from "./assets/WhatsApp Video 2026-11-27 at 12.08.46 PM.mp4";
import vid4 from "./assets/WhatsApp Video 2026-11-27 at 12.08.46 PM (1).mp4";

const TOTAL_SPREADS = 13;

// Polaroid photos split across two pages
const PHOTOS_PAGE_1 = [
  { src: img1, caption: "us 🤍", tilt: "-3deg" },
  { src: img2, caption: "that smile", tilt: "2.5deg" },
  { src: img3, caption: "my favourite", tilt: "-2deg" },
  { src: img4, caption: "these moments", tilt: "3deg" },
];

const PHOTOS_PAGE_2 = [
  { src: img5, caption: "always real", tilt: "-2.5deg" },
  { src: img6, caption: "with you", tilt: "2deg" },
  { src: img7, caption: "never forgot", tilt: "-1.5deg" },
  { src: img8, caption: "my favourite", tilt: "3deg" },
];

const MORE_PHOTOS_PAGE_1 = [
  { src: img15, caption: "more of us", tilt: "-2deg" },
  { src: img16, caption: "this smile", tilt: "2deg" },
  { src: img17, caption: "our memories", tilt: "-3deg" },
  { src: img18, caption: "still real", tilt: "2.5deg" },
];

const MORE_PHOTOS_PAGE_2 = [
  { src: img19, caption: "the good days", tilt: "-1.5deg" },
  { src: img20, caption: "with you", tilt: "3deg" },
  { src: img21, caption: "never forgotten", tilt: "-2.5deg" },
  { src: img22, caption: "us always", tilt: "2deg" },
];

const MORE_PHOTOS_PAGE_3 = [
  { src: img23, caption: "my favourite", tilt: "-3deg" },
  { src: img24, caption: "these moments", tilt: "1.5deg" },
  { src: img25, caption: "only you", tilt: "-2deg" },
  { src: img26, caption: "stay", tilt: "3deg" },
];

const MORE_PHOTOS_PAGE_4 = [
  { src: img27, caption: "come back", tilt: "-1.5deg" },
  { src: img28, caption: "our story", tilt: "2.5deg" },
  { src: img9, caption: "remember this", tilt: "-2deg" },
  { src: img10, caption: "you and me", tilt: "2.5deg" },
];

const MORE_PHOTOS_PAGE_5 = [
  { src: img11, caption: "these moments", tilt: "-3deg" },
  { src: img12, caption: "still us", tilt: "1.5deg" },
  { src: img13, caption: "my person", tilt: "-2.5deg" },
  { src: img14, caption: "always you", tilt: "3.5deg" },
];

// Floating petals & matcha leaves
const FLOATING_ITEMS = [
  { symbol: "🌹", left: "8%", delay: "0s", duration: "14s" },
  { symbol: "🍃", left: "26%", delay: "2.5s", duration: "16s" },
  { symbol: "🌸", left: "50%", delay: "5s", duration: "13s" },
  { symbol: "🍃", left: "72%", delay: "1.2s", duration: "17s" },
  { symbol: "🌹", left: "90%", delay: "3.8s", duration: "15s" },
];

// Pinterest sticky note with washi tape
function StickyNote({ children, color = "matcha", tilt = "-2deg" }) {
  return (
    <div
      className={`sticky-note sticky-${color}`}
      style={{ transform: `rotate(${tilt})` }}
    >
      <span className="washi-tape" aria-hidden="true" />
      {children}
    </div>
  );
}

// Pressed flower stuck to a corner of a page with tiny washi tape
function PressedFlower({ flower, position }) {
  return (
    <span className={`pressed-flower ${position}`} aria-hidden="true">
      <span className="flower-tape" />
      {flower}
    </span>
  );
}

// Polaroid photo with washi tape
function PolaroidPhoto({ photo, onOpenMedia }) {
  return (
    <figure className="polaroid-card" style={{ transform: `rotate(${photo.tilt})` }}>
      <span className="washi-tape washi-rose" aria-hidden="true" />
      <button
        type="button"
        className="media-image-trigger"
        onClick={(event) => {
          event.stopPropagation();
          onOpenMedia({ type: "image", src: photo.src, alt: photo.caption });
        }}
        aria-label={`View ${photo.caption} full size`}
      >
        <img src={photo.src} alt={photo.caption} decoding="async" />
      </button>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

// Small polaroid tucked inline between journal entries — feels like a photo
// slipped between pages of a diary. Accepts src, caption, tilt, and align
// (left / right / center) so photos feel naturally scattered.
function NotePhoto({
  src,
  caption,
  tilt = "-3deg",
  align = "right",
  onOpenMedia,
  pointed = false,
}) {
  return (
    <figure
      className={`note-photo note-photo-${align}`}
      style={{ transform: `rotate(${tilt})` }}
    >
      <span className="washi-tape washi-rose" aria-hidden="true" />
      {pointed && (
        <span className="photo-point-arrow" aria-hidden="true">
          ↓
        </span>
      )}
      <button
        type="button"
        className="media-image-trigger"
        onClick={(event) => {
          event.stopPropagation();
          onOpenMedia({ type: "image", src, alt: caption });
        }}
        aria-label={`View ${caption} full size`}
      >
        <img src={src} alt={caption} decoding="async" />
      </button>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function VideoPreview({ src, videoClassName, onOpenMedia }) {
  return (
    <div className="video-preview">
      <video
        className={videoClassName}
        src={src}
        controls
        autoPlay
        muted
        playsInline
        preload="metadata"
      />
      <VideoExpandButton src={src} onOpenMedia={onOpenMedia} />
    </div>
  );
}

function VideoExpandButton({ src, onOpenMedia }) {
  return (
    <button
      type="button"
      className="video-expand-button"
      aria-label="View video full size"
      onClick={(event) => {
        event.stopPropagation();
        onOpenMedia({ type: "video", src });
      }}
    >
      ⛶
    </button>
  );
}

function MediaLightbox({ media, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="media-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={media.type === "image" ? "Photo full view" : "Video full view"}
      onClick={onClose}
      onTouchStart={(event) => event.stopPropagation()}
      onTouchEnd={(event) => event.stopPropagation()}
    >
      <div className="media-lightbox-content" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          className="media-lightbox-close"
          aria-label="Close full view"
          onClick={onClose}
        >
          ✕
        </button>
        {media.type === "image" ? (
          <img className="media-lightbox-image" src={media.src} alt={media.alt} />
        ) : (
          <video
            className="media-lightbox-video"
            src={media.src}
            controls
            autoPlay
            muted
            playsInline
          />
        )}
      </div>
      <span className="media-lightbox-hint">tap outside or press Esc to close</span>
    </div>
  );
}

// A sticky note tab that peeks from the top of a page.
// Clicking it opens a full-screen overlay showing the full note.
// Clicking the overlay (or the ✕) dismisses it.
function PeekNote({ label, color = "butter", tilt = "-3deg", fullText, onStop }) {
  const [open, setOpen] = useState(false);

  function openNote(e) {
    e.stopPropagation(); // prevent the page-turn handler from firing
    setOpen(true);
    if (onStop) onStop(e);
  }

  function closeNote(e) {
    e.stopPropagation();
    setOpen(false);
  }

  return (
    <>
      {/* The little tab that sticks out of the top of the page */}
      <button
        type="button"
        className={`peek-tab sticky-${color}`}
        style={{ "--note-tilt": tilt }}
        onClick={openNote}
        aria-label={`Open sticky note: ${label}. Tap to read`}
      >
        <span className="washi-tape" aria-hidden="true" />
        <span className="peek-tab-label">{label}</span>
        <span className="peek-tab-action">
          tap here to read <span className="peek-tab-arrow" aria-hidden="true">↓</span>
        </span>
      </button>

      {/* Full-screen overlay — rendered when open */}
      {open && (
        <div
          className="peek-overlay"
          onClick={closeNote}
          role="dialog"
          aria-modal="true"
          aria-label="Sticky note full view"
        >
          <div
            className={`peek-fullnote sticky-${color}`}
            onClick={(e) => e.stopPropagation()} // don't close when clicking the note itself
          >
            <span className="washi-tape" aria-hidden="true" />
            <p className="peek-label">{label}</p>
            <p className="peek-body">{fullText}</p>
            <button
              type="button"
              className="peek-close"
              onClick={closeNote}
              aria-label="Close sticky note"
            >
              ✕
            </button>
          </div>
          <span className="peek-dismiss">tap outside to close</span>
        </div>
      )}
    </>
  );
}

// Renders the content of the LEFT page for a given spread index (0..12)
function renderLeftPage(s, onOpenMedia) {
  return (
    <>
      <PressedFlower flower="🌿" position="flower-tl" />
      <PressedFlower flower="🌸" position="flower-bl" />
      <div className="page-body">
        {s === 0 && (
          <div className="page-centered">
            <StickyNote color="butter" tilt="-2.5deg">
              <span>📌 take a breath, read slowly</span>
            </StickyNote>
            <h2>Before you read</h2>
            <p>
              Please take a deep breath, have a little patience, and read this
              slowly.
            </p>
            <p>
              This isn&apos;t to pressure you. I just wanted you to hear this.
            </p>
            <div className="cat" aria-hidden="true">
              🐈
            </div>
          </div>
        )}

        {s === 1 && (
          <div className="page-centered">
            <StickyNote color="butter" tilt="1.5deg">
              <span>more of us</span>
            </StickyNote>
            <div className="photo-grid">
              {PHOTOS_PAGE_2.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 2 && (
          <div className="page-centered">
            <StickyNote color="matcha" tilt="1.5deg">
              <span>for the matcha lover 🍵</span>
            </StickyNote>
            <h2>The chai wala night</h2>
            <p>
              The chai wala night, when you opened up to me and I listened, and
              you understood me better than anyone ever has those night do you remember
              that is real us this fight cant say what we are and lot of 
            </p>
            <p>
              Those memories are real, and they&apos;re why this hurts so much.
            </p>
            <NotePhoto src={img2} caption="that smile 🤍" tilt="4deg" align="right" onOpenMedia={onOpenMedia} />
            <div className="matcha" aria-hidden="true">
              🍵
            </div>
          </div>
        )}

        {s === 3 && (
          <div className="page-note compact-note">
            <PeekNote
              label="22 nov — a note 📝"
              color="rose"
              tilt="-4deg"
              fullText="nii i miss you everyday every minute and every sec i know this msg wont reach you because iam blocked... but like mad man iam typing all this to you. some when you come back and say lashin i missed you — i want that. i wanna live with you. i stopped with that one punch because you were there. you have never saw me like that. i controlled myself and i stopped. i was thinking about you."
            />
            <span className="note-date">22 / N / 26 (cont.)</span>
            <div className="note-photo-row">
              <NotePhoto src={img1} caption="us 🤍" tilt="-5deg" align="right" onOpenMedia={onOpenMedia} />
              <NotePhoto src={img8} caption="my favourite" tilt="4deg" align="left" onOpenMedia={onOpenMedia} />
            </div>
            <p className="journal-text">
              nii i miss you everyday every minute and every sec i know this msg
              wont reach you because iam blocked yeahh yeah ik but like mad man
              iam typing all this to you some when you come back to me and say
              lashin i missed you i want i wanna talk about have wanna live with
              you lashin onnu ennikum vendi ante anger onnu korakke ennik vere
              onnum vandaa just that for me lashin uff egane eyy vannu parayum
              yeahh iam dreaming of it hope that will happen i know you moved
              with that guy i hope he is making you happy and smile iam sorry
              that i bet him that day i didt want to i was sad and mad and every
              emotion in my rushing like light speed and he touched you i couldt
              take it still and after he touched me i couldnt hold i did that
              iam sorry and tbh i stopoed with that 1 punch because you were
              there you have never saw me like that i controlled myself and i
              stopped with that one punch i was thinking about you
            </p>
          </div>
        )}

        {s === 4 && (
          <div className="page-note compact-note">
            <PeekNote
              label="23 nov — we are fine 🫶"
              color="matcha"
              tilt="3deg"
              fullText="this are your words — we are fine. i know we are fine. i damm sure we are fine. don't give up on me nii. in this world the only person i have is you as mine. i love you di i really dude. i cant give up on you and i will never. i still love you with my whole heart."
            />
            <span className="note-date">23 / N / 26</span>
            <div className="note-photo-row">
              <NotePhoto src={img5} caption="always real 🫶" tilt="-4deg" align="left" onOpenMedia={onOpenMedia} />
              <NotePhoto src={img26} caption="stay" tilt="3deg" align="right" onOpenMedia={onOpenMedia} pointed />
            </div>
            <p className="journal-text">
              this are your words nee nokke we are fine i know we are fine i
              damm sure we are fine anne ennik athre ariyaaa ethraa okke ayii
              maybe we are there were we prayed for we are don&apos;t give up on
              me nii in this world the only person have is you as mine ente nn
              parayan eyy thanne ollu ennitum njan ath annod chaithu see eyy
              nokke vere ethelum njan chaith koo just this when i see you with a
              guy and giving i get mad athre ollu vere enthelum indo see eyyum
              njanum nii i love you di i really dude i cant give up on you and i
              will never i still love you with my whole heart dude ennod onnu
              mindiyaaa mathiii vere onnum njan expect chaiynilla anne bus
              konduveraaa kondakaa chaya kudikka agane okke mathii i love you
              man i really dude kooditt ella preshnam ann please enne aduth kk
              vaa
            </p>
          </div>
        )}

        {s === 5 && (
          <div className="page-note">
            <PeekNote
              label="25 nov — that smile 🥺"
              color="butter"
              tilt="-3.5deg"
              fullText="eth okke onnu nokka ath smile on your that's real. see how how how good are we man. and i made you cry a lot iam sorry. but we are fine when we are together athre. there is no one in between. i choose everyday every second every minute. i love you that hard. i saw you like my everything."
            />
            <span className="note-date">25 / N / 26</span>
            <div className="note-photo-row">
              <NotePhoto src={img6} caption="with you 🤍" tilt="5deg" align="right" onOpenMedia={onOpenMedia} />
              <NotePhoto src={img10} caption="you and me" tilt="-3deg" align="left" onOpenMedia={onOpenMedia} />
            </div>
            <p className="journal-text">
              eth okke onnu nokka ath smile on your that&apos;s real it is fucj
              see how how how how good are me man just like that and i made you
              cry a lot iam sorry yethraa sorry paranjalum marulla ik that but
              we are fine when we are together athre there is no one in between
              sathiyam ann think about it if you never bought sahal irfan mungu
              ect all this dudes i will never be mad at you and always come to
              you and say let&apos;s go evide i always come even it&apos;s a
              night i used to come daa eyy alle ente ellam ethra okke ayitt
              ante koode njan nikind i choose everyday every second every minute
              man i love you that hard i saw you like my everything ennik ariyaa
              everytime a i came for me enne alcott vannk and this time you
              choose you nallath ann but athinte oppam don&apos;t give up on me
              i will be there with you just a hi how is going i just wanna talk
              nii athre ollu please please come and text me a hi athre vandu
              please da
            </p>
          </div>
        )}

        {s === 6 && (
          <div className="page-note">
            <PeekNote
              label="26 nov — come back 🙏"
              color="rose"
              tilt="4deg"
              fullText="i still choose you everyday every min every sec. i love you and i miss you. just one talk. i will be still writing. i hope with this link you can see my updates niii. i am changing lil by lil. alankii vittu varumbo vilike enne. i will come to pick you up."
            />
            <span className="note-date">26 / N / 26 (cont.)</span>
            <div className="note-photo-row">
              <NotePhoto src={img7} caption="never forgot" tilt="-3.5deg" align="right" onOpenMedia={onOpenMedia} />
              <NotePhoto src={img11} caption="still us" tilt="3deg" align="left" onOpenMedia={onOpenMedia} />
            </div>
            <p className="journal-text">
              you see those nokke nokke niii thirichuu vayoooo noiii just onnu
              minde just like you talk to a normal human being please enne egane
              stuck akkale please i still choose you everyday every min every
              sec niiiiiiiii i love you and i miss you just one talk i will be
              still writing i hope with this link you can see my updates niii
              onnu mind edooo i am changing lil by lil you can see it maybe the
              chnage you want is not yet but sure it will be there for sure
              yethra mattam jndayiii onnu mind edooo alankii vittu varumbo
              vilike enne i will come to pick you up
            </p>
          </div>
        )}

        {s === 7 && (
          <div className="page-note">
            <PeekNote
              label="27 nov — heavy 💙"
              color="matcha"
              tilt="-4deg"
              fullText="nokke i kiss you i miss you and i love you and i miss you every inch of you — the words, the cry, the laugh, the grumpy. i miss everything. i never thought you will leave like this. i want to grow with you and live my entire life with you. let's try again niiii. i can't lose you at any point. never ever."
            />
            <span className="note-date">27 / N / 26 (cont.)</span>
            <div className="note-photo-row">
              <NotePhoto src={img4} caption="these moments" tilt="4.5deg" align="left" onOpenMedia={onOpenMedia} />
              <NotePhoto src={img25} caption="the best day 🤍" tilt="-3deg" align="right" onOpenMedia={onOpenMedia} pointed />
            </div>
            <p className="journal-text">
              nokke i kiss you i miss you and i love you and i miss you every
              inch of you and the words the cry the laugh the grumpy the onnula
              okke miss avind and of course your anger i miss you i miss
              everything i never thought you will leave like this i never
              thought i will be in the situation i was my best for you and still
              i could and iam still trying to get and show you how best i can
              become with you i want to grow with you and live my entire life
              with you that&apos;s it lets try again but time with rules and
              boundaries yeahh until we get the comfort again is that fine
              let&apos;s try again niiii i can&apos;t lose you at any point
              never ever
            </p>
          </div>
        )}

        {s === 8 && (
          <div className="page-note">
            <PeekNote
              label="what if we try again 🌹"
              color="butter"
              tilt="3.5deg"
              fullText="come nii let's try again. let's take it slow and nice and with some rules and boundaries. i love you niii. please nii onnu minde. just one call. that's what i need from you. just one call. i can't move without you. it's heavy as hell. i can't even get up. it's heavy."
            />
            <span className="note-date">What if we try again (cont.)</span>
            <NotePhoto src={img3} caption="my favourite 🌹" tilt="-4deg" align="right" onOpenMedia={onOpenMedia} />
            <p className="journal-text">
              come nii let&apos;s try again niiii let&apos;s take it slow and
              nice and with some rules and boundaries i love you niii ennik
              yethraa anne ishtam ann egane onnum ayakandaa ennik ariyaa but i
              have to choose this way no other options idk how will i make this
              notes to reach you i have no idea please nii onnu minde just one
              call just one call that&apos;s what i need from you just one call
              talk me to like stranger or someone whom you meeting new like that
              that&apos;s enough a friend a classmate anything just one talk
              three vandu i can&apos;t move without you it&apos;s heavy as hell
              i can&apos;t even get up it&apos;s heavy
            </p>
          </div>
        )}

        {s === 9 && (
          <div className="page-centered">
            <StickyNote color="rose" tilt="-2deg">
              <span>all my favourite memories</span>
            </StickyNote>
            <h2>More photos of us</h2>
            <div className="photo-grid">
              {MORE_PHOTOS_PAGE_1.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 10 && (
          <div className="page-centered">
            <StickyNote color="rose" tilt="-2deg">
              <span>the little things i remember</span>
            </StickyNote>
            <h2>More photos of us</h2>
            <div className="photo-grid">
              {MORE_PHOTOS_PAGE_3.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 11 && (
          <div className="page-centered">
            <StickyNote color="butter" tilt="2deg">
              <span>one last little collection</span>
            </StickyNote>
            <h2>More photos of us</h2>
            <div className="photo-grid">
              {MORE_PHOTOS_PAGE_5.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 12 && (
          <div className="page-centered">
            <StickyNote color="rose" tilt="-2deg">
              <span>one last page</span>
            </StickyNote>
            <h2>Our journey</h2>
            <p>Some words deserve a page of their own.</p>
            <div className="bouquet" aria-hidden="true">🌹</div>
          </div>
        )}
      </div>
      <span className="page-num">{s * 2 + 1}</span>
      <span className="side-hint side-left">‹ tap or slide</span>
    </>
  );
}

// Renders the content of the RIGHT page for a given spread index (0..12)
function renderRightPage(s, onOpenMedia, onCloseBook) {
  return (
    <>
      <PressedFlower flower="🌹" position="flower-tr" />
      <PressedFlower flower="🌺" position="flower-br" />
      <div className="page-body">
        {s === 0 && (
          <div className="page-centered">
            <StickyNote color="matcha" tilt="2deg">
              <span>little pieces of us</span>
            </StickyNote>
            <h2>Some good memories</h2>
            <div className="photo-grid">
              {PHOTOS_PAGE_1.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 1 && (
          <div className="page-centered">
            <StickyNote color="rose" tilt="-2deg">
              <span>coimbatore scooter ride 🛵</span>
            </StickyNote>
            <h2>The good times</h2>
            <p>
              Our ride to Coimbatore on the scooter, laughing the whole way.
            </p>
            <p>Fighting that monkey like idiots.</p>
            <div className="video-stack" onClick={(e) => e.stopPropagation()}>
              {[vid1, vid2, vid3, vid4].map((video, idx) => (
                <div
                  key={idx}
                  className={`polaroid-video-wrap ${idx % 2 ? "tilt-right" : ""}`}
                >
                  <span
                    className={`washi-tape ${idx % 2 ? "washi-rose" : ""}`}
                    aria-hidden="true"
                  />
                  <VideoPreview
                    src={video}
                    videoClassName="polaroid-video"
                    onOpenMedia={onOpenMedia}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {s === 2 && (
          <div className="page-note">
            <PeekNote
              label="this is where it began 💔"
              color="butter"
              tilt="3.5deg"
              fullText="so after this we fought idk why main my anger. dumb me yeahh. i wish her always happiness but i have just hurt. i hope she will come to me again. i will make it myself to be your man. don't you see it — there is lot of changes in me from the past. it will take time. that's why niiii come back. i love you iam sorry. i love you so much you can't even think about it."
            />
            <span className="note-date">22 / N / 26</span>
            <p className="journal-text">
              so after this we fought idk why main my anger my anger shit
              character failed to understand her sometimes dumb me yeahh i wish
              her always happiness but i have just hurt but i hope she will come
              to me again and i will be good guy for her atleast this time will
              be i want er to come back to me rather than doing all this just
              because that she want me to leave her she is lowering her standards
              i dont like it niii i love you with my whole and i failed all this
              years just be there i will make it myself to be your man i will
              iam sure don&apos;t you see it there is lot of changes in me from
              the past there is lot it will take time that&apos;s why niiii come
              back i love you iam sorry i love you so much you can&apos;t even
              think about it i love you sathiyam elland pattula ennik annod
              mindan oru divasam damm hard to think
            </p>
            <p className="journal-text">
              i wrote this when i came back to room after that
            </p>
          </div>
        )}

        {s === 3 && (
          <div className="page-note">
            <PeekNote
              label="22 nov — i stopped 🥊"
              color="rose"
              tilt="-4deg"
              fullText="leave that come back to me niii iam waitin for you... the only part i failed is anger... whats wrong with me paryayeeee niiiiiiiiii i love you man i really do"
            />
            <span className="note-date">22 / N / 26 (cont.)</span>
            <p className="journal-text">
              leave that come back to me niii iam waitin for you and make you
              happy treat you better i know i know i have said it like if a man
              touch iam done now i know i cant be done with you at any situation
              i know you nii from your smile from your sad the way your face is
              i know i know the only part i failed is anger when the things about
              the guys the anger the words and actions i do i know its only
              because of the guys you bring in between us thats it ath ellankii
              comre on think about us its good man ik we have been good yeahhh
              thats what come back and talk to me eyy alland ente lifeil arum
              ella edi eyy enne manasil akkale ee anger varum ellath allathe
              whats wrong with me paryayeeee niiiiiiiiii i love you man fuck i
              do i really do
            </p>
          </div>
        )}

        {s === 4 && (
          <div className="page-note">
            <PeekNote
              label="24 nov — still giving space"
              color="matcha"
              tilt="-4deg"
              fullText="remember those — i still have this. i have been giving space. i do it softly. but its a guy matter i blow. don't give up on me niii. let's talk. take it slow and do it. come on. i told you i will be your man and i becoming one. i can't be without you. it's hard to go a day without talking."
            />
            <span className="note-date">24 / N / 26</span>
            <div className="note-photo-row">
              <NotePhoto
                src={img28}
                caption="the changes I'm making"
                tilt="-3deg"
                align="left"
                onOpenMedia={onOpenMedia}
                pointed
              />
              <NotePhoto
                src={img29}
                caption="our little moments"
                tilt="3deg"
                align="right"
                onOpenMedia={onOpenMedia}
                pointed
              />
            </div>
            <p className="journal-text">
              remember those i still have this 4 i have done giving space i do
              and softly i do but its a guy matter i blow ath mathre ollu nii
              vere onnum ella nii sathiyam ect …. niiii niii
            </p>
            <p className="journal-text">
              remember this i stood like a dumb ass when you said this to me i
              was what this is were all began don&apos;t give up on me niii
              let&apos;s talk take it slow and do it come on i told you i will
              be your man and i becoming one i can&apos;t be without youyou
              it&apos;s hard to go a day without talking and having a hope that
              you will call me call me it&apos;s stuck just like that i am just
              stuck
            </p>
          </div>
        )}

        {s === 5 && (
          <div className="page-note">
            <PeekNote
              label="26 nov — the pic 🤍"
              color="rose"
              tilt="3deg"
              fullText="i found this pic while i was scrolling. how much you loved me. how hard is for you to stay away. i need a convo from me please niiii. just come back. we are happy together — this is living proof. we cried together laughed together fought together. you were my wallpaper since we took this pic. i have shown you."
            />
            <span className="note-date">26 / N / 26</span>
            <p className="journal-text">
              i found this pic while i was scrolling anak njan ayini okke how
              much you loved me how much you how hard is for you to do this stay
              away from me i know all i need a convo from me please niiii just
              come back we are happy together this is living proof for that i
              have a memories you used you deleted it i have it key movement we
              were smiling like this yeahh we cried together laughed together
              fought together bet eachother we are like that niii we are together
              we know each other maybe some lil part we didn&apos;t see each
              other that we will soon see man i never showed you this you were
              my wallpaper since we took this pic when your face changes ik when
              your voice changes ik when i ask you won&apos;t reply i used keep
              on ask you that time you said you don&apos;t like it then i stop
              asking like that and you said no forcing i did that see there are
              small changes ind elle pinne eyy povum ennik value ind ellapo
              value ella nno nii come on ennik ante athre kariyam ella arum
              thanne ella edii idk explain that i have shown you
            </p>
          </div>
        )}

        {s === 6 && (
          <div className="page-note">
            <PeekNote
              label="27 nov — just call 📞"
              color="butter"
              tilt="-3deg"
              fullText="seee anak ennod alle igane okke nikkan pattu niii ente muthe enne onnu vilike. i will make my mistakes and be good for sure. let's talk slowly. just one for last time. let's take it slow. without you iam not moving. i won't disturb you. i will just be there. that's it. please nii."
            />
            <span className="note-date">27 / N / 26</span>
            <NotePhoto
              src={img27}
              caption="that message 🤍"
              tilt="-3deg"
              align="right"
              onOpenMedia={onOpenMedia}
            />
            <p className="journal-text">
              seee anak ennod alle igane okke nikkan pattu niii ente muthe enne
              onnu vilike call akkiyaa i will make my mistakes and be good for
              sure i know you have heard this lot of time and you lost hope in
              be that won&apos;t change that&apos;s what if your not doing
              anything why will i be mad yoo let&apos;s talk slowly just one for
              last time let&apos;s take it slow its hard for you and same for me
              without you iam not moving yooo i won&apos;t disturb you i will
              just there that&apos;s it yooo please nii let&apos;s that
            </p>
          </div>
        )}

        {s === 7 && (
          <div className="page-note">
            <PeekNote
              label="what if we try 🌹"
              color="matcha"
              tilt="3deg"
              fullText="what if we give us another chance this time, we finally get it right? maybe the love wasn't wrong maybe the timing was. i choose you everyday. let's find our way back."
            />
            <StickyNote color="rose" tilt="1.5deg">
              <span>from the heart</span>
            </StickyNote>
            <span className="note-date">What if we try again</span>
            <p className="journal-text">
              what if we give us another chance this time ,we finally get it
              right??
            </p>
            <p className="journal-text">
              deep in my heart i know i could let you go a hundred times but a
              part of me would still hope that you would find your way back to
              me
            </p>
            <p className="journal-text">
              maybe we need to lose each other for a while, maybe we need to walk
              separate paths heal our wounds and become better versions of
              ourselves no so we could forget each other but so that if life ever
              brings us back together we did know how to love each other better
            </p>
            <p className="journal-text">
              maybe the love wasn&apos;t wrong maybe the timing was and maybe
              one day when we are both ready we&apos;ll choose each other again
              but this time we&apos;ll know how to stay and get it ryt
            </p>
          </div>
        )}

        {s === 8 && (
          <div className="page-centered">
            <p>I&apos;m asking you to forgive me, and  come back.</p>
            <p>
              If someday you want to talk, even just as friends, I&apos;m here.
            </p>
            <p>
              If you don&apos;t, I understand ,but there is lil part of me still hope 
              come to me and WE WILL START THIS AND NEVER GIVE UP ON EACHOTHER 
              CAN WE TRY AGAIN NIII 
            </p>
            <div className="bouquet" aria-hidden="true">
              🌹🌹🌹
            </div>
            <StickyNote color="matcha" tilt="-2deg">
              <span className="sign-in-note">- Lash</span>
            </StickyNote>
          </div>
        )}

        {s === 9 && (
          <div className="page-centered">
            <StickyNote color="matcha" tilt="2deg">
              <span>little moments, saved forever</span>
            </StickyNote>
            <h2>Even more memories</h2>
            <div className="photo-grid">
              {MORE_PHOTOS_PAGE_2.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 10 && (
          <div className="page-centered">
            <StickyNote color="rose" tilt="-2deg">
              <span>more memories together</span>
            </StickyNote>
            <h2>More photos of us</h2>
            <div className="photo-grid">
              {MORE_PHOTOS_PAGE_4.map((photo, idx) => (
                <PolaroidPhoto key={idx} photo={photo} onOpenMedia={onOpenMedia} />
              ))}
            </div>
          </div>
        )}

        {s === 11 && (
          <div className="page-centered">
            <StickyNote color="matcha" tilt="2deg">
              <span>little moments, saved forever</span>
            </StickyNote>
            <h2>Our moving memories</h2>
            <div className="showcase-videos" onClick={(e) => e.stopPropagation()}>
              {[vid1, vid2, vid3, vid4].map((video, idx) => (
                <VideoPreview
                  key={idx}
                  src={video}
                  videoClassName="showcase-video"
                  onOpenMedia={onOpenMedia}
                />
              ))}
            </div>
          </div>
        )}

        {s === 12 && (
          <div className="page-centered final-page-message">
            <StickyNote color="butter" tilt="2deg">
              <span>from my heart</span>
            </StickyNote>
            <h2>One last thing</h2>
            <p>This book isn&apos;t enough to hold our journey.</p>
            <p>
              I hope we can grow stronger and be happy together again. Lets give it a One Last Try 
              jsut One more Try!!!, let&apos;s do it one step at a time.
            </p>
            <p>I hope you&apos;ll call or text me when you&apos;re ready.</p>
            <StickyNote color="matcha" tilt="-2deg">
              <span className="sign-in-note">With love, Lash</span>
            </StickyNote>
            <button
              type="button"
              className="close-book-button"
              onClick={(e) => {
                e.stopPropagation();
                onCloseBook();
              }}
            >
              close book ❦
            </button>
          </div>
        )}
      </div>
      <span className="page-num">{s * 2 + 2}</span>
      <span className="side-hint side-right">
        {s < TOTAL_SPREADS - 1 ? "tap or slide ›" : "close book ❦"}
      </span>
    </>
  );
}

export default function App() {
  // -1 = closed book cover; 0..12 = open notebook spreads
  const [spread, setSpread] = useState(-1);
  // Active 2-sided 3D page flip state
  const [flip, setFlip] = useState(null);
  // Touch X position for swipe / slide gestures
  const [touchX, setTouchX] = useState(null);
  const [activeMedia, setActiveMedia] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [mobilePageSide, setMobilePageSide] = useState(0);

  function goToSpread(next) {
    if (flip || next < -1 || next >= TOTAL_SPREADS || next === spread) return;
    if (spread === -1 || next === -1) {
      setSpread(next);
      setMobilePageSide(0);
      return;
    }
    setFlip({
      from: spread,
      to: next,
      dir: next > spread ? "next" : "prev",
      key: Date.now(),
    });
  }

  function closeBook() {
    goToSpread(-1);
  }

  function goForwardPage() {
    if (!isMobile) {
      goToSpread(spread + 1);
      return;
    }
    if (flip) return;
    if (spread === -1) {
      goToSpread(0);
      return;
    }
    if (mobilePageSide === 0) {
      setMobilePageSide(1);
    } else if (spread < TOTAL_SPREADS - 1) {
      setSpread(spread + 1);
      setMobilePageSide(0);
    }
  }

  function goBackPage() {
    if (!isMobile) {
      goToSpread(spread - 1);
      return;
    }
    if (flip) return;
    if (mobilePageSide === 1) {
      setMobilePageSide(0);
    } else if (spread === 0) {
      goToSpread(-1);
    } else if (spread > 0) {
      setSpread(spread - 1);
      setMobilePageSide(1);
    }
  }

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 600px)");
    function updateMobileMode() {
      setIsMobile(mobileQuery.matches);
      setMobilePageSide(0);
      setFlip(null);
    }

    updateMobileMode();
    mobileQuery.addEventListener("change", updateMobileMode);
    return () => mobileQuery.removeEventListener("change", updateMobileMode);
  }, []);

  // Keyboard arrow support
  useEffect(() => {
    function onKeyDown(e) {
      if (activeMedia) return;
      if (e.key === "ArrowRight") goForwardPage();
      if (e.key === "ArrowLeft") goBackPage();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  // Swipe / slide gesture handlers
  function handleTouchStart(e) {
    setTouchX(e.touches[0].clientX);
  }

  function handleTouchEnd(e) {
    if (touchX === null) return;
    const diff = touchX - e.changedTouches[0].clientX;
    if (diff > 50) goForwardPage();
    if (diff < -50) goBackPage();
    setTouchX(null);
  }

  // Which spread is shown underneath on the left and right while flipping
  const leftIndex = flip
    ? flip.dir === "next"
      ? flip.from
      : flip.to
    : spread;
  const rightIndex = flip
    ? flip.dir === "next"
      ? flip.to
      : flip.from
    : spread;
  const openMedia = (media) => setActiveMedia(media);
  const closeMedia = () => setActiveMedia(null);

  return (
    <main
      className="stage"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Floating petals & leaves */}
      <div className="floating-layer" aria-hidden="true">
        {FLOATING_ITEMS.map((item, idx) => (
          <span
            key={idx}
            className="floating-item"
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration,
            }}
          >
            {item.symbol}
          </span>
        ))}
      </div>

      {/* CLOSED BOOK COVER */}
      {spread === -1 ? (
        <div
          className="closed-book"
          onClick={() => goToSpread(0)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") goToSpread(0);
          }}
          aria-label="Open the book"
        >
          <div className="book-spine" />
          <div className="book-cover-front">
            <span className="cover-ornament">❦</span>
            <h1 className="cover-title">For Niii</h1>
            <p className="cover-sub">a small book of things I needed to say</p>
            <div className="wax-seal" aria-hidden="true">
              🌹
            </div>
            <span className="cover-hint">tap to open</span>
          </div>
        </div>
      ) : (
        /* OPEN SPLIT-SCREEN NOTEBOOK */
        <div className={`notebook ${isMobile ? "single-page-mode" : ""}`}>
          {/* LEFT PAGE */}
          <div
            className={`page page-left burned-note ${
              isMobile
                ? mobilePageSide === 0
                  ? "mobile-current-page"
                  : "mobile-hidden-page"
                : ""
            }`}
            onClick={isMobile ? undefined : () => goToSpread(spread - 1)}
          >
            {renderLeftPage(leftIndex, openMedia)}
            <button
              type="button"
              className="mobile-page-nav mobile-page-back"
              onClick={(event) => {
                event.stopPropagation();
                goBackPage();
              }}
            >
              ‹ back
            </button>
            <button
              type="button"
              className="mobile-page-nav mobile-page-next"
              onClick={(event) => {
                event.stopPropagation();
                goForwardPage();
              }}
            >
              next ›
            </button>
          </div>

          {/* CENTER NOTEBOOK SPINE */}
          <div className="center-gutter" aria-hidden="true" />

          {/* RIGHT PAGE */}
          <div
            className={`page page-right burned-note ${
              isMobile
                ? mobilePageSide === 1
                  ? "mobile-current-page"
                  : "mobile-hidden-page"
                : ""
            }`}
            onClick={isMobile ? undefined : () => goToSpread(spread + 1)}
          >
            {renderRightPage(rightIndex, openMedia, closeBook)}
            <button
              type="button"
              className="mobile-page-nav mobile-page-back"
              onClick={(event) => {
                event.stopPropagation();
                goBackPage();
              }}
            >
              ‹ back
            </button>
            <button
              type="button"
              className="mobile-page-nav mobile-page-next"
              onClick={(event) => {
                event.stopPropagation();
                goForwardPage();
              }}
            >
              next ›
            </button>
          </div>

          {/* PHYSICAL 2-SIDED TURNING PAGE (no opacity fade!) */}
          {flip && (
            <div
              key={flip.key}
              className={`flip-sheet flip-${flip.dir}`}
              onAnimationEnd={(e) => {
                if (e.target !== e.currentTarget) return;
                setSpread(flip.to);
                setFlip(null);
              }}
            >
              <div className="flip-face flip-front page burned-note">
                {flip.dir === "next"
                  ? renderRightPage(flip.from, openMedia, closeBook)
                  : renderLeftPage(flip.from, openMedia)}
              </div>
              <div className="flip-face flip-back page burned-note">
                {flip.dir === "next"
                  ? renderLeftPage(flip.to, openMedia)
                  : renderRightPage(flip.to, openMedia, closeBook)}
              </div>
            </div>
          )}
        </div>
      )}
      {activeMedia && (
        <MediaLightbox media={activeMedia} onClose={closeMedia} />
      )}
    </main>
  );
}
