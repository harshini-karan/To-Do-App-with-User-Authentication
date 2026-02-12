#!/usr/bin/env python3
"""Offline validation checks for assignment requirements.

This script is intentionally dependency-free so it can run in restricted
CI/sandbox environments where npm registry access is blocked.
"""

from __future__ import annotations

from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


def read(path: str) -> str:
    file_path = ROOT / path
    if not file_path.exists():
        raise AssertionError(f"Missing required file: {path}")
    return file_path.read_text(encoding="utf-8")


def assert_contains(path: str, pattern: str, message: str) -> None:
    text = read(path)
    if re.search(pattern, text, re.MULTILINE | re.DOTALL) is None:
        raise AssertionError(f"{message} ({path})")


def run() -> None:
    # Authentication flow checks
    assert_contains(
        "src/context/AuthContext.tsx",
        r"const register = async",
        "Register function is required",
    )
    assert_contains(
        "src/context/AuthContext.tsx",
        r"const login = async",
        "Login function is required",
    )
    assert_contains(
        "src/context/AuthContext.tsx",
        r"const logout = async",
        "Logout function is required",
    )

    # Task requirements checks
    assert_contains(
        "src/types/models.ts",
        r"interface Task",
        "Task interface is required",
    )
    for field in ["title", "description", "createdAt", "dueAt", "priority", "completed"]:
        assert_contains(
            "src/types/models.ts",
            rf"\b{field}:",
            f"Task field '{field}' is required",
        )

    assert_contains(
        "src/context/TaskContext.tsx",
        r"const addTask = async",
        "addTask function is required",
    )
    assert_contains(
        "src/context/TaskContext.tsx",
        r"const toggleTask = async",
        "toggleTask function is required",
    )
    assert_contains(
        "src/context/TaskContext.tsx",
        r"const deleteTask = async",
        "deleteTask function is required",
    )

    # UI and persistence checks
    assert_contains(
        "src/components/TaskForm.tsx",
        r"Deadline",
        "Task form must include deadline input",
    )
    assert_contains(
        "src/components/TaskForm.tsx",
        r"priority",
        "Task form must include priority control",
    )
    assert_contains(
        "src/utils/storage.ts",
        r"AsyncStorage",
        "Storage utility must use AsyncStorage",
    )

    # Sort algorithm presence (bonus requirement implemented in project)
    assert_contains(
        "src/context/TaskContext.tsx",
        r"rankTasks",
        "Task ranking algorithm must exist",
    )

    print("PASS: Offline assignment validation checks succeeded.")


if __name__ == "__main__":
    try:
        run()
    except AssertionError as exc:
        print(f"FAIL: {exc}")
        sys.exit(1)
