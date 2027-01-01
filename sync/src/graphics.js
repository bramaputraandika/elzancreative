export function Mark() {
  return (
    <svg className="brand-mark" viewBox="0 0 45 40" fill="currentColor" aria-hidden="true">
      <path d="M11 1H44L35 11H2ZM9 15H36L27 25H0ZM9 29H41L32 39H0Z" />
    </svg>
  )
}

export function WhatsApp({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.45a11.9 11.9 0 0 0-18.7 14.34L.14 23.94l6.29-1.65A11.92 11.92 0 0 0 20.52 3.45ZM12.12 21.7a9.85 9.85 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.89 9.89 0 1 1 8.37 4.64Zm5.42-7.39c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.18-.3-.02-.46.13-.61.13-.14.29-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.59-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.14.2 2.1 3.2 5.09 4.49.71.3 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.24-.7.24-1.29.17-1.42-.07-.12-.27-.19-.57-.34Z" />
    </svg>
  )
}

export function Burst({ className = '' }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 48 48" fill="currentColor">
      {[0, 45, 90, 135].map((a) => (
        <rect key={a} x="19.5" width="9" height="48" rx="1" transform={`rotate(${a} 24 24)`} />
      ))}
    </svg>
  )
}

export function Smile() {
  return (
    <svg viewBox="0 0 92 92" fill="none" className="smile" aria-hidden="true">
      <circle cx="46" cy="46" r="43.5" fill="#ffdb31" stroke="#121216" strokeWidth="3.4" />
      <g stroke="#121216" strokeLinecap="round">
        <path d="M20 51C28 80 65 80 73 51M17 53L23 49M69 49L76 53" strokeWidth="4" />
        <path d="M35 26L35 39M57 26L57 39" strokeWidth="7.5" />
      </g>
    </svg>
  )
}

// The image retains the full, original PNG. The SVG contour clips only its blue background.
export function Silhouette() {
  return (
    <svg width="0" height="0" className="outline-def" aria-hidden="true">
      <defs>
        <clipPath id="portrait" clipPathUnits="objectBoundingBox">
          <path
            transform="scale(0.0009765625 0.000651041667)"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M417 196C402 186 400 196 400 209Q399 225 416 243Q421 249 431 246Q438 272 454 286L455 307Q444 308 432 342C400 361 359 375 341 393C315 409 314 445 307 482Q303 501 306 517Q296 557 298 586Q285 603 294 625Q280 627 284 656Q273 658 277 679Q269 699 282 706Q281 747 284 793L281 826Q285 843 277 901L290 941Q296 952 336 967Q346 958 321 945L312 913L316 899L322 889L325 927Q333 939 341 929L339 870Q339 856 323 837C313 816 341 756 350 717Q360 720 364 689L371 667L372 649L366 641Q379 638 374 611L376 602Q376 626 383 635Q367 669 367 734Q358 746 358 775Q350 791 360 807L349 901L341 977L336 1069L342 1106C322 1218 344 1264 312 1330L316 1377Q303 1394 300 1420L267 1448Q250 1460 256 1486Q293 1497 320 1486L385 1457L383 1411L381 1387L390 1387C408 1304 396 1286 419 1222Q427 1188 426 1131L486 900L505 1019L520 1097Q505 1136 509 1238L504 1381L513 1384L501 1411L498 1457L578 1481L617 1474Q625 1454 602 1434L565 1378L577 1378L604 1142L601 1083C617 986 623 865 634 822L690 739Q711 711 723 685Q742 689 742 659L757 633L745 621Q757 586 740 579Q754 557 732 534Q731 502 722 483Q727 469 714 444C702 405 694 383 673 373L590 333Q575 302 562 295L560 267Q567 253 569 239Q580 245 589 232C606 214 605 171 580 187C585 160 609 100 566 92C586 87 568 51 552 49L551 54Q546 34 527 36L531 42Q516 26 499 28L504 32Q489 25 479 36L479 32Q466 32 458 44C448 40 422 49 429 69Q407 70 406 92Q397 100 400 111Q397 124 417 196Z
          M643 545L649 562Q643 582 659 595Q651 610 661 616Q651 620 655 639Q648 652 655 666L637 730L625 713Q637 692 619 657Q628 624 628 602Z"
          />
        </clipPath>
      </defs>
    </svg>
  )
}

function AppTile({ type }) {
  const ps = type === 'Ps'
  return (
    <div className={`app-tile ${ps ? 'photoshop' : 'illustrator'}`}>
      <div className="tile-face">{type}</div>
    </div>
  )
}

export function StudioArt() {
  return (
    <div className="studio-art" aria-hidden="true">
      <div id="hero-anchor" className="anchor" />
      <svg className="splash" viewBox="0 0 620 620" fill="currentColor">
        <path d="M286 143L355 93Q370 86 389 121L397 142L513 75Q543 62 537 94L510 215L598 226Q629 229 603 254L522 329L601 413Q623 441 588 441L470 440L495 560Q500 590 471 576L369 524L316 601Q299 626 285 597L239 506L118 566Q87 582 97 548L125 443L26 439Q-6 438 16 413L101 320L14 252Q-8 231 24 225L136 205L103 92Q94 59 124 73L241 137Z" />
      </svg>
      <svg className="doodle" viewBox="0 0 146 112" fill="none">
        <path
          d="M6 97C30 33 102 28 80 58C61 85 39 1 138 31M121 14L140 31L117 43"
          stroke="#15151b"
          strokeWidth="3.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="hero-props">
        <AppTile type="Ps" />
        <AppTile type="Ai" />
        <svg className="curve" viewBox="0 0 224 193" fill="none">
          <g stroke="currentColor" strokeWidth="2">
            <path d="M4 5C-1 121 59 170 154 128Q181 116 220 144M91 158L217 98" />
            <g fill="white">
              <circle cx="91" cy="158" r="5" />
              <circle cx="217" cy="98" r="5" />
              <path d="M144 125L157 119L164 132L151 138Z" />
            </g>
          </g>
        </svg>
        <div className="name-sticker">
          <svg viewBox="0 0 60 65" fill="#16161b" stroke="#fff" strokeWidth="3.5" strokeLinejoin="round">
            <path d="M5 4L56 35L31 38L17 60Z" />
          </svg>
          <span>Brama</span>
        </div>
      </div>
    </div>
  )
}
