// Groups the microphone's 128-sample blocks, so the page gets fewer messages.
class Mic extends AudioWorkletProcessor {
  constructor() { super(); this.block = new Float32Array(2048); this.at = 0; }
  process([input]) {
    for (const sample of input[0] ?? []) {
      this.block[this.at++] = sample;
      if (this.at === this.block.length) { this.port.postMessage(this.block.slice()); this.at = 0; }
    }
    return true;
  }
}
registerProcessor('mic', Mic);
