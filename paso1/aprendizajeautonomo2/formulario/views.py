from django.conf import settings
from django.contrib import messages
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.shortcuts import redirect, render

from .models import ToContact


def index(request):
    if request.method == "POST":
        data = {
            "name": request.POST.get("name", "").strip(),
            "email": request.POST.get("email", "").strip(),
            "msg": request.POST.get("msg", "").strip(),
        }

        errors = {}
        if not data["name"]:
            errors["name"] = "El nombre es obligatorio."
        elif len(data["name"]) > 50:
            errors["name"] = "Máximo 50 caracteres."
        if not data["email"]:
            errors["email"] = "El email es obligatorio."
        else:
            try:
                validate_email(data["email"])
            except ValidationError:
                errors["email"] = "Ingresa un email válido."
        if not data["msg"]:
            errors["msg"] = "El mensaje es obligatorio."

        if errors:
            return render(request, "formulario/index.html", {"data": data, "errors": errors})

        ToContact.objects.create(**data)

        # Sin SMTP: el backend "console" (MAILERS en settings) imprime el correo en la terminal.
        send_mail(
            subject="Confirmación de solicitud",
            message=f"Hola {data['name']}, recibimos tu mensaje correctamente. Gracias por contactarnos.",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[data["email"]],
            fail_silently=True,
        )

        messages.success(
            request,
            f"¡Gracias {data['name']}! Recibimos tu mensaje. "
            f"Se envió un acuse de recibido a {data['email']}.",
        )
        return redirect("index")

    return render(request, "formulario/index.html")
