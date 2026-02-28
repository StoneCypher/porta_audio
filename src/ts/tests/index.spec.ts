import { vi, describe, test, expect, beforeEach, afterEach } from "vitest";
import { resolve } from "node:path";


const { mockSpawn, mockExecSync } = vi.hoisted(() => ({
  mockSpawn: vi.fn(),
  mockExecSync: vi.fn(),
}));

vi.mock("node:child_process", () => ({
  spawn: mockSpawn,
  execSync: mockExecSync,
}));


const originalPlatform = process.platform;


describe("play", () => {

  beforeEach(() => {
    vi.resetModules();
    mockSpawn.mockReset();
    mockExecSync.mockReset();
  });

  afterEach(() => {
    Object.defineProperty(process, "platform", { value: originalPlatform });
  });

  test("on darwin, spawns afplay", async () => {
    Object.defineProperty(process, "platform", { value: "darwin" });
    const { play } = await import("../index.js");
    play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("afplay", [resolve("test.wav")]);
  });

  test("on win32, spawns powershell", async () => {
    Object.defineProperty(process, "platform", { value: "win32" });
    const { play } = await import("../index.js");
    play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("powershell", expect.any(Array));
  });

  test("on linux with ffplay installed, spawns ffplay", async () => {
    Object.defineProperty(process, "platform", { value: "linux" });
    mockExecSync.mockReturnValue(Buffer.from(""));
    const { play } = await import("../index.js");
    play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("ffplay", [resolve("test.wav")]);
  });

  test("on linux without ffplay, falls back to aplay", async () => {
    Object.defineProperty(process, "platform", { value: "linux" });
    mockExecSync.mockImplementation(() => { throw new Error("not found"); });
    const { play } = await import("../index.js");
    play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("aplay", [resolve("test.wav")]);
  });

  test("on aix, throws not supported", async () => {
    Object.defineProperty(process, "platform", { value: "aix" });
    const { play } = await import("../index.js");
    expect(() => play("test.wav")).toThrow("Audio playback is not supported on aix");
  });

  test("on android, throws not supported", async () => {
    Object.defineProperty(process, "platform", { value: "android" });
    const { play } = await import("../index.js");
    expect(() => play("test.wav")).toThrow("Audio playback is not supported on android");
  });

  test("on freebsd, throws not supported", async () => {
    Object.defineProperty(process, "platform", { value: "freebsd" });
    const { play } = await import("../index.js");
    expect(() => play("test.wav")).toThrow("Audio playback is not supported on freebsd");
  });

  test("on openbsd, throws not supported", async () => {
    Object.defineProperty(process, "platform", { value: "openbsd" });
    const { play } = await import("../index.js");
    expect(() => play("test.wav")).toThrow("Audio playback is not supported on openbsd");
  });

  test("on sunos, throws not supported", async () => {
    Object.defineProperty(process, "platform", { value: "sunos" });
    const { play } = await import("../index.js");
    expect(() => play("test.wav")).toThrow("Audio playback is not supported on sunos");
  });

  test("on unknown platform, throws unknown OS error", async () => {
    Object.defineProperty(process, "platform", { value: "haiku" });
    const { play } = await import("../index.js");
    expect(() => play("test.wav")).toThrow("Audio playback is not supported on unknown OS haiku");
  });

});
