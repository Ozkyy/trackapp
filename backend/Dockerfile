#baza
FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .

COPY database.py .

RUN pip install -r requirements.txt

COPY main.py .
COPY models.py .
COPY security.py .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]

