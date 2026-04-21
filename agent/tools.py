# agent/tools.py — Herramientas del agente
# Generado por AgentKit

"""
Herramientas específicas para Finanhass.
Estas funciones extienden las capacidades del agente más allá de responder texto.
"""

import os
import yaml
import logging
from datetime import datetime

logger = logging.getLogger("agentkit")


def cargar_info_negocio() -> dict:
    """Carga la información del negocio desde business.yaml."""
    try:
        with open("config/business.yaml", "r", encoding="utf-8") as f:
            return yaml.safe_load(f)
    except FileNotFoundError:
        logger.error("config/business.yaml no encontrado")
        return {}


def obtener_horario() -> dict:
    """Retorna el horario de atención del negocio."""
    info = cargar_info_negocio()
    return {
        "horario": info.get("negocio", {}).get("horario", "No disponible"),
        "esta_abierto": True,
    }


def buscar_en_knowledge(consulta: str) -> str:
    """
    Busca información relevante en los archivos de /knowledge.
    Retorna el contenido más relevante encontrado.
    """
    resultados = []
    knowledge_dir = "knowledge"

    if not os.path.exists(knowledge_dir):
        return "No hay archivos de conocimiento disponibles."

    for archivo in os.listdir(knowledge_dir):
        ruta = os.path.join(knowledge_dir, archivo)
        if archivo.startswith(".") or not os.path.isfile(ruta):
            continue
        try:
            with open(ruta, "r", encoding="utf-8") as f:
                contenido = f.read()
                if consulta.lower() in contenido.lower():
                    resultados.append(f"[{archivo}]: {contenido[:500]}")
        except (UnicodeDecodeError, IOError):
            continue

    if resultados:
        return "\n---\n".join(resultados)
    return "No encontré información específica sobre eso en mis archivos."


# ════════════════════════════════════════════════════════════
# Herramientas específicas para Finanhass
# ════════════════════════════════════════════════════════════

def obtener_info_finanhass() -> str:
    """Retorna información clave sobre Finanhass."""
    info = cargar_info_negocio()
    negocio = info.get("negocio", {})
    return f"""
    Nombre: {negocio.get('nombre', 'Finanhass')}
    Descripción: {negocio.get('descripcion', 'Ecosistema digital para financiar el campo colombiano')}
    Horario: {negocio.get('horario', '7AM a 5PM Bogotá')}
    Sector: {info.get('metadata', {}).get('sector', 'Agroindustria - Aguacate Hass')}
    Región: {info.get('metadata', {}).get('region', 'Colombia')}
    """.strip()


def registrar_lead(telefono: str, nombre: str, ubicacion: str, hectareas: str = "No especificada") -> dict:
    """
    Registra un nuevo lead de productor.
    En una versión completa, esto se guardaría en una base de datos CRM.
    """
    return {
        "estado": "registrado",
        "fecha": datetime.now().isoformat(),
        "telefono": telefono,
        "nombre": nombre,
        "ubicacion": ubicacion,
        "hectareas": hectareas,
        "mensaje": f"Lead '{nombre}' registrado exitosamente. Nuestro equipo de especialistas te contactará pronto."
    }


def tomar_solicitud_financiamiento(telefono: str, monto: str, plazo: str = "No especificado") -> dict:
    """
    Toma una solicitud de financiamiento.
    En producción, esto se integraría con un sistema CRM/ERP.
    """
    return {
        "estado": "recibido",
        "fecha": datetime.now().isoformat(),
        "telefono": telefono,
        "monto_solicitado": monto,
        "plazo_solicitado": plazo,
        "proximo_paso": "Un especialista de Finanhass revisará tu solicitud y se comunicará contigo en las próximas 24 horas."
    }


def calificar_productor(experiencia: str, hectareas: str, ubicacion: str) -> dict:
    """
    Evalúa si un productor califica para financiamiento.
    Retorna recomendaciones basadas en perfil.
    """
    califica = True
    razones = []

    if experiencia == "Sin experiencia":
        califica = False
        razones.append("Requiere experiencia mínima en cultivo")

    if hectareas == "Menos de 1":
        razones.append("Consideramos pequeños productores con al menos 1 hectárea")

    return {
        "califica": califica,
        "evaluacion": razones if razones else ["Perfil promisorio para financiamiento"],
        "recomendacion": "Te conectaremos con un especialista para detallar opciones" if califica else "Te podemos ofrecer asesoramiento antes de solicitar financiamiento"
    }


def crear_ticket_soporte(telefono: str, problema: str, prioridad: str = "normal") -> dict:
    """
    Crea un ticket de soporte post-venta.
    En producción se integraría con un sistema de tickets real.
    """
    return {
        "ticket_id": f"TK-{datetime.now().strftime('%Y%m%d%H%M%S')}",
        "estado": "abierto",
        "telefono": telefono,
        "problema": problema,
        "prioridad": prioridad,
        "fecha_creacion": datetime.now().isoformat(),
        "mensaje": "Tu caso ha sido registrado. Un miembro del equipo de soporte se comunicará contigo pronto."
    }
