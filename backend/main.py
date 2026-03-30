import os
import io
import uuid
import shutil
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors as rl_colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm, cm
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.pdfgen import canvas

app = FastAPI(title="BrandBoard API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

PALETTES = {
    "modern": {
        "primary": "#2D3748",
        "secondary": ["#4A5568", "#718096"],
        "accent": ["#63B3ED", "#90CDF4"],
    },
    "luxury": {
        "primary": "#1A1A2E",
        "secondary": ["#16213E", "#0F3460"],
        "accent": ["#C9A84C", "#E2C275"],
    },
    "playful": {
        "primary": "#FF6B9D",
        "secondary": ["#FF8E53", "#FFD93D"],
        "accent": ["#6BCB77", "#4D96FF"],
    },
    "minimal": {
        "primary": "#333333",
        "secondary": ["#666666", "#999999"],
        "accent": ["#E8E8E8", "#F5F5F5"],
    },
}

FONT_PAIRS = {
    "modern": {"heading": "Inter", "body": "Inter"},
    "luxury": {"heading": "Playfair Display", "body": "Cormorant Garamond"},
    "playful": {"heading": "Poppins", "body": "Nunito"},
    "minimal": {"heading": "DM Sans", "body": "DM Sans"},
}

FONT_HIERARCHY = [
    {"name": "Heading 1", "size": "48px / 3rem", "weight": "700"},
    {"name": "Heading 2", "size": "32px / 2rem", "weight": "600"},
    {"name": "Heading 3", "size": "24px / 1.5rem", "weight": "600"},
    {"name": "Body", "size": "16px / 1rem", "weight": "400"},
    {"name": "Caption", "size": "12px / 0.75rem", "weight": "400"},
]

BRAND_RULES = {
    "modern": {
        "tone": "Professional, clear, and forward-thinking. Communicate with confidence and precision.",
        "voice": "Direct, informative, and authoritative without being cold.",
        "guidelines": [
            "Use clean, geometric layouts with ample white space.",
            "Maintain consistent grid alignment across all materials.",
            "Limit color usage to the defined palette only.",
            "Typography should be clean and highly legible.",
        ],
        "dos": [
            "Use bold headlines with concise copy.",
            "Maintain consistent spacing and alignment.",
            "Use photography that is clean, bright, and contemporary.",
            "Lead with data and results in communications.",
        ],
        "donts": [
            "Do not use decorative or script fonts.",
            "Avoid cluttered layouts or excessive visual elements.",
            "Do not use low-resolution images.",
            "Avoid overly casual or colloquial language.",
        ],
    },
    "luxury": {
        "tone": "Refined, exclusive, and aspirational. Every word should feel considered and intentional.",
        "voice": "Sophisticated, understated, and elegant with a sense of heritage.",
        "guidelines": [
            "Generous white space is essential to convey luxury.",
            "Gold accent colors should be used sparingly for maximum impact.",
            "Typography must be set with careful attention to kerning and leading.",
            "Photography should be high-end, editorial, and cinematic.",
        ],
        "dos": [
            "Use premium paper stock and finishes for print materials.",
            "Apply gold or metallic accents as highlights, not dominant elements.",
            "Write in complete, well-crafted sentences.",
            "Use storytelling to create emotional connection.",
        ],
        "donts": [
            "Do not use bright, saturated colors outside the defined palette.",
            "Avoid discounts or promotional language.",
            "Do not crowd layouts with excessive content.",
            "Avoid informal abbreviations or slang.",
        ],
    },
    "playful": {
        "tone": "Fun, energetic, and approachable. Create joy and excitement in every interaction.",
        "voice": "Friendly, enthusiastic, and conversational with a sense of humor.",
        "guidelines": [
            "Colors can be used boldly and in combination.",
            "Rounded shapes and organic forms reflect the brand personality.",
            "Typography can be expressive but must remain legible.",
            "Illustrations and animations add personality.",
        ],
        "dos": [
            "Use vibrant colors with confidence.",
            "Write in a warm, conversational tone.",
            "Use inclusive and welcoming language.",
            "Embrace whitespace mixed with energetic visual moments.",
        ],
        "donts": [
            "Do not use formal or corporate language.",
            "Avoid dark, muted color combinations.",
            "Do not use overly complex layouts.",
            "Avoid imagery that feels staged or inauthentic.",
        ],
    },
    "minimal": {
        "tone": "Calm, purposeful, and honest. Let clarity and simplicity speak for themselves.",
        "voice": "Quiet confidence, straightforward, and thoughtful.",
        "guidelines": [
            "Whitespace is a design element, not empty space.",
            "Every element must have a reason to exist.",
            "Typography carries most of the visual weight.",
            "Color is used as an accent, not a dominant feature.",
        ],
        "dos": [
            "Strip back to essential elements only.",
            "Use a limited, carefully chosen color palette.",
            "Let typography and spacing do the heavy lifting.",
            "Choose quality over quantity in all content.",
        ],
        "donts": [
            "Do not add decorative elements without purpose.",
            "Avoid visual clutter of any kind.",
            "Do not use more than two font families.",
            "Avoid loud or attention-seeking design choices.",
        ],
    },
}

TEMPLATES = {
    "modern": ["Clean Corporate", "Tech Startup", "Agency Portfolio"],
    "luxury": ["Premium Brand", "Haute Couture", "Fine Dining"],
    "playful": ["Lifestyle Brand", "Youth Culture", "Creative Studio"],
    "minimal": ["Editorial", "Architecture", "Wellness"],
}


class BrandRequest(BaseModel):
    company_name: str
    industry: str
    style: str


class ExportRequest(BaseModel):
    company_name: str
    industry: str
    style: str
    colors: dict
    fonts: dict
    rules: dict


@app.get("/")
def root():
    return {"message": "BrandBoard API", "version": "1.0.0"}


@app.post("/generate-brand")
def generate_brand(request: BrandRequest):
    style = request.style.lower() if request.style.lower() in PALETTES else "modern"

    palette = PALETTES[style]
    fonts = FONT_PAIRS[style]
    rules = BRAND_RULES[style]
    templates = TEMPLATES[style]

    return {
        "colors": {
            "primary": palette["primary"],
            "secondary": palette["secondary"],
            "accent": palette["accent"],
        },
        "fonts": {
            "heading": fonts["heading"],
            "body": fonts["body"],
            "hierarchy": FONT_HIERARCHY,
        },
        "rules": {
            "tone": rules["tone"],
            "voice": rules["voice"],
            "guidelines": rules["guidelines"],
            "dos": rules["dos"],
            "donts": rules["donts"],
        },
        "templates": templates,
        "meta": {
            "company_name": request.company_name,
            "industry": request.industry,
            "style": style,
        },
    }


@app.post("/upload-logo")
async def upload_logo(file: UploadFile = File(...)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")

    file_ext = Path(file.filename).suffix if file.filename else ".png"
    unique_name = f"{uuid.uuid4()}{file_ext}"
    file_path = UPLOAD_DIR / unique_name

    contents = await file.read()
    try:
        img = Image.open(io.BytesIO(contents))
        img.verify()
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid image file.")

    with open(file_path, "wb") as f:
        f.write(contents)

    return {"logo_url": f"/uploads/{unique_name}", "filename": unique_name}


def hex_to_rgb_tuple(hex_color: str):
    hex_color = hex_color.lstrip("#")
    return tuple(int(hex_color[i : i + 2], 16) / 255.0 for i in (0, 2, 4))


@app.post("/export-pdf")
def export_pdf(request: ExportRequest):
    style = request.style.lower() if request.style.lower() in PALETTES else "modern"
    colors_data = request.colors
    fonts_data = request.fonts
    rules_data = request.rules
    company_name = request.company_name

    pdf_filename = f"{uuid.uuid4()}.pdf"
    pdf_path = UPLOAD_DIR / pdf_filename

    primary_hex = colors_data.get("primary", "#2D3748")
    primary_rgb = hex_to_rgb_tuple(primary_hex)
    primary_color = rl_colors.Color(*primary_rgb)

    accent_list = colors_data.get("accent", ["#63B3ED", "#90CDF4"])
    accent_hex = accent_list[0] if accent_list else "#63B3ED"
    accent_rgb = hex_to_rgb_tuple(accent_hex)
    accent_color = rl_colors.Color(*accent_rgb)

    doc = SimpleDocTemplate(
        str(pdf_path),
        pagesize=A4,
        rightMargin=2 * cm,
        leftMargin=2 * cm,
        topMargin=2 * cm,
        bottomMargin=2 * cm,
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        "TitleStyle",
        parent=styles["Title"],
        fontSize=36,
        textColor=primary_color,
        spaceAfter=6,
        alignment=TA_CENTER,
        fontName="Helvetica-Bold",
    )
    subtitle_style = ParagraphStyle(
        "SubtitleStyle",
        parent=styles["Normal"],
        fontSize=14,
        textColor=rl_colors.Color(0.4, 0.4, 0.4),
        spaceAfter=4,
        alignment=TA_CENTER,
        fontName="Helvetica",
    )
    section_heading_style = ParagraphStyle(
        "SectionHeading",
        parent=styles["Heading1"],
        fontSize=20,
        textColor=primary_color,
        spaceBefore=16,
        spaceAfter=8,
        fontName="Helvetica-Bold",
    )
    body_style = ParagraphStyle(
        "BodyStyle",
        parent=styles["Normal"],
        fontSize=10,
        textColor=rl_colors.Color(0.2, 0.2, 0.2),
        spaceAfter=4,
        leading=16,
        fontName="Helvetica",
    )
    label_style = ParagraphStyle(
        "LabelStyle",
        parent=styles["Normal"],
        fontSize=9,
        textColor=rl_colors.Color(0.4, 0.4, 0.4),
        fontName="Helvetica-Oblique",
    )

    story = []

    # Cover page
    story.append(Spacer(1, 3 * cm))
    story.append(Paragraph("Brand Guide", title_style))
    story.append(Spacer(1, 0.5 * cm))
    story.append(Paragraph(company_name, ParagraphStyle(
        "CompanyName",
        parent=styles["Normal"],
        fontSize=28,
        textColor=accent_color,
        alignment=TA_CENTER,
        fontName="Helvetica-Bold",
    )))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph(
        f"Industry: {request.industry} &nbsp; | &nbsp; Style: {style.capitalize()}",
        subtitle_style,
    ))
    story.append(Spacer(1, 1 * cm))
    story.append(HRFlowable(width="100%", thickness=1, color=accent_color))
    story.append(Spacer(1, 2 * cm))

    story.append(Paragraph(
        "This brand guide defines the visual and verbal identity of your brand. "
        "Follow these guidelines to maintain consistency across all touchpoints.",
        body_style,
    ))

    story.append(Spacer(1, 2 * cm))

    # Colors section
    story.append(HRFlowable(width="100%", thickness=1, color=rl_colors.Color(0.9, 0.9, 0.9)))
    story.append(Paragraph("Color Palette", section_heading_style))

    all_colors = [
        ("Primary", primary_hex),
        ("Secondary 1", colors_data.get("secondary", ["#4A5568"])[0]),
        ("Secondary 2", colors_data.get("secondary", ["#4A5568", "#718096"])[1] if len(colors_data.get("secondary", [])) > 1 else "#718096"),
        ("Accent 1", accent_hex),
        ("Accent 2", accent_list[1] if len(accent_list) > 1 else "#90CDF4"),
    ]

    color_table_data = []
    row = []
    for i, (name, hex_val) in enumerate(all_colors):
        rgb = hex_to_rgb_tuple(hex_val)
        cell_color = rl_colors.Color(*rgb)
        swatch = Table(
            [[""]],
            colWidths=[3 * cm],
            rowHeights=[1.5 * cm],
        )
        swatch.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, -1), cell_color),
            ("BOX", (0, 0), (-1, -1), 0.5, rl_colors.Color(0.8, 0.8, 0.8)),
        ]))
        label = Paragraph(f"<b>{name}</b><br/>{hex_val.upper()}", label_style)
        row.append([swatch, label])
        if len(row) == 3 or i == len(all_colors) - 1:
            while len(row) < 3:
                row.append(["", ""])
            color_table_data.append([cell for pair in row for cell in pair])
            row = []

    if color_table_data:
        col_widths = [3 * cm, 3 * cm] * 3
        color_table = Table(color_table_data, colWidths=col_widths)
        color_table.setStyle(TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("TOPPADDING", (0, 0), (-1, -1), 6),
            ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ]))
        story.append(color_table)

    story.append(Spacer(1, 1 * cm))

    # Typography section
    story.append(HRFlowable(width="100%", thickness=1, color=rl_colors.Color(0.9, 0.9, 0.9)))
    story.append(Paragraph("Typography", section_heading_style))
    story.append(Paragraph(
        f"<b>Heading Font:</b> {fonts_data.get('heading', 'Inter')} &nbsp;&nbsp; "
        f"<b>Body Font:</b> {fonts_data.get('body', 'Inter')}",
        body_style,
    ))
    story.append(Spacer(1, 0.5 * cm))

    hierarchy = fonts_data.get("hierarchy", FONT_HIERARCHY)
    type_table_data = [["Style", "Size", "Weight"]]
    for item in hierarchy:
        type_table_data.append([item["name"], item["size"], item["weight"]])

    type_table = Table(type_table_data, colWidths=[6 * cm, 6 * cm, 5 * cm])
    type_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), primary_color),
        ("TEXTCOLOR", (0, 0), (-1, 0), rl_colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("FONTSIZE", (0, 0), (-1, 0), 10),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [rl_colors.Color(0.97, 0.97, 0.97), rl_colors.white]),
        ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
        ("FONTSIZE", (0, 1), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("BOX", (0, 0), (-1, -1), 0.5, rl_colors.Color(0.85, 0.85, 0.85)),
        ("INNERGRID", (0, 0), (-1, -1), 0.25, rl_colors.Color(0.9, 0.9, 0.9)),
    ]))
    story.append(type_table)

    story.append(Spacer(1, 1 * cm))

    # Brand rules section
    story.append(HRFlowable(width="100%", thickness=1, color=rl_colors.Color(0.9, 0.9, 0.9)))
    story.append(Paragraph("Brand Voice and Rules", section_heading_style))

    tone = rules_data.get("tone", "")
    voice = rules_data.get("voice", "")
    if tone:
        story.append(Paragraph(f"<b>Tone of Voice:</b> {tone}", body_style))
    if voice:
        story.append(Paragraph(f"<b>Brand Voice:</b> {voice}", body_style))

    story.append(Spacer(1, 0.5 * cm))
    story.append(Paragraph("<b>Guidelines</b>", body_style))
    for item in rules_data.get("guidelines", []):
        story.append(Paragraph(f"- {item}", body_style))

    story.append(Spacer(1, 0.5 * cm))
    story.append(Paragraph("<b>Do's</b>", ParagraphStyle(
        "DoStyle", parent=body_style, textColor=rl_colors.Color(0.1, 0.5, 0.2)
    )))
    for item in rules_data.get("dos", []):
        story.append(Paragraph(f"+ {item}", body_style))

    story.append(Spacer(1, 0.5 * cm))
    story.append(Paragraph("<b>Don'ts</b>", ParagraphStyle(
        "DontStyle", parent=body_style, textColor=rl_colors.Color(0.7, 0.1, 0.1)
    )))
    for item in rules_data.get("donts", []):
        story.append(Paragraph(f"- {item}", body_style))

    story.append(Spacer(1, 2 * cm))
    story.append(HRFlowable(width="100%", thickness=1, color=rl_colors.Color(0.9, 0.9, 0.9)))
    story.append(Spacer(1, 0.3 * cm))
    story.append(Paragraph(
        f"Generated by BrandBoard | {company_name} Brand Guide",
        ParagraphStyle("Footer", parent=styles["Normal"], fontSize=8,
                       textColor=rl_colors.Color(0.6, 0.6, 0.6), alignment=TA_CENTER),
    ))

    doc.build(story)

    return FileResponse(
        path=str(pdf_path),
        media_type="application/pdf",
        filename=f"{company_name.replace(' ', '_')}_brand_guide.pdf",
    )
