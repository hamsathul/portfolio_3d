import { Component } from 'react';

// If WebGL is missing or a model fails to load, keep the still picture.
export class KeepPicture extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export function wantsStill() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);
}
