import os
from pathlib import Path
from PIL import Image

BASE = Path(r"F:\Проекты\Фруктомания\assets\photos")
CLEAN = BASE / "clean"
CLEAN.mkdir(parents=True, exist_ok=True)

# Скриншоты сторис WhatsApp (примерно 720x1600 или 1080x2400) имеют сверху ~14% (шапка с именем)
# и снизу ~14% (панель "Ответить" и кнопки Android).
# Для strawberry-huayu.jpg и других горизонтальных/вертикальных фото проверяем черные поля автодетектом.

def trim_black_and_ui(img: Image.Image, top_ui_ratio=0.135, bot_ui_ratio=0.145) -> Image.Image:
    w, h = img.size
    # Сначала отрежем UI сторис сверху и снизу
    top = int(h * top_ui_ratio)
    bot = int(h * (1.0 - bot_ui_ratio))
    cropped = img.crop((0, top, w, bot))

    # Если фото было горизонтальным в вертикальном скриншоте (как клубника), уберём чёрные полосы сверху/снизу
    rgb = cropped.convert("RGB")
    cw, ch = rgb.size
    px = rgb.load()

    def row_brightness(y):
        step = max(1, cw // 40)
        total = 0
        cnt = 0
        for x in range(0, cw, step):
            r, g, b = px[x, y]
            total += (r + g + b)
            cnt += 3
        return total / cnt

    y0 = 0
    while y0 < ch // 2 and row_brightness(y0) < 14:
        y0 += 2
    y1 = ch - 1
    while y1 > ch // 2 and row_brightness(y1) < 14:
        y1 -= 2

    if y1 - y0 > ch * 0.25:
        cropped = cropped.crop((0, y0, cw, y1 + 1))

    return cropped

targets = [
    ("blueberry-jumbo.jpg", 0.135, 0.145),
    ("strawberry-huayu.jpg", 0.12, 0.14),
    ("raspberry-driscolls.jpg", 0.135, 0.145),
    ("pomegranate-hermes.jpg", 0.135, 0.145),
    ("mandarins-sweet.jpg", 0.135, 0.145),
    ("calamondin-mango.jpg", 0.135, 0.145),
    ("black-grape-exotic.jpg", 0.135, 0.145),
    ("grape-sapphire.jpg", 0.085, 0.145),
]

for name, t_r, b_r in targets:
    src = BASE / name
    if not src.exists():
        print(f"MISSING: {src}")
        continue
    im = Image.open(src)
    out = trim_black_and_ui(im, t_r, b_r)
    out.save(CLEAN / name, quality=94)
    print(f"CLEANED {name}: {im.size} -> {out.size}")

# Кроп логотипа и голубики с оригинальной визитки
card = BASE / "card-fruktomania.jpg"
if card.exists():
    im_c = Image.open(card)
    cw, ch = im_c.size
    # На визитке в руке логотип занимает центральную часть по ширине и ~30%-62% по высоте
    logo_crop = im_c.crop((0, int(ch * 0.29), int(cw * 0.96), int(ch * 0.67)))
    logo_crop.save(CLEAN / "logo-card-crop.jpg", quality=95)
    print(f"CROPPED logo-card-crop.jpg: {logo_crop.size}")
