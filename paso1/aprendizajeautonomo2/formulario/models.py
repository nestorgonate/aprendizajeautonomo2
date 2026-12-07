from django.db import models


class ToContact(models.Model):
    name = models.CharField("Nombre", max_length=50)
    email = models.EmailField("Email", max_length=100)
    msg = models.TextField("Mensaje")

    class Meta:
        db_table = "Contacto"
        verbose_name = "Contacto"
        verbose_name_plural = "Contactos"

    def __str__(self):
        return f"{self.name} <{self.email}>"
