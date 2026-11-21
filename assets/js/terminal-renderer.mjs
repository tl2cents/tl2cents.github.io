import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import { createTerminalController } from "./terminal-controller.mjs";

export function create(options) {
  return createTerminalController({ ...options, Terminal, FitAddon });
}
