# Free Resume Website Templates

Eight free resume designs you can use two ways: make a one-page PDF resume online in your browser, or put your resume online as your own website on GitHub Pages. No coding, no sign-up fees, no paywall when you want your PDF.

<p align="center">
  <a href="https://webbysaad.com/free-resume-builder/"><b>Make your resume online (free)</b></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://craftedbysaad.github.io/resume-website-templates/">See the live demo</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="https://webbysaad.com/how-to-build-a-resume-website-free-ai/">Read the step-by-step guide</a>
</p>

### Quickest way: the free online resume builder

Pick a design, fill in a form, see a live preview and download your PDF. No GitHub account and no sign-up needed. Click a screenshot to open it.

<a href="https://webbysaad.com/free-resume-builder/"><img src="screenshots/free-resume-builder-designs.webp" alt="The 8 resume designs in the free online resume builder on Web by Saad" width="100%"></a>

<a href="https://webbysaad.com/free-resume-builder/"><img src="screenshots/free-resume-builder-editor.webp" alt="Resume builder form with a live preview and a Download PDF button" width="100%"></a>

Want your resume as a website with its own link instead? Follow the steps below.

## What you get

- 8 designs, switch with one word: Studio, Classic, Minimal, Code, Bold, Timeline, Elegant, Sidebar
- Your photo, or your initials if you prefer no photo
- A "Save as PDF" button that turns the page into a clean one-page PDF resume
- Works on phones, tablets and laptops
- Fonts are included in the repo, so the page loads fast and works without Google Fonts
- Free hosting on GitHub Pages, with a link like `yourname.github.io/resume-website-templates`

More designs are coming soon.

## The designs

| Design | Good for |
| --- | --- |
| Studio | Designers, photographers, creative work |
| Classic | Any job, looks like a printed CV |
| Minimal | Anyone who wants a quiet, simple page |
| Code | Developers and technical roles |
| Bold | Students, sales, marketing |
| Timeline | People with several jobs to show |
| Elegant | Business, finance, senior roles |
| Sidebar | A modern all-rounder |

Preview any design on the demo by adding `?template=name` to the link, for example `?template=classic`.

| | |
| --- | --- |
| ![Studio](previews/studio.webp) | ![Classic](previews/classic.webp) |
| ![Minimal](previews/minimal.webp) | ![Code](previews/code.webp) |
| ![Bold](previews/bold.webp) | ![Timeline](previews/timeline.webp) |
| ![Elegant](previews/elegant.webp) | ![Sidebar](previews/sidebar.webp) |

## Make it yours (no coding)

1. Create a free account on [GitHub](https://github.com).
2. Open this repository and click **Fork**, then **Create fork**. You now have your own copy.
3. In your copy, open `data.js` and click the pencil icon to edit.
4. Replace the text between the quotes with your own details: name, title, email, experience, projects, skills. Keep the quotes and commas.
5. Pick a design: change `template: "studio"` to any design name from the table above.
6. Add your photo: click **Add file** then **Upload files**, upload your picture, and write its file name in `photo: "your-photo.jpg"`. Leave it as `photo: ""` to show your initials instead.
7. Click **Commit changes** to save.
8. Go to **Settings**, then **Pages**. Under "Branch" choose `main` and `/ (root)`, then click **Save**.
9. Wait one or two minutes. Your resume is live at `https://YOUR-USERNAME.github.io/resume-website-templates/`.

Tip: to change the link to something shorter, rename the repository in **Settings** (for example to `resume`).

## Save your resume as a PDF

Open your live page, click **Save as PDF**, and in the print window choose **Save as PDF** as the destination. Each design prints on one A4 page when your content is a normal resume length.

## Privacy

Your resume page is public. Think twice before adding a phone number or home address. An email address and a LinkedIn link are usually enough.

## Files

- `data.js` is the only file you need to edit.
- `app.js` turns your data into the page.
- `style.css` holds all eight designs.
- `fonts/` holds the font files (SIL Open Font License).

## Credits and license

Made by [Muhammad Saad](https://craftedbysaad.github.io) of [Web by Saad](https://webbysaad.com). The demo uses his own resume.

Code is released under the MIT License, so you can use it for free, including for clients. A small credit link in the footer is appreciated but not required. Fonts keep their own SIL Open Font License, see `fonts/OFL-*.txt`.
