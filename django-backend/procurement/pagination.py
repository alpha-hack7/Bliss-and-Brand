from rest_framework.pagination import PageNumberPagination


def paginate_queryset(request, queryset, serializer_class, context=None, page_size=3):
    paginator = PageNumberPagination()
    paginator.page_size = page_size
    page = paginator.paginate_queryset(queryset, request)
    serializer = serializer_class(page, many=True, context=context or {})

    response = paginator.get_paginated_response(serializer.data)
    response.data["current_page"] = paginator.page.number
    response.data["total_pages"] = paginator.page.paginator.num_pages
    return response
