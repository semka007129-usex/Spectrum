"use strict";

// Each joint uses the original portrait's 1024 × 1536 coordinate system.
// The rounded undersleeves fill in the area that a raised elbow uncovers.
SP.guideMotion = (() => {
  const rigs = {
    mila: {
      head: "M0 0H1024V456H578L552 425V407Q483 438 425 386L420 432H354V382H314L296 340H221V338H0Z",
      body: "M478 411H549V425L578 435L576 451H1024V1536H0V719H326L372 682L389 595L373 550L353 484L354 445H430V424H478Z",
      sleeve: "M395 478Q360 505 312 599Q296 664 335 697Q371 701 389 621L398 558",
      elbow: "M180 474H248L258 497Q304 503 323 479L326 470Q344 480 342 509Q389 526 363 576Q403 632 379 667L327 714H180Z",
      hand: "M177 342H297L324 386H354V432L323 475Q309 505 263 502L231 471H177Z",
      cuff: "M257 487Q286 510 324 479",
      knit: "#ffc957",
      mouth: `<path d="M478 349Q498 363 527 347Q521 385 501 382Q483 382 478 349" fill="#562428"/>
              <path d="M488 373Q500 365 515 374Q500 387 488 373" fill="#ff9388"/>`
    },
    professor: {
      head: "M0 0H1024V405H569Q461 456 364 405H321V330H0Z",
      body: "M455 415L490 409L556 397H1024V1536H0V762H304L333 656L326 607L302 578L330 432H455Z",
      sleeve: "M353 482Q325 483 318 540L255 662Q219 713 274 734Q307 746 333 672L349 600",
      elbow: "M162 525L213 536L216 567Q244 572 273 544L279 527L302 555L316 634L340 608L327 690L306 752Q206 794 171 712Z",
      hand: "M185 333H323V485L304 522L278 536V547Q249 575 215 573L211 539L185 512Z",
      cuff: "M218 561Q233 574 275 541",
      knit: "#bba5a0",
      mouth: `<path d="M444 355Q461 350 466 341Q477 355 497 360Q488 387 466 382Q450 380 444 355" fill="#4a2025"/>
              <path d="M455 374Q468 366 483 375Q470 388 455 374" fill="#f49682"/>`
    }
  };
  let serial = 0;
  return guide => {
    const rig = rigs[guide.art], id = "gm" + ++serial;
    const part = name => `<use href="#${id}" clip-path="url(#${id}-${name})"/>`;
    const clips = ["head", "body", "elbow", "hand"].map(name =>
      `<clipPath id="${id}-${name}"><path d="${rig[name]}"/></clipPath>`).join("");
    const eyes = guide.eyes.map(([x, y, rx, ry]) =>
      `<g transform="translate(${x} ${y}) rotate(10)">
        <ellipse rx="${rx}" ry="${ry}" fill="#fcf2eb"/>
        <path d="M-26 0 Q0 19 26 0" fill="none" stroke="#1b1314" stroke-width="7" stroke-linecap="round"/>
      </g>`).join("");
    return el("div", {
      class: "guide-art gm-art gm-" + guide.art, "aria-hidden": "true",
      html: `<svg viewBox="0 0 960 1632">
        <defs>
          <image id="${id}" href="img/${guide.art}.png" width="1024" height="1536"/>
          ${clips}
        </defs>
        <g transform="translate(-32 75)">
          <ellipse cx="512" cy="1494" rx="257" ry="29" fill="#241729" opacity=".14"/>
          <path d="${rig.sleeve}" fill="${rig.knit}" stroke="#1b1010" stroke-width="10"/>
          ${part("body")}
          <g class="gm-head">
            ${part("head")}
            <g class="lids">${eyes}</g>
            <g class="gm-mouth">${rig.mouth}</g>
          </g>
          <g class="gm-elbow">
            ${part("elbow")}
            <path d="${rig.cuff}" fill="none" stroke="#1b1010" stroke-width="12" stroke-linecap="round"/>
            <g class="gm-hand">${part("hand")}</g>
          </g>
        </g>
      </svg>`
    });
  };
})();
