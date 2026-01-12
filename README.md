# Bnb-service

Frontendowy serwis aplikacji rezerwacyjnej (Next.js). Odpowiada za wyświetlanie ofert, kart hoteli oraz obsługę interfejsu użytkownika.

## Wymagania

- **Docker** (Zainstalowany i uruchomiony).
- Port **3000** wolny na maszynie hosta.

## Docker: Uruchomienie bnb-service

Poniżej instrukcja jak zbudować i uruchomić ten serwis jako kontener.

### 1. Budowanie obrazu (Build)

Uruchom terminal w głównym katalogu projektu `bnb-service` i zbuduj obraz. Oflagujemy go nazwą serwisu:

```bash
docker build -t bnb-service .
```
