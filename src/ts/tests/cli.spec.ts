import { vi, describe, test, expect, beforeEach, afterEach, afterAll } from "vitest";


const { mockPlay } = vi.hoisted(() => ({
  mockPlay: vi.fn(),
}));

vi.mock("../index.js", () => ({
  play: mockPlay,
}));


describe("cli", () => {

  const originalArgv = process.argv;

  const mockExit = vi.spyOn(process, "exit")
    .mockImplementation((() => { throw new Error("process.exit"); }) as never);

  const mockError = vi.spyOn(console, "error")
    .mockImplementation(() => {});

  beforeEach(() => {
    vi.resetModules();
    mockPlay.mockReset();
    mockExit.mockReset()
      .mockImplementation((() => { throw new Error("process.exit"); }) as never);
    mockError.mockReset()
      .mockImplementation(() => {});
  });

  afterEach(() => {
    process.argv = originalArgv;
  });

  afterAll(() => {
    mockExit.mockRestore();
    mockError.mockRestore();
  });

  test("with no file argument, prints usage and exits with code 1", async () => {
    process.argv = ["node", "cli.js"];
    await expect(() => import("../cli.js")).rejects.toThrow("process.exit");
    expect(mockError).toHaveBeenCalledWith("Usage: node cli.js <path-to-audio-file>");
    expect(mockExit).toHaveBeenCalledWith(1);
  });

  test("with too many arguments, prints usage and exits with code 1", async () => {
    process.argv = ["node", "cli.js", "a.wav", "b.wav"];
    await expect(() => import("../cli.js")).rejects.toThrow("process.exit");
    expect(mockError).toHaveBeenCalledWith("Usage: node cli.js <path-to-audio-file>");
    expect(mockExit).toHaveBeenCalledWith(1);
  });

  test("with exactly one argument, calls play with the file path", async () => {
    process.argv = ["node", "cli.js", "song.mp3"];
    await import("../cli.js");
    expect(mockPlay).toHaveBeenCalledWith("song.mp3");
    expect(mockExit).not.toHaveBeenCalled();
  });

});
