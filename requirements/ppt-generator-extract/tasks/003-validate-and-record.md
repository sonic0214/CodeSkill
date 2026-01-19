# T003 校验与记录

## 目标
- 更新决策与架构记录。
- 完成最终校验并更新 status。

## 步骤
1. 在 `context/decisions.md` 增补目录迁出 ADR。
2. 在 `context/architecture.md` 更新代码目录约定描述。
3. 再次校验旧路径引用不存在。
4. 更新 `requirements/ppt-generator-extract/status.md` 阶段与任务勾选。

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
