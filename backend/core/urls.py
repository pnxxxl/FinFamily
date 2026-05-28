from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/users/", include("apps.users.urls")),
    path("api/wallets/", include("apps.wallets.urls")),
    path("api/categories/", include("apps.categories.urls")),
    path("api/transactions/", include("apps.transactions.urls")),
    path("api/goals/", include("apps.goals.urls")),
    path("api/reports/", include("apps.reports.urls")),
    path("api/shared/", include("apps.shared.urls")),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
