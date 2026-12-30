"""Exercise the local Spectrum launcher and UI with isolated Playwright profiles."""
import argparse
import json
import os
from pathlib import Path
import subprocess

from playwright.sync_api import sync_playwright


URL = "http://127.0.0.1:43821/"
MEDIA = ["media/music/01.ogg", "media/video/v_bear_salmon.webm", "media/audio/bumblebee.oga",
         "media/voice/en/basic0.ogg", "media/voice/ru/basic0.ogg", "media/audio/anthem_ru.mp3",
         "media/english/e30101.mp3", "media/english/w039.mp3", "media/english/c082.mp3",
         "media/english/t721.mp3"]


def check(engine, output):
    name = engine.name
    with engine.launch(**({"channel": "msedge", "args": ["--mute-audio"]} if name == "chromium" else {})) as browser:
        page = browser.new_page(viewport={"width": 1024, "height": 640})
        errors, missing = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: missing.append(r.url) if r.status >= 400 else None)
        page.add_init_script("""
            if (!localStorage.getItem('spectrum.save.v1')) {
              const seed = {v:1,user:{name:'Spectrum',tours:{menu:true,basic:true,ref:true,globe:true}},
                lessons:{}, settings:{audio:{music:0,voice:0,effects:0}}};
              localStorage.setItem('spectrum.save.v1', JSON.stringify(seed));
              localStorage.setItem('spectrum.language','ru');
            }
        """)
        page.goto(URL, timeout=60000)
        page.wait_for_selector(".menu-page .menu-btn")
        page.evaluate("document.fonts.ready")
        info = page.evaluate("""() => ({version:SP.version, subjects:SP.subjects.length,
          lessons:Object.keys(SP.lessonIndex).length, lang:SP.i18n.language, clips:SP.englishClips.size,
          fonts:Array.from(document.fonts).map(f=>[f.family,f.status])})""")
        print(name, browser.version, info, flush=True)
        if (info["version"], info["subjects"], info["lessons"], info["lang"], info["clips"]) != ("2.5.0", 23, 1374, "ru", 1524):
            raise AssertionError(info)
        page.screenshot(path=output / f"{name}-menu.png", animations="disabled")
        page.locator("[data-setting=language]").click()
        page.wait_for_function("document.documentElement.lang === 'en'")
        page.locator("[data-menu=basic]").click()
        page.wait_for_selector(".subject-btn")
        page.evaluate("SP.app.go('lesson',{key:'physics.electricity'})")
        page.wait_for_function("document.querySelector('#view').textContent.includes('Ohm')")
        # Test the circuit itself. An unrelated canvas elsewhere on the page
        # would not tell us whether the diagram or the controls are working.
        circuit = page.locator(".widget").filter(has=page.locator(".circuit-view"))
        circuit.locator("svg .current-arrows").wait_for(state="visible")
        switch = circuit.get_by_role("button", name="Open switch", exact=True)
        if "= 2 A" not in circuit.locator("[role=status]").inner_text():
            raise AssertionError("Expected 2 A for 6 V across 3 ohms")
        switch.click()
        if circuit.locator(".current-arrows, .electron-drift").count() or "I = 0 A" not in circuit.inner_text():
            raise AssertionError("The open circuit must have no current")
        circuit.get_by_role("button", name="Close switch", exact=True).click()
        circuit.locator("svg .electron-drift").wait_for(state="visible")
        page.screenshot(path=output / f"{name}-lesson.png", animations="disabled")
        page.reload(timeout=60000)
        page.wait_for_selector(".menu-page")
        if not page.evaluate("SP.i18n.language === 'en' && SP.store.get('physics.electricity')?.visited"):
            raise AssertionError("Language or progress not restored")
        page.locator("[data-setting=language]").click()
        page.locator("[data-top=ref]").click()
        for tab in ["dict-ru", "dict-en"]:
            page.locator(f"[data-ref={tab}]").click()
            page.wait_for_selector(".dc-book .dc-pc")
        page.locator(".back-btn").click()
        page.locator("[data-top=globe]").click()
        page.wait_for_selector(".leaflet-tile-loaded")
        page.wait_for_function("document.querySelectorAll('.leaflet-tile-loaded').length > 1")
        page.screenshot(path=output / f"{name}-globe.png", animations="disabled")
        media = page.evaluate("""async files => {
          const test = (tag, src) => new Promise(resolve => {
            const node = document.createElement(tag);
            node.onloadeddata = () => resolve('decoded');
            node.onerror = () => resolve(node.error?.message || 'unsupported');
            node.preload = 'auto'; node.muted = true; node.src = SP.mediaPath(src);
            setTimeout(() => resolve('timeout'), 15000);
          });
          return await Promise.all(files.map(src => test(src.endsWith('.webm') ? 'video' : 'audio', src)));
        }""", MEDIA)
        paths = page.evaluate("files => files.map(SP.mediaPath)", MEDIA)
        info.update(browser=browser.version, errors=errors, missing=missing, media=media, paths=paths)
        (output / f"{name}.json").write_text(json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8")
        if errors or missing or media != ["decoded"] * len(MEDIA) or any(s == "error" for _, s in info["fonts"]):
            raise AssertionError(info)
        print(name, "PASS", media, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("executable", type=Path, help="host build in bin/ alongside web/")
    parser.add_argument("output", type=Path)
    parser.add_argument("--engines", nargs="+", default=["chromium", "firefox", "webkit"])
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    failures = []
    with subprocess.Popen([str(args.executable.resolve()), "-no-browser"], stdout=subprocess.PIPE,
                          creationflags=subprocess.CREATE_NO_WINDOW if os.name == "nt" else 0) as server:
        try:
            if URL.encode() not in server.stdout.readline():
                raise RuntimeError("The test launcher could not start")
            with sync_playwright() as pw:
                for name in args.engines:
                    try:
                        check(getattr(pw, name), args.output)
                    except Exception as exc:
                        print(name, "FAILED", str(exc)[:650], flush=True)
                        failures.append(name)
        finally:
            server.terminate()
    if failures:
        raise SystemExit("Failed: " + ", ".join(failures))


if __name__ == "__main__":
    main()
