from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread

from playwright.sync_api import sync_playwright


root = Path(__file__).resolve().parents[1]

server = ThreadingHTTPServer(
    ("127.0.0.1", 0),
    partial(SimpleHTTPRequestHandler, directory=str(root))
)

server_thread = Thread(
    target=server.serve_forever,
    daemon=True
)

server_thread.start()

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            chromium_sandbox=True
        )

        try:
            profiles = [
                (
                    "desktop",
                    {
                        "viewport": {
                            "width": 1280,
                            "height": 800
                        }
                    }
                ),
                (
                    "mobile emulado",
                    {
                        "viewport": {
                            "width": 390,
                            "height": 844
                        },
                        "has_touch": True,
                        "is_mobile": True,
                        "device_scale_factor": 2
                    }
                )
            ]

            for name, options in profiles:
                page = browser.new_page(**options)
                errors = []

                page.on(
                    "pageerror",
                    lambda error: errors.append(str(error))
                )

                try:
                    response = page.goto(
                        f"http://127.0.0.1:{server.server_port}"
                    )

                    assert response is not None
                    assert response.ok, response.status

                    page.locator("#start").click()
                    page.wait_for_timeout(1600)

                    assert int(
                        page.locator("#time").inner_text()
                    ) >= 1

                    assert "FPS " in (
                        page.locator("#diag").inner_text()
                    )

                    print(
                        name,
                        ": inicio e diagnostico OK"
                    )

                    page.locator("#pause").click()
                    paused_time = page.locator("#time").inner_text()

                    page.wait_for_timeout(1100)

                    assert (
                        page.locator("#time").inner_text()
                        == paused_time
                    )

                    page.locator("#start").click()
                    page.wait_for_timeout(1200)

                    assert int(
                        page.locator("#time").inner_text()
                    ) > int(paused_time)

                    print(
                        name,
                        ": pausa e retomada OK"
                    )

                    if options.get("has_touch"):
                        page.touchscreen.tap(100, 300)
                    else:
                        page.keyboard.down("ArrowLeft")
                        page.wait_for_timeout(300)
                        page.keyboard.up("ArrowLeft")

                    assert not errors, errors

                    print(
                        name,
                        ": evento de entrada sem excecao JS "
                        "(posicao nao verificada)"
                    )

                finally:
                    page.close()

        finally:
            browser.close()

finally:
    server.shutdown()
    server.server_close()
    server_thread.join()

print("Testes de navegador concluidos com sucesso.")
