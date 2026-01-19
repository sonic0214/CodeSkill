# T002 清理引用

## 目标
- 删除当前仓库内对旧目录路径的引用。

## 步骤
1. 搜索旧目录路径并清理文本引用。
2. 移除所有残留引用。

## 自动化验收检查
- 运行：
```
python - <<'PY'
from pathlib import Path
pat = "code" + "/" + "ppt-generator"
root = Path(".")
for p in root.rglob("*"):
    if ".git" in p.parts:
        continue
    if p.is_file():
        try:
            if pat in p.read_text(encoding="utf-8"):
                raise SystemExit(1)
        except UnicodeDecodeError:
            continue
raise SystemExit(0)
PY
```
