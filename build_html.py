import os
import subprocess
import sys

def install_and_import(package):
    try:
        import markdown
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
        import markdown

install_and_import('markdown')
import markdown

docs_dir = r"c:\Users\Connect2Aryans\Desktop\djangoproj\docs"

html_template = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <style>
        body {{ font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif; line-height: 1.6; padding: 2rem; max-width: 900px; margin: 0 auto; color: #333; }}
        pre {{ background: #f6f8fa; padding: 16px; border-radius: 6px; overflow: auto; }}
        code {{ font-family: ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace; background: #f6f8fa; padding: 0.2em 0.4em; border-radius: 6px; }}
        table {{ border-collapse: collapse; width: 100%; margin-bottom: 16px; }}
        th, td {{ border: 1px solid #d0d7de; padding: 6px 13px; }}
        th {{ background-color: #f6f8fa; }}
        blockquote {{ border-left: 0.25em solid #d0d7de; color: #656d76; padding: 0 1em; margin: 0; }}
        img {{ max-width: 100%; box-sizing: content-box; }}
    </style>
    <!-- Mermaid for diagrams -->
    <script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
</head>
<body>
    <div id="content">
        {content}
    </div>
    <script>
        // Convert language-mermaid blocks to mermaid divs
        document.querySelectorAll('code.language-mermaid').forEach(function(el) {{
            var pre = el.parentNode;
            if (pre.tagName === 'PRE') {{
                var div = document.createElement('div');
                div.className = 'mermaid';
                div.textContent = el.textContent;
                pre.parentNode.replaceChild(div, pre);
            }}
        }});
        mermaid.initialize({{ startOnLoad: true, theme: 'default' }});
    </script>
</body>
</html>
"""

print("Starting conversion...")
count = 0
for filename in os.listdir(docs_dir):
    if filename.endswith(".md"):
        md_path = os.path.join(docs_dir, filename)
        with open(md_path, 'r', encoding='utf-8') as f:
            text = f.read()
        
        # extensions = fenced_code for ``` blocks, tables for markdown tables
        html_content = markdown.markdown(text, extensions=['fenced_code', 'tables'])
        
        final_html = html_template.format(title=filename.replace('.md', ''), content=html_content)
        
        html_path = os.path.join(docs_dir, filename.replace('.md', '.html'))
        with open(html_path, 'w', encoding='utf-8') as f:
            f.write(final_html)
        print(f"Converted {filename} to HTML.")
        count += 1

print(f"Successfully converted {count} files.")
