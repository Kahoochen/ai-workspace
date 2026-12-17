#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
小野 · 内容工作台（本地小工具）

启动:  python server.py
然后浏览器打开: http://127.0.0.1:8955

功能:
  - 看项目文件（brief / 母题 / 选题 / 文案 / 审校…）
  - 直接和「反重力」（Antigravity CLI / Gemini）对话
  - 对话时会自动把项目资料和规则带上
  - 聊天记录存在同目录 chat.json
"""
import json
import os
import subprocess
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.dirname(HERE)                    # ai-workspace/projects/越南珠宝号
WORKSPACE = os.path.dirname(os.path.dirname(PROJECT))  # ai-workspace
AGY = r"C:\Users\Mayn\AppData\Local\agy\bin\agy.exe"
MODEL = "gemini-4-neon-high"
CHAT_FILE = os.path.join(HERE, "chat.json")
INDEX_HTML = os.path.join(HERE, "index.html")
PORT = int(os.environ.get("PORT", "8955"))

LOCK = threading.Lock()   # 一次只跑一个 agy 调用


def load_chat():
    try:
        with open(CHAT_FILE, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return {"messages": []}


def save_chat(data):
    with open(CHAT_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def list_files():
    out = []
    for fn in sorted(os.listdir(PROJECT)):
        p = os.path.join(PROJECT, fn)
        if os.path.isfile(p) and fn.lower().endswith((".md", ".txt", ".json")):
            st = os.stat(p)
            out.append({
                "name": fn,
                "size": st.st_size,
                "mtime": time.strftime("%m-%d %H:%M", time.localtime(st.st_mtime)),
            })
    return out


def build_prompt(message, messages):
    """把项目资料/规则 + 最近对话一起带给 agy。"""
    intro = f"""你是「反重力」。你是「Tiểu Dạ Bím Tóc（小野）」越南 TikTok 翡翠账号的选题 + 文案负责人。
DSH 负责母题与事实；你负责把母题变成选题和口播文案；用户拍板。

工作区：{WORKSPACE}
项目目录：{PROJECT}

请先读这些文件（用你的文件读取工具）：
- {PROJECT}\\brief.md
- {PROJECT}\\运营计划.md
- {PROJECT}\\母题库.md
- {PROJECT}\\专业线母题.md
- {PROJECT}\\选题库.md
- {PROJECT}\\prompt-反重力-选题文案.md
- {WORKSPACE}\\prompts\\风格包-口语.md
- 要改某版文案时，读对应的 文案-*.md

规则都在这些文件里。记住其中最硬的几条：
- 选题 = 一句能引发无数人好奇的问题，或一个观点
- 开头先说现象；句式不固定；不要全是「你有没有发现」
- 寓教于乐；话题所有人关心，不只珠宝翡翠
- 中段人性/社会/心理 + 翡翠硬知识（种水色工、A/B/C、产地、价格）
- 小野不出镜；口播是小野音色
- 结尾对消费者说话，不是对商家/同行；不总结，留争议点
- 不编数据、案例、标准、个人经历

用户会在下面直接跟你说话。"""
    history = []
    for m in messages[-6:]:
        role = "用户" if m.get("role") == "user" else "反重力"
        content = (m.get("content") or "")[:3000]
        history.append(f"{role}：{content}")
    hist_txt = "\n\n".join(history)
    return (
        intro
        + ("\n\n【最近的对话】\n" + hist_txt if hist_txt else "")
        + "\n\n【用户这一句】\n" + message
    )


def call_agy(prompt):
    if not os.path.exists(AGY):
        return None, "找不到 agy.exe：" + AGY
    try:
        r = subprocess.run(
            [AGY, "--print", prompt, "--model", MODEL,
             "--add-dir", PROJECT, "--add-dir", WORKSPACE],
            cwd=WORKSPACE, capture_output=True, text=True,
            encoding="utf-8", errors="replace", timeout=420,
        )
        out = (r.stdout or "").strip()
        err = (r.stderr or "").strip()
        if r.returncode != 0:
            return None, "agy 退出码 %s\n%s\n%s" % (r.returncode, out[-2000:], err[-2000:])
        if not out:
            return None, "agy 没有返回内容。\n" + err[-2000:]
        return out, None
    except subprocess.TimeoutExpired:
        return None, "超时（420 秒）"
    except Exception as e:
        return None, str(e)


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        sys.stderr.write("%s - %s\n" % (self.address_string(), fmt % args))

    def _send(self, code, body, ctype="application/json; charset=utf-8"):
        if isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        u = urlparse(self.path)
        if u.path in ("/", "/index.html"):
            try:
                with open(INDEX_HTML, "rb") as f:
                    self._send(200, f.read(), "text/html; charset=utf-8")
            except Exception as e:
                self._send(500, str(e), "text/plain; charset=utf-8")
            return
        if u.path == "/api/files":
            self._send(200, json.dumps(list_files(), ensure_ascii=False))
            return
        if u.path == "/api/file":
            name = (parse_qs(u.query).get("name") or [""])[0]
            if not name or "/" in name or "\\" in name or ".." in name:
                self._send(400, json.dumps({"error": "bad name"}))
                return
            p = os.path.join(PROJECT, name)
            if not os.path.isfile(p):
                self._send(404, json.dumps({"error": "not found"}))
                return
            with open(p, encoding="utf-8", errors="replace") as f:
                self._send(200, json.dumps({"name": name, "content": f.read()}, ensure_ascii=False))
            return
        if u.path == "/api/chat":
            self._send(200, json.dumps(load_chat(), ensure_ascii=False))
            return
        self._send(404, "not found", "text/plain; charset=utf-8")

    def do_POST(self):
        u = urlparse(self.path)
        n = int(self.headers.get("Content-Length") or 0)
        raw = self.rfile.read(n) if n else b"{}"
        try:
            data = json.loads(raw.decode("utf-8"))
        except Exception:
            data = {}

        if u.path == "/api/chat":
            message = (data.get("message") or "").strip()
            if not message:
                self._send(400, json.dumps({"error": "empty message"}))
                return
            with LOCK:
                chat = load_chat()
                messages = chat["messages"]
                prompt = build_prompt(message, messages)
                reply, err = call_agy(prompt)
                if reply is None:
                    self._send(200, json.dumps({"ok": False, "error": err}, ensure_ascii=False))
                    return
                now = time.strftime("%H:%M:%S")
                messages.append({"role": "user", "content": message, "ts": now})
                messages.append({"role": "assistant", "content": reply, "ts": now})
                chat["messages"] = messages
                save_chat(chat)
            self._send(200, json.dumps({"ok": True, "reply": reply}, ensure_ascii=False))
            return

        if u.path == "/api/chat/reset":
            with LOCK:
                save_chat({"messages": []})
            self._send(200, json.dumps({"ok": True}))
            return

        self._send(404, "not found", "text/plain; charset=utf-8")


def main():
    for p in (PROJECT, WORKSPACE):
        if not os.path.isdir(p):
            print("missing dir:", p)
            return 1
    print("内容工作台: http://127.0.0.1:%d" % PORT)
    print("项目目录:", PROJECT)
    print("模型:", MODEL)
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()


if __name__ == "__main__":
    sys.exit(main() or 0)
