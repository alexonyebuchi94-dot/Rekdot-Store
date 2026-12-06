import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

function ProductArtwork() {
  return (
    <div className="rekdot-scene" aria-hidden="true">
      <div className="rekdot-scene__light" />
      <div className="rekdot-scene__ring rekdot-scene__ring--one" />
      <div className="rekdot-scene__ring rekdot-scene__ring--two" />
      <svg className="rekdot-scene__devices" viewBox="0 0 820 650" fill="none" role="presentation">
        <defs>
          <linearGradient id="laptopShell" x1="220" y1="270" x2="560" y2="535" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E9EEF5"/><stop offset=".28" stopColor="#77889D"/><stop offset=".58" stopColor="#D8E0E9"/><stop offset="1" stopColor="#45566C"/>
          </linearGradient>
          <linearGradient id="laptopSide" x1="310" y1="490" x2="550" y2="555" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F2F5F9"/><stop offset=".45" stopColor="#8495A9"/><stop offset="1" stopColor="#34445A"/>
          </linearGradient>
          <linearGradient id="screenFrame" x1="330" y1="150" x2="520" y2="475" gradientUnits="userSpaceOnUse">
            <stop stopColor="#DCE5F0"/><stop offset=".35" stopColor="#62748A"/><stop offset="1" stopColor="#172538"/>
          </linearGradient>
          <linearGradient id="screenGlass" x1="340" y1="160" x2="500" y2="450" gradientUnits="userSpaceOnUse">
            <stop stopColor="#172C46"/><stop offset=".55" stopColor="#091522"/><stop offset="1" stopColor="#254B75"/>
          </linearGradient>
          <linearGradient id="screenGlow" x1="350" y1="185" x2="505" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6CA7E9" stopOpacity=".6"/><stop offset=".5" stopColor="#1C4C7D" stopOpacity=".14"/><stop offset="1" stopColor="#0B1726" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="headsetMetal" x1="570" y1="65" x2="745" y2="320" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E8EDF4"/><stop offset=".32" stopColor="#71849B"/><stop offset=".68" stopColor="#C9D3E0"/><stop offset="1" stopColor="#53657B"/>
          </linearGradient>
          <linearGradient id="headsetCup" x1="590" y1="190" x2="720" y2="310" gradientUnits="userSpaceOnUse">
            <stop stopColor="#273B54"/><stop offset=".5" stopColor="#0C1726"/><stop offset="1" stopColor="#53677F"/>
          </linearGradient>
          <linearGradient id="controllerBody" x1="510" y1="400" x2="755" y2="570" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0F3F7"/><stop offset=".35" stopColor="#8C9BAD"/><stop offset=".7" stopColor="#DCE3EB"/><stop offset="1" stopColor="#586A80"/>
          </linearGradient>
          <linearGradient id="controllerGrip" x1="570" y1="485" x2="690" y2="590" gradientUnits="userSpaceOnUse">
            <stop stopColor="#26394F"/><stop offset="1" stopColor="#0C1725"/>
          </linearGradient>
          <filter id="deviceShadow" x="70" y="30" width="800" height="650" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="17"/>
          </filter>
          <filter id="softGlow" x="160" y="40" width="650" height="590" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation="28"/>
          </filter>
        </defs>

        <ellipse cx="470" cy="548" rx="285" ry="43" fill="#000" opacity=".42" filter="url(#deviceShadow)"/>
        <ellipse cx="525" cy="315" rx="230" ry="190" fill="#3976B7" opacity=".17" filter="url(#softGlow)"/>

        {/* Laptop: open, three-quarter view */}
        <g className="rekdot-device rekdot-device--laptop">
          <path d="M300 125Q300 110 316 106L510 72Q530 68 532 88L568 410Q570 427 552 431L350 473Q333 476 331 458L300 125Z" fill="url(#screenFrame)" stroke="#C8D4E2" strokeOpacity=".8" strokeWidth="2"/>
          <path d="M315 129L514 94L547 404L348 445L315 129Z" fill="#08111D"/>
          <path d="M315 129L514 94L547 404L348 445L315 129Z" fill="url(#screenGlass)"/>
          <path d="M315 129L514 94L547 404L348 445L315 129Z" fill="url(#screenGlow)"/>
          <path d="M340 383L360 204Q361 194 371 191L490 170L510 360L340 383Z" fill="#163456" opacity=".48"/>
          <path d="M356 374L375 218L495 196" stroke="#8ABAF0" strokeOpacity=".38" strokeWidth="2"/>
          <path d="M375 218L402 410M495 196L515 394" stroke="#7BADE0" strokeOpacity=".18"/>
          <path d="M366 345L478 326" stroke="#91B9E6" strokeOpacity=".35" strokeWidth="2"/>
          <path d="M371 363L490 342" stroke="#91B9E6" strokeOpacity=".22" strokeWidth="2"/>
          <path d="M297 457L550 407L672 474Q681 480 665 487L410 554Q397 558 382 551L274 483Q261 474 278 468L297 457Z" fill="url(#laptopShell)" stroke="#D6E0EA" strokeOpacity=".6" strokeWidth="2"/>
          <path d="M297 457L550 407L650 462L401 520L297 457Z" fill="#64758A" opacity=".8"/>
          <path d="M317 465L549 420L625 462L400 510L317 465Z" fill="#18283B"/>
          <g opacity=".7" stroke="#B5C3D2" strokeWidth="1">
            <path d="M341 467L544 427M353 474L557 434M365 481L570 441M377 488L583 448M389 495L596 455"/>
            <path d="M365 459L405 502M390 454L430 497M415 449L455 492M440 444L480 487M465 439L505 482M490 434L530 477"/>
          </g>
          <path d="M427 512L495 496L529 514L459 532L427 512Z" fill="#9CAABD" stroke="#D8E0E9" strokeOpacity=".65"/>
          <path d="M273 483L382 551Q397 558 410 554L665 487Q678 483 672 474L661 469L408 536Q395 540 380 533L281 472L273 483Z" fill="url(#laptopSide)" opacity=".95"/>
          <path d="M300 125L514 87" stroke="white" strokeOpacity=".45" strokeWidth="2"/>
          <circle cx="417" cy="111" r="2.2" fill="#AEBED0"/>
        </g>

        {/* Floating over-ear gaming headset */}
        <g className="rekdot-device rekdot-device--headset">
          <path d="M570 226C555 134 596 73 662 71C727 69 766 133 752 219" stroke="#080F19" strokeWidth="35" strokeLinecap="round" opacity=".45"/>
          <path d="M565 218C550 126 592 65 660 63C726 61 767 126 752 215" stroke="url(#headsetMetal)" strokeWidth="25" strokeLinecap="round"/>
          <path d="M580 211C570 139 602 88 659 86C715 84 747 137 737 207" stroke="#18283B" strokeWidth="11" strokeLinecap="round"/>
          <path d="M559 192Q540 186 532 207L520 266Q517 286 536 293L562 301Q581 306 588 286L603 226Q608 206 589 199L559 192Z" fill="url(#headsetCup)" stroke="#AEBBCB" strokeWidth="3"/>
          <path d="M720 190Q741 182 751 202L772 257Q779 277 761 288L738 300Q719 310 710 291L690 234Q683 214 701 203L720 190Z" fill="url(#headsetCup)" stroke="#AEBBCB" strokeWidth="3"/>
          <path d="M548 210L574 219L560 278L533 270L548 210Z" fill="#0B1522" stroke="#7890AB" strokeWidth="2"/>
          <path d="M718 209L746 199L766 260L739 271L718 209Z" fill="#0B1522" stroke="#7890AB" strokeWidth="2"/>
          <path d="M535 230L572 242M527 255L565 267M724 238L761 225M733 264L769 250" stroke="#8BB7E7" strokeOpacity=".45" strokeWidth="2"/>
          <path d="M544 296Q548 324 577 320" stroke="#A8B9CD" strokeWidth="5" strokeLinecap="round"/>
          <path d="M577 320L590 311" stroke="#A8B9CD" strokeWidth="5" strokeLinecap="round"/>
          <circle cx="660" cy="64" r="5" fill="#DCE5EF"/>
        </g>

        {/* Wireless gaming controller */}
        <g className="rekdot-device rekdot-device--controller">
          <path d="M540 426Q548 399 580 400L686 399Q718 400 730 429L765 508Q774 531 754 543L726 560Q707 570 690 550L664 520L600 524L573 555Q556 574 535 560L507 542Q488 530 498 507L540 426Z" fill="#050C15" opacity=".5"/>
          <path d="M536 414Q545 389 578 390L684 390Q717 391 728 420L761 497Q771 521 750 534L725 550Q705 562 689 541L663 512L601 516L573 546Q555 565 534 550L508 533Q489 520 499 496L536 414Z" fill="url(#controllerBody)" stroke="#E4EAF1" strokeWidth="2"/>
          <path d="M571 475Q580 459 600 459L663 458Q683 459 692 477L705 532Q689 548 675 532L655 507L605 510L583 535Q566 549 553 533L571 475Z" fill="url(#controllerGrip)" opacity=".96"/>
          <path d="M557 430L594 441L584 472L547 460L557 430Z" fill="#1B2A3D"/>
          <path d="M566 435L584 440M559 450L577 455M574 424L571 466M593 441L554 451" stroke="#AFC0D3" strokeWidth="5" strokeLinecap="round"/>
          <circle cx="689" cy="438" r="9" fill="#1B2B40" stroke="#D4DDE8" strokeWidth="2"/>
          <circle cx="715" cy="455" r="9" fill="#1B2B40" stroke="#D4DDE8" strokeWidth="2"/>
          <circle cx="664" cy="459" r="9" fill="#1B2B40" stroke="#D4DDE8" strokeWidth="2"/>
          <circle cx="690" cy="478" r="9" fill="#1B2B40" stroke="#D4DDE8" strokeWidth="2"/>
          <circle cx="689" cy="438" r="3" fill="#6FA9EB"/>
          <circle cx="715" cy="455" r="3" fill="#7DADE4"/>
          <circle cx="664" cy="459" r="3" fill="#7DADE4"/>
          <circle cx="690" cy="478" r="3" fill="#7DADE4"/>
          <path d="M618 418L637 414M628 409L627 427" stroke="#657991" strokeWidth="3" strokeLinecap="round"/>
          <path d="M611 485Q628 475 646 484" stroke="#71849A" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </svg>
      <span className="rekdot-scene__spark rekdot-scene__spark--one" />
      <span className="rekdot-scene__spark rekdot-scene__spark--two" />
      <span className="rekdot-scene__spark rekdot-scene__spark--three" />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="rekdot-coded-hero" aria-labelledby="rekdot-hero-title">
      <div className="rekdot-coded-hero__ambient" aria-hidden="true" />
      <div className="rekdot-coded-hero__inner">
        <div className="rekdot-coded-hero__copy">
          <div className="rekdot-coded-hero__brand"><Logo size={38} /></div>
          <p className="rekdot-coded-hero__eyebrow">THE FUTURE, WITHIN REACH</p>
          <h1 id="rekdot-hero-title" className="rekdot-coded-hero__title">
            Technology<br />
            that moves you<br />
            <span>forward.</span>
          </h1>
          <Link className="rekdot-coded-hero__cta" to="/shop">
            Explore the Store <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ProductArtwork />
      </div>
    </section>
  )
}
