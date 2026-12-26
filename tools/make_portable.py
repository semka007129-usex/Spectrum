"""Build a single offline distribution with native launchers and one web/ tree."""
import os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile

from make_installer import BUILD, EXCLUDE, OUT, ROOT, STORED, archive_previous, verify_no_installers

TARGETS = {
    "linux": ("amd64", "386", "arm64", "arm", "riscv64"),
    "freebsd": ("amd64", "386", "arm64"),
    "darwin": ("amd64", "arm64"),
    "openbsd": ("amd64",),
    "netbsd": ("amd64",),
}


def compatible_media(path):
    """Keep the original tracks and credits. Cache portable-only conversions outside web/."""
    relative = path.relative_to(Path(ROOT) / "web/media")
    video = path.suffix == ".webm"
    target = (Path(BUILD) / "portable-media" / relative).with_suffix(".mp4" if video else ".mp3")
    if not target.is_file() or target.stat().st_mtime_ns < path.stat().st_mtime_ns:
        target.parent.mkdir(parents=True, exist_ok=True)
        tmp = target.with_name("new-" + target.name)
        args = ["ffmpeg", "-nostdin", "-loglevel", "error", "-y", "-threads", "2", "-i", str(path)]
        if video:
            args += ["-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", "-pix_fmt", "yuv420p",
                     "-c:v", "libx264", "-threads", "2", "-preset", "veryfast", "-crf", "22",
                     "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart"]
        else:
            args += ["-vn", "-c:a", "libmp3lame", "-b:a", "80k" if relative.parts[0] == "voice" else "160k"]
        subprocess.run(args + [str(tmp)], check=True)
        os.replace(tmp, target)
    return target, "web/media/compat/" + target.relative_to(Path(BUILD) / "portable-media").as_posix()


def media_files(root):
    paths = sorted(p for p in (root / "web/media").rglob("*") if p.suffix in (".webm", ".oga", ".ogg"))
    with ThreadPoolExecutor(max_workers=2) as pool:
        return list(pool.map(compatible_media, paths))


def build_launchers(source, work):
    go = shutil.which("go")
    if not go:
        raise SystemExit("Go 1.24 or newer is required to build the portable launchers.")
    env = dict(os.environ, CGO_ENABLED="0", GOAMD64="v1", GO386="sse2", GOARM="7", GOARM64="v8.0")
    subprocess.run([go, "test", "./..."], cwd=source, env=env, check=True)
    for system, archs in TARGETS.items():
        for arch in archs:
            binary = work / f"spectrum-{system}-{arch}"
            subprocess.run([go, "build", "-trimpath", "-buildvcs=false", "-ldflags=-s -w",
                            "-o", str(binary), "."], cwd=source, check=True,
                           env=dict(env, GOOS=system, GOARCH=arch))
            meta = subprocess.check_output([go, "version", "-m", str(binary)], text=True, cwd=source)
            settings = {line.strip() for line in meta.splitlines()}
            for entry in ("GOOS=" + system, "GOARCH=" + arch, "CGO_ENABLED=0"):
                if "build\t" + entry not in settings:
                    raise ValueError(f"{binary.name}: missing {entry}")
            print("Verified", binary.name, flush=True)
            yield binary


def main():
    root = Path(ROOT)
    source = root / "portable"
    version = ET.parse(root / "src/Spectrum.csproj").findtext(".//Version")
    prefix = f"Spectrum-{version}/"
    Path(BUILD).mkdir(exist_ok=True)
    destination = Path(OUT) / "Portable"
    destination.mkdir(parents=True, exist_ok=True)
    alternatives = media_files(root)
    with tempfile.TemporaryDirectory(prefix="spectrum-portable-", dir=BUILD) as tmp:
        work = Path(tmp)
        launchers = list(build_launchers(source, work))
        goroot = Path(subprocess.check_output(["go", "env", "GOROOT"], text=True, cwd=source).strip())
        package = work / f"Spectrum-Portable-{version}.zip"
        entries = {"Spectrum": source / "Spectrum", "Spectrum.command": source / "Spectrum",
                   **{"bin/" + f.name: f for f in launchers}}
        with zipfile.ZipFile(package, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
            for name, file in entries.items():
                info = zipfile.ZipInfo.from_file(file, prefix + name)
                info.create_system = 3
                info.external_attr = 0o100755 << 16
                data = file.read_bytes()
                if file.parent == source:
                    data = data.replace(b"\r\n", b"\n")
                z.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
            for name, path in (("README.txt", source / "README.txt"), ("LICENSE.txt", root / "LICENSE.txt"),
                               ("LICENSE.en.txt", root / "setup/License.en.txt"), ("LICENSE-Go.txt", goroot / "LICENSE")):
                z.write(path, prefix + name)
            for path in (root / "web").rglob("*"):
                name = path.relative_to(root).as_posix()
                if name == "web/index.html":
                    html = path.read_bytes()
                    if html.count(b"<html ") != 1:
                        raise ValueError("Expected one html element")
                    z.writestr(prefix + name, html.replace(b"<html ", b"<html data-media-fallback "))
                elif path.is_file() and not EXCLUDE.search(name):
                    z.write(path, prefix + name, compress_type=zipfile.ZIP_STORED if path.suffix.lower() in STORED
                            else zipfile.ZIP_DEFLATED)
            for path, name in alternatives:
                z.write(path, prefix + name, compress_type=zipfile.ZIP_STORED)
        with zipfile.ZipFile(package) as z:
            verify_no_installers(z.namelist())
            z.getinfo(prefix + "web/index.html")
            for name in entries:
                if z.getinfo(prefix + name).external_attr >> 16 != 0o100755:
                    raise ValueError("Missing executable bit: " + name)
            bad = z.testzip()
            if bad or len(z.namelist()) != len(set(z.namelist())):
                raise ValueError(f"Bad portable archive: {bad or 'duplicate names'}")
        archive_previous(destination, r"Spectrum-Portable-[\d.]+\.zip", {package.name})
        os.replace(package, destination / package.name)
        print(destination / package.name)


if __name__ == "__main__":
    main()
