"""Render HTML presentation slides to PNG files with Playwright."""

import argparse
from dataclasses import dataclass
from pathlib import Path

from playwright.sync_api import (
    Browser,
    BrowserContext,
    Locator,
    Page,
    Playwright,
    sync_playwright,
)

DEFAULT_OUTPUT_DIR: Path = Path("/tmp/slides-render")
DEFAULT_VIEWPORT_WIDTH: int = 1280
DEFAULT_VIEWPORT_HEIGHT: int = 720
SLIDE_SELECTOR: str = "section.slide-container"
TEXT_SELECTOR: str = "h1,h2,h3,h4,h5,h6,p,li"


@dataclass(frozen=True)
class RenderConfig:
    """Validated command-line configuration for rendering presentation slides."""

    html_path: Path
    output_dir: Path
    slide_numbers: list[int]
    viewport_width: int
    viewport_height: int
    chromium_executable: Path | None


def main() -> int:
    """Render the requested slides and return a process exit code."""
    config: RenderConfig = parse_arguments()
    with sync_playwright() as playwright:
        chromium_executable: Path = find_chromium_executable(
            playwright,
            config.chromium_executable,
        )
        browser: Browser = playwright.chromium.launch(
            headless=True,
            executable_path=str(chromium_executable),
        )
        context: BrowserContext = browser.new_context(
            viewport={
                "width": config.viewport_width,
                "height": config.viewport_height,
            }
        )
        page: Page = context.new_page()
        page.goto(config.html_path.as_uri(), wait_until="networkidle")
        slides: Locator = page.locator(SLIDE_SELECTOR)
        slide_count: int = slides.count()
        selected_slide_numbers: list[int] = validate_slide_numbers(
            config.slide_numbers,
            slide_count,
        )
        config.output_dir.mkdir(parents=True, exist_ok=True)
        overflow_slide_numbers: list[int] = render_selected_slides(
            slides,
            selected_slide_numbers,
            config.output_dir,
        )
        context.close()
        browser.close()
    print(
        f"Rendered {len(selected_slide_numbers)} slide(s) from "
        f"{config.html_path} to {config.output_dir}"
    )
    if not overflow_slide_numbers:
        print("Overflow check passed.")
        return 0
    formatted_slide_numbers: str = ", ".join(
        str(slide_number) for slide_number in overflow_slide_numbers
    )
    print(f"Text overflow detected on slide(s): {formatted_slide_numbers}")
    return 1


def parse_arguments() -> RenderConfig:
    """Parse and validate paths and viewport settings from the command line."""
    parser: argparse.ArgumentParser = argparse.ArgumentParser(
        description=(
            "Render .slide-container sections from an HTML presentation to PNG files."
        )
    )
    parser.add_argument("html_path", type=Path, help="Path to the presentation HTML.")
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=DEFAULT_OUTPUT_DIR,
        help=f"Screenshot directory. Default: {DEFAULT_OUTPUT_DIR}",
    )
    parser.add_argument(
        "--slides",
        type=int,
        nargs="+",
        default=[],
        metavar="N",
        help="One-based slide numbers to render. Default: all slides.",
    )
    parser.add_argument(
        "--viewport-width",
        type=int,
        default=DEFAULT_VIEWPORT_WIDTH,
        help=f"Browser viewport width. Default: {DEFAULT_VIEWPORT_WIDTH}",
    )
    parser.add_argument(
        "--viewport-height",
        type=int,
        default=DEFAULT_VIEWPORT_HEIGHT,
        help=f"Browser viewport height. Default: {DEFAULT_VIEWPORT_HEIGHT}",
    )
    parser.add_argument(
        "--chromium-executable",
        type=Path,
        default=None,
        help="Optional path to a Chromium executable.",
    )
    arguments: argparse.Namespace = parser.parse_args()
    html_path: Path = arguments.html_path.resolve()
    output_dir: Path = arguments.output_dir.resolve()
    slide_numbers: list[int] = arguments.slides
    viewport_width: int = arguments.viewport_width
    viewport_height: int = arguments.viewport_height
    chromium_executable: Path | None = arguments.chromium_executable
    if not html_path.is_file():
        parser.error(f"HTML file does not exist: {html_path}")
    if html_path.suffix.casefold() not in {".html", ".htm"}:
        parser.error(f"Expected an HTML file: {html_path}")
    if viewport_width <= 0 or viewport_height <= 0:
        parser.error("Viewport width and height must be positive integers.")
    if chromium_executable is not None:
        chromium_executable = chromium_executable.resolve()
        if not chromium_executable.is_file():
            parser.error(f"Chromium executable does not exist: {chromium_executable}")
    return RenderConfig(
        html_path=html_path,
        output_dir=output_dir,
        slide_numbers=slide_numbers,
        viewport_width=viewport_width,
        viewport_height=viewport_height,
        chromium_executable=chromium_executable,
    )


