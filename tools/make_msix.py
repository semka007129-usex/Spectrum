"""Build and verify the Spectrum Store package. Use --arch all for all targets."""

import argparse
import base64
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import xml.etree.ElementTree as ET
import zipfile

from PIL import Image

from make_installer import (BUILD, EXCLUDE, MACHINES, OUT, ROOT, archive_previous,
                            verify_machine, verify_no_installers)


IDENTITY = "mrsemkaz.SpectrumEducation"
PUBLISHER = "CN=F2BDD065-8832-4FC9-8891-0F9A5852D149"
LANGUAGES = ("ru-RU", "en-US")
MANIFEST = r"""<?xml version="1.0" encoding="utf-8"?>
<Package xmlns="http://schemas.microsoft.com/appx/manifest/foundation/windows10"
         xmlns:uap="http://schemas.microsoft.com/appx/manifest/uap/windows10"
         xmlns:rescap="http://schemas.microsoft.com/appx/manifest/foundation/windows10/restrictedcapabilities"
         IgnorableNamespaces="uap rescap">
  <Identity Name="{name}" Publisher="{publisher}" Version="{version}" ProcessorArchitecture="{arch}" />
  <Properties>
    <DisplayName>Spectrum Education</DisplayName>
    <PublisherDisplayName>mrsemkaz</PublisherDisplayName>
    <Logo>Assets\StoreLogo.png</Logo>
  </Properties>
  <Dependencies>
    <TargetDeviceFamily Name="Windows.Desktop" MinVersion="{minimum}" MaxVersionTested="10.0.26100.0" />
  </Dependencies>
  <Resources>
    {resources}
  </Resources>
  <Applications>
    <Application Id="Spectrum" Executable="Spectrum.exe" EntryPoint="Windows.FullTrustApplication">
      <uap:VisualElements DisplayName="Spectrum Education"
          Description="Spectrum Education — интерактивные образовательные курсы / interactive educational courses"
          Square44x44Logo="Assets\Square44x44Logo.png" Square150x150Logo="Assets\Square150x150Logo.png" BackgroundColor="transparent" />
    </Application>
  </Applications>
  <Capabilities>
    <rescap:Capability Name="runFullTrust" />
  </Capabilities>
</Package>
"""


def verify(package, version, payload, arch):
    with zipfile.ZipFile(package) as archive:
        verify_no_installers(archive.namelist())
        manifest = ET.fromstring(archive.read("AppxManifest.xml"))
        expected_identity = {"Name": IDENTITY, "Publisher": PUBLISHER,
                             "Version": version, "ProcessorArchitecture": arch}
        if manifest.find("{*}Identity").attrib != expected_identity:
            raise ValueError("Incorrect Microsoft Store package identity")
        languages = tuple(node.get("Language") for node in manifest.findall("{*}Resources/{*}Resource"))
        if languages != LANGUAGES:
            raise ValueError(f"Incorrect package languages: {languages}")

        for name in ("Spectrum.exe", "WebView2Loader.dll", f"runtimes/win-{arch}/native/WebView2Loader.dll"):
            verify_machine(archive.read(name), arch, name)

        blockmap = ET.fromstring(archive.read("AppxBlockMap.xml"))
        if not blockmap.attrib["HashMethod"].endswith("#sha256"):
            raise ValueError("Microsoft Store requires SHA-256 block hashes")
        listed = set()
        for entry in blockmap.findall("{*}File"):
            name = entry.attrib["Name"].replace("\\", "/")
            listed.add(name)
            with archive.open(name) as packaged, (payload / name).open("rb") as original:
                for block in entry.findall("{*}Block"):
                    data = packaged.read(65536)
                    if data != original.read(65536) or hashlib.sha256(data).digest() != base64.b64decode(block.attrib["Hash"]):
                        raise ValueError(f"Block verification failed: {name}")
                if packaged.read(1) or original.read(1):
                    raise ValueError(f"Incomplete block map for {name}")
        expected_files = {file.relative_to(payload).as_posix() for file in payload.rglob("*") if file.is_file()}
        footprint = {"AppxBlockMap.xml", "[Content_Types].xml"}
        if listed != expected_files or set(archive.namelist()) != listed | footprint:
            raise ValueError("Package contents do not match the build payload")
        print(f"Verified identity, languages, {arch}, and SHA-256 of {len(listed)} files. No nested installers.")


