"""Archive public feedback issues as data. Issue content is never executed."""
from __future__ import annotations
import argparse
import html
import json
import os
from pathlib import Path
import re
import urllib.request

REPOSITORY = 'alicezhang-hub/handbooks'
MARKER = '<!-- handbooks-feedback:v1 -->'
ROOT = Path(__file__).resolve().parents[2]


def is_feedback(issue: dict) -> bool:
    return not issue.get('pull_request') and (
        str(issue.get('title', '')).startswith('[建议反馈]')
        or MARKER in (issue.get('body') or '')
    )


def api_issues(repository: str, token: str = '') -> list[dict]:
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'handbooks-feedback-archive', 'X-GitHub-Api-Version': '2022-11-28'}
    if token:
        headers['Authorization'] = 'Bearer ' + token
    issues = []
    for page in range(1, 1001):
        url = f'https://api.github.com/repos/{repository}/issues?state=all&per_page=100&page={page}'
        with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=40) as response:
            batch = json.load(response)
        if not isinstance(batch, list):
            raise ValueError('Unexpected GitHub response')
        issues.extend(issue for issue in batch if is_feedback(issue))
        if len(batch) < 100:
            return issues
    raise RuntimeError('Issue pagination exceeded the archive limit; existing files were not changed.')


def normalized(issue: dict) -> dict:
    number = issue.get('number')
    if type(number) is not int or number <= 0:
        raise ValueError('Issue number must be a positive integer')
    user = issue.get('user') or {}
    return {
        'number': number,
        'title': str(issue.get('title', '')).replace('\r', '').replace('\n', ' '),
        'author': str(user.get('login', 'unknown')),
        'state': 'closed' if issue.get('state') == 'closed' else 'open',
        'created_at': str(issue.get('created_at', '')),
        'updated_at': str(issue.get('updated_at', '')),
        'url': f'https://github.com/{REPOSITORY}/issues/{number}',
        'body': str(issue.get('body') or ''),
        'record': f'records/issue-{number}.md',
    }


def markdown(record: dict) -> str:
    safe = lambda value: html.escape(str(value), quote=False)
    body = record['body'].replace(MARKER, '').strip()
    return (
        f"# #{record['number']} · {safe(record['title'])}\n\n"
        f"- 作者：{safe(record['author'])}\n"
        f"- 状态：{'已关闭' if record['state'] == 'closed' else '讨论中'}\n"
        f"- 创建：{safe(record['created_at'])}\n"
        f"- 更新：{safe(record['updated_at'])}\n"
        f"- 原始反馈与讨论：{record['url']}\n\n---\n\n"
        f"{safe(body)}\n"
    )


def archive(issues: list[dict], destination: Path, dry_run: bool = False) -> dict:
    # Validate every record before writing, so a bad response cannot delete files.
    records = [normalized(issue) for issue in issues if is_feedback(issue)]
    records.sort(key=lambda item: item['number'], reverse=True)
    if len({record['number'] for record in records}) != len(records):
        raise ValueError('Duplicate issue numbers')
    result = {'format': 'handbooks-feedback-v1', 'repository': REPOSITORY, 'count': len(records), 'items': records}
    if dry_run:
        return result
    record_dir = destination / 'records'
    record_dir.mkdir(parents=True, exist_ok=True)
    wanted = {f"issue-{record['number']}.md" for record in records}
    for record in records:
        (destination / record['record']).write_text(markdown(record), encoding='utf-8')
    # Remove only generated records of issues that were deleted or reclassified.
    for path in record_dir.glob('issue-*.md'):
        if re.fullmatch(r'issue-[1-9]\d*\.md', path.name) and path.name not in wanted:
            path.unlink()
    (destination / 'index.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    repository = os.environ.get('GITHUB_REPOSITORY', REPOSITORY)
    if repository != REPOSITORY:
        raise ValueError('This archive is bound to alicezhang-hub/handbooks')
    result = archive(api_issues(repository, os.environ.get('GITHUB_TOKEN', '')), ROOT / 'feedback', args.dry_run or os.environ.get('FEEDBACK_DRY_RUN') == '1')
    print(f"Feedback archive checked: {result['count']} issue(s).")


if __name__ == '__main__':
    main()
