import { vi, describe, test, expect, beforeEach } from "vitest";
import { resolve } from "node:path";


const { mockSpawn, mockExecSync } = vi.hoisted(() => ({
  mockSpawn: vi.fn(),
  mockExecSync: vi.fn(),
}));

vi.mock("node:child_process", () => ({
  spawn: mockSpawn,
  execSync: mockExecSync,
}));


describe("lin_play", () => {

  beforeEach(() => {
    vi.resetModules();
    mockSpawn.mockReset();
    mockExecSync.mockReset();
  });

  test("uses ffplay when it is installed", async () => {
    mockExecSync.mockReturnValue(Buffer.from("/usr/bin/ffplay"));
    const { lin_play } = await import("../linux.js");
    lin_play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("ffplay", [resolve("test.wav")]);
  });

  test("falls back to aplay when ffplay is not installed", async () => {
    mockExecSync.mockImplementation(() => { throw new Error("not found"); });
    const { lin_play } = await import("../linux.js");
    lin_play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("aplay", [resolve("test.wav")]);
  });

  test("returns the spawned child process", async () => {
    const fakeChild = { pid: 42 };
    mockSpawn.mockReturnValue(fakeChild);
    mockExecSync.mockReturnValue(Buffer.from(""));
    const { lin_play } = await import("../linux.js");
    expect(lin_play("test.wav")).toBe(fakeChild);
  });

});