def build(arch):
    root = Path(ROOT)
    project = root / "src/Spectrum.csproj"
    version = ET.parse(project).findtext(".//Version") + ".0"
    sdk = Path(os.environ["ProgramFiles(x86)"]) / "Windows Kits/10/bin"
    makeappx = max(
        sdk.glob("*/x64/makeappx.exe"),
        key=lambda path: tuple(map(int, path.parent.parent.name.split("."))),
        default=None,
    )
    if makeappx is None:
        raise SystemExit("Install the Windows SDK with MakeAppx.exe.")

    Path(BUILD).mkdir(exist_ok=True)
    Path(OUT).mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="spectrum-msix-", dir=BUILD) as work_dir:
        work = Path(work_dir)
        payload = work / "payload"
        subprocess.run(["dotnet", "build", str(project), "-t:Rebuild", "-c", "Release",
                        f"-p:PlatformTarget={arch}", "-o", str(payload)], cwd=root, check=True)
        # Preserve the Store layout across SDK versions that only emit runtimes/.
        loader = payload / f"runtimes/win-{arch}/native/WebView2Loader.dll"
        shutil.copy2(loader, payload / loader.name)
        for source in (root / "web").rglob("*"):
            relative = source.relative_to(root)
            if source.is_file() and not EXCLUDE.search(relative.as_posix()):
                target = payload / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, target)
        shutil.copy2(root / "LICENSE.txt", payload)
        shutil.copy2(root / "setup/License.en.txt", payload / "LICENSE.en.txt")

        assets = payload / "Assets"
        assets.mkdir()
        with Image.open(root / "assets/spectrum.ico") as icon:
            for name, size in (("StoreLogo", 50), ("Square44x44Logo", 44), ("Square150x150Logo", 150)):
                icon.convert("RGBA").resize((size, size), Image.Resampling.LANCZOS).save(assets / f"{name}.png")
        resources = '\n    '.join(f'<Resource Language="{language}" />' for language in LANGUAGES)
        (payload / "AppxManifest.xml").write_text(
            MANIFEST.format(name=IDENTITY, publisher=PUBLISHER, version=version, resources=resources,
                            arch=arch, minimum="10.0.22621.0" if arch == "arm64" else "10.0.19045.0"),
            encoding="utf-8",
        )

        package = work / f"Spectrum-Education-{version}-{arch}.msix"
        log_path = Path(BUILD) / f"make_msix-{arch}.log"
        with log_path.open("wb") as log:
            result = subprocess.run([str(makeappx), "pack", "/d", str(payload), "/p", str(package), "/o"],
                                    stdout=log, stderr=subprocess.STDOUT)
        if result.returncode:
            raise SystemExit(f"MakeAppx failed ({result.returncode}): {log_path}")
        verify(package, version, payload, arch)
        folder = Path(OUT) if arch == "x64" else Path(OUT) / "Windows"
        folder.mkdir(exist_ok=True)
        archive_previous(folder, rf"Spectrum-Education-[\d.]+-{arch}\.msix", {package.name})
        destination = folder / package.name
        os.replace(package, destination)
        print(f"{destination}: {destination.stat().st_size / 1048576:.1f} MiB")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--arch", choices=(*MACHINES, "all"), default="x64")
    args = parser.parse_args()
    for arch in (MACHINES if args.arch == "all" else (args.arch,)):
        build(arch)


if __name__ == "__main__":
    main()
