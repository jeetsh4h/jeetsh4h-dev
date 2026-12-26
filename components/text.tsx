/** Things that read badly when a line ends in the middle of them: hyphenated
    words, a number and its unit, a name and its year, and the last two words. */
const TOGETHER =
  /(\S*\w[-–]\w\S*|\d[\d.,]* (?:ms|mm|seconds|times)\b|(?:\d{1,2} )?(?:summer|December|Weather4Cast|CVIP|NCVPRIPG) \d{4}\S*|New York City\S*|\S+ \S{1,11}$)/i;

export default function Text({ children }: { children: string }) {
  return children.split(TOGETHER).map((part, i) =>
    i % 2 ?
      <span
        key={i}
        // With very large text there may be no room for that.
        className="min-[18rem]:whitespace-nowrap"
      >
        {part}
      </span>
    : part,
  );
}
