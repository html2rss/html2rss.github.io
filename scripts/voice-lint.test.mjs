import { describe, expect, it } from "vitest";
import { lint } from "./voice-lint.mjs";

describe("voice-lint", () => {
  it("flags banned words with line numbers", () => {
    expect(lint("ok\nThis is Powerful and just fine")).toEqual([
      { line: 2, phrase: "powerful" },
      { line: 2, phrase: "just" },
    ]);
  });
  it("skips inline code, Code templates and other frontmatter", () => {
    const text =
      "---\nsidebar: legacy\ntitle: Ok\n---\nUse `just` here\n<Code code={`\n  just legacy\n`} />\n";
    expect(lint(text)).toEqual([]);
  });
  it("matches whole words only", () => {
    expect(lint("justice and advancedly")).toEqual([]);
    expect(lint("Whether you're new")).toEqual([{ line: 1, phrase: "whether you're" }]);
  });
  it("flags config-pack wording and triple-backtick fences", () => {
    expect(lint("Included configs work")).toEqual([{ line: 1, phrase: "included configs" }]);
    expect(lint("ok\n```bash\nls\n```")).toEqual([
      { line: 2, phrase: "triple-backtick fence (use <Code>)" },
      { line: 4, phrase: "triple-backtick fence (use <Code>)" },
    ]);
    expect(lint("<Code code={`\n  ```\n`} />")).toEqual([]);
  });
});
