"""Arma el JSON de la tarjeta (Adaptive Card) que espera el webhook de Workflows de Teams.

Lee ESTADO, TITULO, HECHOS y BOTONES de las variables de entorno y escribe el JSON en stdout.
"""

import json
import os

COLORES = {"aprobacion": "Warning", "publicado": "Good", "fallo": "Attention", "nuevo": "Accent"}


def lineas(nombre):
    return [l.strip() for l in os.environ.get(nombre, "").splitlines() if l.strip()]


def partir(linea, separador):
    clave, _, valor = linea.partition(separador)
    return clave.strip(), valor.strip()


hechos = [{"title": c, "value": v or "—"} for c, v in (partir(l, "=") for l in lineas("HECHOS"))]
botones = [
    {"type": "Action.OpenUrl", "title": t, "url": u}
    for t, u in (partir(l, "|") for l in lineas("BOTONES"))
    if u.startswith("https://")
]

cuerpo = [
    {
        "type": "TextBlock",
        "text": os.environ.get("TITULO", "Aviso de GitHub Actions"),
        "weight": "Bolder",
        "size": "Medium",
        "color": COLORES.get(os.environ.get("ESTADO", ""), "Default"),
        "wrap": True,
    }
]
if hechos:
    cuerpo.append({"type": "FactSet", "facts": hechos})

tarjeta = {
    "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
    "type": "AdaptiveCard",
    "version": "1.4",
    "body": cuerpo,
    "actions": botones,
}

print(
    json.dumps(
        {
            "type": "message",
            "attachments": [
                {
                    "contentType": "application/vnd.microsoft.card.adaptive",
                    "contentUrl": None,
                    "content": tarjeta,
                }
            ],
        },
        ensure_ascii=False,
    )
)
