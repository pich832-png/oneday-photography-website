# Photo library

Photos can be referenced as `drive:<fileId>` (Drive file shared with link) or local files. For local, put photos in a folder per project, matching `folder` in `js/data.js`, e.g.

    images/ritz-carlton-maldives/01.jpg
    images/food/aulis-phuket/01.jpg
    images/hero.jpg      (hero background)
    images/portrait.jpg  (about section)

Then list the filenames in `photos: [...]` of that project in `js/data.js`.
Export web-sized JPGs (long edge ~2400px, quality ~82).
