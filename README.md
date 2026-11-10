# Samuel Thulin

Hugo site (needs Hugo extended ≥ 0.121 for image processing), migrated from the
WordPress/Enfold site at samuelthulin.com. Bilingual: English at `/`, French at `/fr/`.
Every old URL is kept (`/projects/<slug>/`, `/fr/projets/`, `/fr/ateliers/`, `/fr/media-2/`…).

    ./serve.sh        # preview at http://localhost:1313
    hugo --gc         # build to public/

## Layout

    hugo.toml                     languages, menus, UI strings (per language)
    content/{en,fr}/
      _index.md                   home ("featured projets" heading)
      projects/_index.md          project grid page
      projects/<slug>.md          one file per project; front matter:
                                    image        cover used on home + grid
                                    weight       position in the grid
                                    featured     shown on home (newest 4)
                                    hidden       exists but not in the grid
                                    translationKey  links EN ⇄ FR versions
      workshops.md media.md about.md
    assets/uploads/               all images (originals; Hugo resizes them)
    assets/css, assets/js         styles; mobile menu, lightbox, scroll-to-top,
                                  photo animations (fade/pop/flip-in on scroll, hover effects)
    layouts/                      templates; shortcodes/gallery.html
    static/img/                   logo, language flags
    tools/convert-wp.py           one-off WordPress REST API → Markdown converter

Galleries in Markdown:

    {{< gallery >}}
    /uploads/2020/06/photo1.jpg
    /uploads/2020/06/photo2.jpg|alt text
    {{< /gallery >}}

Past workshops (workshops.md), newest first. The year is prepended to the
first paragraph; year groups alternate left/right automatically:

    {{< workshop year="2021" >}}
    Soundwalking event. On invitation from … 25 May 2021. Montréal, QC.

    Two back-to-back 75 min soundwalks…
    {{< /workshop >}}

YouTube/Vimeo use Hugo's built-in `{{< youtube id="…" >}}` / `{{< vimeo id="…" >}}`;
SoundCloud, Bandcamp and Audiomack players are raw `<iframe>`s.
