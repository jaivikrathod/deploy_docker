
# # Use Python as the base image
# FROM python:3.12-slim

# # Set working directory inside the container
# WORKDIR /app

# # Copy requirements file
# COPY requirements.txt .

# # Install Python dependencies
# RUN pip install --no-cache-dir -r requirements.txt

# # Copy the Django project into the container
# COPY . .

# # Expose Django's port
# EXPOSE 8000

# # Start Django development server
# CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]


############################


FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]s