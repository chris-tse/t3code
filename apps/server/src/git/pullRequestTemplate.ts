const STANDARD_PULL_REQUEST_TEMPLATE_PATHS = [
  ".github/pull_request_template.md",
  ".github/PULL_REQUEST_TEMPLATE.md",
  "docs/pull_request_template.md",
  "docs/PULL_REQUEST_TEMPLATE.md",
  "pull_request_template.md",
  "PULL_REQUEST_TEMPLATE.md",
] as const;
const STANDARD_PULL_REQUEST_TEMPLATE_PATHS_NORMALIZED = new Set(
  STANDARD_PULL_REQUEST_TEMPLATE_PATHS.map((candidate) =>
    normalizePathForGitHubConvention(candidate),
  ),
);

function normalizePathForGitHubConvention(input: string): string {
  return input.replaceAll("\\", "/").toLowerCase();
}

export function getStandardPullRequestTemplatePaths(): ReadonlyArray<string> {
  return STANDARD_PULL_REQUEST_TEMPLATE_PATHS;
}

export function isPullRequestTemplateFilePath(input: string): boolean {
  const normalized = normalizePathForGitHubConvention(input).trim();
  if (normalized.length === 0) {
    return false;
  }

  if (STANDARD_PULL_REQUEST_TEMPLATE_PATHS_NORMALIZED.has(normalized)) {
    return true;
  }

  return (
    normalized.startsWith(".github/pull_request_template/") &&
    normalized.endsWith(".md") &&
    normalized !== ".github/pull_request_template/.md"
  );
}
