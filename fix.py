import os
import re

for root, _, files in os.walk('app'):
    for file in files:
        if file.endswith('.tsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # fix disabled="" -> disabled
            content = content.replace('disabled=""', 'disabled={true}')
            
            # fix style="..." -> style={{ ... }}
            # simple regex to extract style string and convert to object
            # e.g., style="text-shadow: 0 0 5px rgba(255, 45, 120, 0.5);"
            def repl_style(m):
                style_str = m.group(1)
                # primitive conversion for text-shadow
                if 'text-shadow:' in style_str:
                    val = style_str.replace('text-shadow:', '').replace(';', '').strip()
                    return f"style={{{{ textShadow: '{val}' }}}}"
                return m.group(0)
            
            content = re.sub(r'style="(.*?)"', repl_style, content)

            with open(path, 'w', encoding='utf-8') as f:
                f.write(content)
print('Fixed files')
