import os

for root, _, files in os.walk('app'):
    for file in files:
        if file.endswith('.tsx'):
            path = os.path.join(root, file)
            with open(path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            content = content.replace('checked=""', 'defaultChecked')
            content = content.replace('checked=', 'defaultChecked=')

            with open(path, 'w', encoding='utf-8') as f:
                f.write(content)
print('Fixed checked attributes')
