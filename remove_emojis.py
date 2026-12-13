import re, shutil

emoji = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\u23E9-\u23FA\uFE0F\u200D]+ ?")

for path in ["static/app.js", "static/index.html"]:
    shutil.copy(path, path + ".bak")   # backup
    with open(path, encoding="utf-8", newline="") as f:
        text = f.read()
    text, count = emoji.subn("", text)
    with open(path, "w", encoding="utf-8", newline="") as f:
        f.write(text)
    print(path, "- removed", count)