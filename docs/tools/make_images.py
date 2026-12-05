"""
Eternal Hoard: generate images from eternal-hoard-prompts.txt with the Gemini API.

Every prompt is sent exactly as written. Nothing is rewritten, nothing is added.
Each image is saved as <CODE>.png in the folder "images" next to this script.

Usage
  python make_images.py                 all prompts that do not have an image yet
  python make_images.py E01 E02 V7      only these codes
  python make_images.py --list-models   show the image models your key can use
  python make_images.py --model NAME    use another model (default below)

Needs: pip install google-genai
       and an API key in the environment variable GEMINI_API_KEY
"""
import os, sys, time, re
from pathlib import Path

DEFAULT_MODEL = "gemini-2.5-flash-image"
HERE = Path(__file__).resolve().parent
PROMPTS = HERE / "eternal-hoard-prompts.txt"
OUT = HERE / "images"
LOG = HERE / "images-log.txt"
PAUSE = 4  # seconds between requests, to stay under rate limits


def aspect_for(code):
    if code == "A12":
        return "3:2"                      # the map
    if code.startswith("P") or code == "Q":
        return "1:1"                      # portraits
    if code.startswith("V"):
        return "2:3"                      # full-body enemies
    return "16:9"                         # scenes and backgrounds


def read_prompts():
    text = PROMPTS.read_text(encoding="utf-8")
    items = re.findall(r"^=== (\S+) ===\n(.+)$", text, re.M)
    if not items:
        sys.exit(f"No prompts found in {PROMPTS.name}")
    return [(code, prompt.strip()) for code, prompt in items]


def log(line):
    print(line)
    with LOG.open("a", encoding="utf-8") as f:
        f.write(time.strftime("%Y-%m-%d %H:%M  ") + line + "\n")


def main():
    args = sys.argv[1:]
    try:
        from google import genai
        from google.genai import types
    except ImportError:
        sys.exit("First run:  pip install google-genai")
    if not os.environ.get("GEMINI_API_KEY") and not os.environ.get("GOOGLE_API_KEY"):
        sys.exit("Set your key first. PowerShell:  $env:GEMINI_API_KEY=\"your-key\"")
    client = genai.Client()

    if "--list-models" in args:
        for m in client.models.list():
            if "image" in m.name:
                print(m.name)
        return

    model = DEFAULT_MODEL
    if "--model" in args:
        i = args.index("--model")
        model = args[i + 1]
        del args[i:i + 2]

    wanted = {a.upper() for a in args}
    todo = [(c, p) for c, p in read_prompts() if not wanted or c.upper() in wanted]
    OUT.mkdir(exist_ok=True)
    print(f"Model: {model}   Prompts: {len(todo)}   Output: {OUT}")

    done = failed = skipped = 0
    for code, prompt in todo:
        target = OUT / f"{code}.png"
        if target.exists() and not wanted:
            skipped += 1
            continue
        for attempt in (1, 2):
            try:
                resp = client.models.generate_content(
                    model=model,
                    contents=prompt,  # exactly as written in the file
                    config=types.GenerateContentConfig(
                        response_modalities=["IMAGE"],
                        image_config=types.ImageConfig(aspect_ratio=aspect_for(code)),
                    ),
                )
                parts = (resp.candidates or [None])[0]
                parts = parts.content.parts if parts and parts.content else []
                img = next((p.inline_data.data for p in parts if getattr(p, "inline_data", None)), None)
                if not img:
                    why = (resp.candidates[0].finish_reason if resp.candidates else "no image returned")
                    raise RuntimeError(f"no image ({why})")
                target.write_bytes(img)
                log(f"{code}  done")
                done += 1
                break
            except Exception as e:
                if attempt == 1:
                    time.sleep(PAUSE * 3)
                    continue
                log(f"{code}  FAILED  {e}")
                failed += 1
        time.sleep(PAUSE)

    print(f"\nFinished. {done} made, {failed} failed, {skipped} already there.")
    if failed:
        print("Run the script again to retry only the missing ones.")


if __name__ == "__main__":
    main()
