# T001 迁出目录

## 目标
- 将仓库内的 ppt-generator 目录移动到 `/Users/admin/Project/ppt-generator`。
- 当前仓库中不再存在该目录。

## 步骤
1. 检查目标路径不存在（避免覆盖）。
2. 执行移动（源目录为仓库内的 ppt-generator 目录）。
3. 确认移动结果。

## 自动化验收检查
- 运行：
```
python - <<'PY'
from pathlib import Path
src = Path("code") / "ppt-generator"
dst = Path("/Users/admin/Project/ppt-generator")
raise SystemExit(0 if dst.is_dir() and not src.exists() else 1)
PY
```
