import os, re

files_to_clean = [
    'about_experience_seralathan_archive/code.html',
    'archive_wall_seralathan_archive/code.html',
    'dev_log_seralathan_archive/code.html',
    'experience_timeline_seralathan_archive/code.html',
    'home_seralathan_archive/code.html',
    'neon_void_case_study/code.html',
    'projects_archive_seralathan_archive/code.html',
    'projects_seralathan_archive/code.html',
    'skills_capabilities_seralathan_archive/code.html'
]

for filepath in files_to_clean:
    if not os.path.exists(filepath): continue
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # regex to match <a ...>Admin</a> and <a ...>\nAdmin\n</a>
    pattern = re.compile(r'<a[^>]*href=\"[^\"]*sign_in_seralathan_admin_panel[^\"]*\"[^>]*>\s*Admin\s*</a>', re.IGNORECASE)
    new_content = pattern.sub('', content)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print(f'Cleaned {filepath}')
