from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def get_students(response):
    data = {
        "message": "Hello from Django Backend!",
        "students": [
            {
                "id": 1,
                "name": "John",
                "course": "Python"
            },
            {
                "id": 2,
                "name": "Alice",
                "course": "React"
            },
            {
                "id": 3,
                "name": "David",
                "course": "Docker"
            }
        ]
    }

    return Response(data)