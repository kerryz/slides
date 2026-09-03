PowerPoint-like slides, using plain HTML and CSS, enabling LLM-assisted slide creation

`demex.se` is the first presentation to implement this:

* CSS classes as default building blocks for slides, see `demex.se/style.css`
* Tailwind: `tailwindcss -i demex.se/index.css -w -o demex.se/tailwind.css`
* Local server if you need js functionality, e.g. presentation mode: `uv run python -m http.server 8020`
* see `demex.se/README.md` for demex-specific `three.js` part, this will probably not be needed for most other presentations

# Presentation mode

`presentationmode.js` enables entering presentation mode:

* press the play button to enter presentation mode
* one slide (`slide-container`) is shown at a time
* navigate with left and right arrows
* exit presentation mode with ESC

To also hide browser url and tabs bar, one can launch e.g. Chrome with the `--app` argument:

    /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --app=http://localhost:8020/digitaledge.se/index.html 

# Export to PDF

In `style.css` the `@media print` section handles print settings.  
Chrome doesn't render shadows correctly, so I used Safari instead. 
In Safari print settings, I created a custom page size with width=304 mm, height = 171 mm, keeping the 1280x720 ratio. And 0 margins. 
Ensure that `Print backgrounds` is checked.

# Playwright

Used by LLMs to render and validate slides. Install with:

```
uv sync
uv run playwright install chromium
```

Verify works: `uv run playwright open -b chromium https://example.com`
