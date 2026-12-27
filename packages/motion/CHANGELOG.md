# Changelog

## 0.2.0

### Minor Changes

- 374472b: Add the package: animations for any framework, built on anime.js and paced by the
  design tokens. `reveal` brings an element or a list into view, `sequence` does it
  in steps on a timeline, and `attach` ties them to an element in Svelte and React.
  `revealText` does it word by word or line by line, and `count` counts up to a number.
  With `autoplay: 'visible'`, they wait for the content to scroll into view; with
  `'each'`, every element `reveal` brings waits for its own turn.
  `page.css`, `shareElement` and `changePage` are for page transitions, on the view
  transitions of the browser.
