import { Component } from "react";

/** Renders nothing (or a fallback) if a decorative child — e.g. the WebGL scene — fails. */
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}