def find_chromium_executable(
    playwright: Playwright,
    configured_executable: Path | None,
) -> Path:
    """Find a usable Chromium executable from CLI input or Playwright caches."""
    if configured_executable is not None:
        return configured_executable
    bundled_executable: Path = Path(playwright.chromium.executable_path)
    if bundled_executable.is_file():
        return bundled_executable
    cache_roots: list[Path] = [
        Path.home() / "Library" / "Caches" / "ms-playwright",
        Path.home() / ".cache" / "ms-playwright",
    ]
    candidate_patterns: list[str] = [
        "chromium-*/chrome-mac/Chromium.app/Contents/MacOS/Chromium",
        "chromium-*/chrome-linux/chrome",
        "chromium-*/chrome-linux64/chrome",
        "chromium_headless_shell-*/chrome-headless-shell-*/chrome-headless-shell",
    ]
    candidates: list[Path] = []
    cache_root: Path
    candidate_pattern: str
    for cache_root in cache_roots:
        for candidate_pattern in candidate_patterns:
            candidate: Path
            for candidate in cache_root.glob(candidate_pattern):
                if candidate.is_file():
                    candidates.append(candidate)
    if candidates:
        candidates.sort(key=lambda candidate_path: candidate_path.stat().st_mtime)
        return candidates[-1]
    raise FileNotFoundError(
        "No Chromium executable was found. Run "
        "'uv run playwright install chromium' or pass --chromium-executable."
    )


def validate_slide_numbers(
    requested_slide_numbers: list[int],
    slide_count: int,
) -> list[int]:
    """Return valid one-based slide numbers, defaulting to the complete deck."""
    if slide_count == 0:
        raise ValueError(f"No slides matched {SLIDE_SELECTOR!r}.")
    if not requested_slide_numbers:
        return list(range(1, slide_count + 1))
    selected_slide_numbers: list[int] = []
    seen_slide_numbers: set[int] = set()
    slide_number: int
    for slide_number in requested_slide_numbers:
        if slide_number < 1 or slide_number > slide_count:
            raise ValueError(
                f"Slide {slide_number} is outside the valid range 1-{slide_count}."
            )
        if slide_number in seen_slide_numbers:
            continue
        selected_slide_numbers.append(slide_number)
        seen_slide_numbers.add(slide_number)
    return selected_slide_numbers


def render_selected_slides(
    slides: Locator,
    slide_numbers: list[int],
    output_dir: Path,
) -> list[int]:
    """Capture selected slides and return slide numbers with overflowing text."""
    overflow_slide_numbers: list[int] = []
    filename_width: int = max(2, len(str(slides.count())))
    slide_number: int
    for slide_number in slide_numbers:
        slide: Locator = slides.nth(slide_number - 1)
        output_path: Path = output_dir / (
            f"slide-{slide_number:0{filename_width}d}.png"
        )
        slide.screenshot(path=str(output_path))
        overflowing_text_count: int = count_overflowing_text_nodes(slide)
        if overflowing_text_count == 0:
            continue
        overflow_slide_numbers.append(slide_number)
        print(
            f"Slide {slide_number}: {overflowing_text_count} text node(s) "
            "extend beyond the slide."
        )
    return overflow_slide_numbers


def count_overflowing_text_nodes(slide: Locator) -> int:
    """Count visible text elements extending beyond any slide boundary."""
    overflowing_text_count: int = slide.evaluate(
        f"""slide => {{
            const slideBounds = slide.getBoundingClientRect();
            const textNodes = [...slide.querySelectorAll({TEXT_SELECTOR!r})];
            return textNodes.filter(node => {{
                const bounds = node.getBoundingClientRect();
                const hasSize = bounds.width > 0 && bounds.height > 0;
                if (!hasSize) {{
                    return false;
                }}
                return (
                    bounds.top < slideBounds.top - 1 ||
                    bounds.right > slideBounds.right + 1 ||
                    bounds.bottom > slideBounds.bottom + 1 ||
                    bounds.left < slideBounds.left - 1
                );
            }}).length;
        }}"""
    )
    return overflowing_text_count


if __name__ == "__main__":
    raise SystemExit(main())
