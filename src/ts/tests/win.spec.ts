import { vi, describe, test, expect, beforeEach } from "vitest";
import { resolve } from "node:path";


const { mockSpawn } = vi.hoisted(() => ({
  mockSpawn: vi.fn(),
}));

vi.mock("node:child_process", () => ({
  spawn: mockSpawn,
}));


import { win_play } from "../win.js";


describe("win_play", () => {

  beforeEach(() => {
    mockSpawn.mockReset();
  });

  test("spawns powershell with Media.SoundPlayer and the resolved path", () => {
    win_play("test.wav");
    const resolved = resolve("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("powershell", [
      "-c", "(", "New-Object", "Media.SoundPlayer", `"${resolved}"`, ").PlaySync();"
    ]);
  });

  test("returns the spawned child process", () => {
    const fakeChild = { pid: 42 };
    mockSpawn.mockReturnValue(fakeChild);
    expect(win_play("test.wav")).toBe(fakeChild);
  });

});
