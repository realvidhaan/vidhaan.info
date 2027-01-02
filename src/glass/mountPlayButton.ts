import { mount, unmount } from "svelte";
import PlayButton from "./PlayButton.svelte";

// The glass button is a Svelte component; this puts it inside a React element.
export function mountPlayButton(target: HTMLElement, onclick: () => void) {
  const button = mount(PlayButton, { target, props: { onclick } });
  return () => { void unmount(button); };
}
