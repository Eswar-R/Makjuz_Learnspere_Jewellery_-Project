import re
import os

def convert_html_to_jsx(html_path, out_path, component_name):
    print(f'Converting {html_path} to {out_path}')
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()

    match = re.search(r'<main.*?>', html)
    if not match:
        print(f"Could not find main tag in {html_path}")
        return

    start_idx = match.start()
    end_tag = '</main>'
    end_idx = html.find(end_tag)
    
    if end_idx == -1:
        print(f"Could not find end main tag in {html_path}")
        return

    main_content = html[start_idx:end_idx + len(end_tag)]
    
    # Simple conversion logic
    main_content = main_content.replace('class=', 'className=')
    main_content = re.sub(r'<!--(.*?)-->', r'{/* \1 */}', main_content)
    
    # Self-close img, input, br tags
    main_content = re.sub(r'<img(.*?)(?<!/)>', r'<img\1 />', main_content)
    main_content = re.sub(r'<input(.*?)(?<!/)>', r'<input\1 />', main_content)
    main_content = re.sub(r'<br(.*?)(?<!/)>', r'<br\1 />', main_content)
    main_content = re.sub(r'<hr(.*?)(?<!/)>', r'<hr\1 />', main_content)

    # Some attributes conversion
    main_content = main_content.replace('font-variation-settings:', 'fontVariationSettings:')
    main_content = main_content.replace('style="font-variation-settings: \'FILL\' 1;"', 'style={{ fontVariationSettings: "\'FILL\' 1" }}')

    page_tsx = f"""export default function {component_name}() {{
  return (
    {main_content}
  );
}}
"""
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(page_tsx)
    print(f"Converted {html_path} to {out_path}")

convert_html_to_jsx(
    r'C:\Users\ESHWAR R\.gemini\antigravity-ide\brain\35f81585-4b1d-421f-acd1-673ed7b5ba12\.system_generated\steps\120\content.md',
    'app/sales/page.tsx',
    'SalesBilling'
)
convert_html_to_jsx(
    r'C:\Users\ESHWAR R\.gemini\antigravity-ide\brain\35f81585-4b1d-421f-acd1-673ed7b5ba12\.system_generated\steps\121\content.md',
    'app/inventory/page.tsx',
    'InventoryManagement'
)
convert_html_to_jsx(
    r'C:\Users\ESHWAR R\.gemini\antigravity-ide\brain\35f81585-4b1d-421f-acd1-673ed7b5ba12\.system_generated\steps\122\content.md',
    'app/executive/page.tsx',
    'ExecutiveDashboard'
)
convert_html_to_jsx(
    r'C:\Users\ESHWAR R\.gemini\antigravity-ide\brain\35f81585-4b1d-421f-acd1-673ed7b5ba12\.system_generated\steps\123\content.md',
    'app/crm/page.tsx',
    'CustomerCRM'
)
