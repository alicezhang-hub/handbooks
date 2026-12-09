import json
from pathlib import Path
import tempfile
import unittest
from archive_feedback import archive, MARKER


class FeedbackArchiveTest(unittest.TestCase):
    def issue(self, number=3, **changes):
        issue = {'number':number,'title':'[建议反馈] 卷积图示','body':MARKER+'\n\n### 具体建议\n希望增加积分区间图。','state':'open','user':{'login':'sample-user'},'created_at':'2026-12-09T10:00:00Z','updated_at':'2026-12-09T10:00:00Z'}
        issue.update(changes)
        return issue

    def test_updates_and_deletion_do_not_touch_other_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            archive([self.issue(), self.issue(9)], root)
            (root/'records/README.md').write_text('keep', encoding='utf8')
            archive([self.issue(9, state='closed', body='[编辑后的反馈]')], root)
            self.assertFalse((root/'records/issue-3.md').exists())
            self.assertEqual((root/'records/README.md').read_text(encoding='utf8'), 'keep')
            text = (root/'records/issue-9.md').read_text(encoding='utf8')
            self.assertIn('已关闭', text)
            self.assertIn('[编辑后的反馈]', text)
            self.assertEqual(json.loads((root/'index.json').read_text(encoding='utf8'))['count'], 1)

    def test_untrusted_text_stays_data_and_invalid_number_cannot_escape(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            attack = '<script>alert(1)</script>\n$(touch NEVER)\n${{ secrets.TOKEN }}'
            archive([self.issue(body=attack)],root)
            text = (root/'records/issue-3.md').read_text(encoding='utf8')
            self.assertIn('&lt;script&gt;',text)
            self.assertIn('$(touch NEVER)',text)
            with self.assertRaises(ValueError):archive([self.issue(number='../escape')],root)
            self.assertTrue((root/'records/issue-3.md').exists())

    def test_pull_requests_and_normal_issues_are_not_archived(self):
        with tempfile.TemporaryDirectory() as tmp:
            result=archive([self.issue(pull_request={'url':'x'}),self.issue(title='普通事项',body='无标记')],Path(tmp),dry_run=True)
            self.assertEqual(result['count'],0)
            self.assertEqual(list(Path(tmp).iterdir()),[])


if __name__ == '__main__':unittest.main()
