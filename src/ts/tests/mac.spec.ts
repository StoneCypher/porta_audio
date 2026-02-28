import { vi, describe, test, expect, beforeEach } from "vitest";
import { resolve } from "node:path";


const { mockSpawn } = vi.hoisted(() => ({
  mockSpawn: vi.fn(),
}));

vi.mock("node:child_process", () => ({
  spawn: mockSpawn,
}));


import { mac_play } from "../mac.js";


describe("mac_play", () => {

  beforeEach(() => {
    mockSpawn.mockReset();
  });

  test("spawns afplay with the resolved file path", () => {
    mac_play("test.wav");
    expect(mockSpawn).toHaveBeenCalledWith("afplay", [resolve("test.wav")]);
  });

  test("returns the spawned child process", () => {
    const fakeChild = { pid: 42 };
    mockSpawn.mockReturnValue(fakeChild);
    expect(mac_play("test.wav")).toBe(fakeChild);
  });

});
