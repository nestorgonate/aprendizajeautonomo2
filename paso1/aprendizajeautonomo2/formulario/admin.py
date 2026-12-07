from django.contrib import admin

from .models import ToContact


@admin.register(ToContact)
class ToContactAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "fecha")
