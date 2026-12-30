"""Compare two local web/ trees in fresh, muted Edge contexts. Requires Playwright."""
import argparse
import json
import statistics
from pathlib import Path

from playwright.sync_api import sync_playwright


def measure(browser, root, lang, rate):
    with browser.new_context(viewport={"width": 1024, "height": 640}) as context:
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        cdp = context.new_cdp_session(page)
        cdp.send("Emulation.setCPUThrottlingRate", {"rate": rate})
        cdp.send("Emulation.setHardwareConcurrencyOverride", {"hardwareConcurrency": 2})
        cdp.send("Network.setCacheDisabled", {"cacheDisabled": True})
        page.add_init_script("""
            window.__SPECTRUM_LANG = '%s';
            window.__SPECTRUM_SAVE = {user:{name:'Spectrum',tours:{menu:true}},settings:{audio:{music:0}}};
            const watch = new MutationObserver(() => {
              if (!document.querySelector('.menu-page .menu-btn')) return;
              window.menuReady = performance.now();
              watch.disconnect();
            });
            watch.observe(document, {subtree:true, childList:true});
        """ % lang)
        page.goto((root / "index.html").resolve().as_uri(), timeout=90000)
        page.wait_for_function("window.menuReady && window.SP && SP.inno.el")
        page.evaluate("document.fonts.ready")
        cdp.send("HeapProfiler.collectGarbage")
        used = cdp.send("Runtime.getHeapUsage")["usedSize"]
        row = page.evaluate("""() => ({
          version: SP.version, lang: SP.i18n.language, count: Object.keys(SP.lessonIndex).length,
          menu_ms: Math.round(menuReady), animations: document.querySelector('.doodles').getAnimations({subtree:true}).length,
          low_power: !!SP.lowPower
        })""")
        row["js_heap_mib"] = round(used / 1048576, 2)
        if errors or row["lang"] != lang or row["count"] != {"2.0.0": 1140, "2.5.0": 1374}.get(row["version"], 1374):
            raise RuntimeError((row, errors))
        return row


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("roots", type=Path, nargs="+")
    parser.add_argument("--rounds", default=5, type=int)
    parser.add_argument("--rate", default=4, type=int)
    parser.add_argument("--output", type=Path, required=True)
    args = parser.parse_args()
    rows = []
    with sync_playwright() as pw:
        with pw.chromium.launch(channel="msedge", args=["--mute-audio"]) as browser:
            for i in range(args.rounds):
                for lang in ("ru", "en"):
                    for root in (args.roots if i % 2 == 0 else args.roots[::-1]):
                        row = measure(browser, root, lang, args.rate)
                        rows.append(row)
                        print(row, flush=True)
    summary = {}
    for version, lang in sorted({(x["version"], x["lang"]) for x in rows}):
        samples = [x for x in rows if x["version"] == version and x["lang"] == lang]
        summary[version + "-" + lang] = {
            key: statistics.median(x[key] for x in samples)
            for key in ("menu_ms", "animations", "js_heap_mib")
        }
    print(summary)
    args.output.write_text(json.dumps({"rate": args.rate, "medians": summary, "runs": rows}, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
