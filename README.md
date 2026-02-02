# BNB-service

## Autorzy
- **Jakub Jaszcz** (177087)  
- **Karol Malinowski** (177126)

## 1. Wprowadzenie

### Opis projektu
System **BNB-service** stanowi aplikację webową umożliwiającą przeglądanie, filtrowanie oraz rezerwację lokali mieszkalnych w czasie rzeczywistym.

### Cel aplikacji
Celem projektu jest zapewnienie użytkownikom intuicyjnego interfejsu do:
- wyszukiwania zakwaterowania,
- filtrowania ofert,
- rezerwowania dostępnych terminów,
- automatycznego obliczania kosztów pobytu.

### Kluczowe funkcje
- wybór zakresu dat,
- filtrowanie ofert według liczby gości,
- blokowanie niedostępnych terminów,
- automatyczne przeliczanie kosztów,
- obsługa procesów zameldowania.


## 2. Wykorzystane technologie

### Frontend / Backend
- **Next.js** `16.0.4`
- **React** `19.2.0`

### Baza danych
- **PostgreSQL** `15-alpine`

### ORM
- **Prisma** `5.19.1`

### Stylizacja
- **Tailwind CSS** `4`

### Konteneryzacja
- **Docker**
- **Docker Compose**

### Biblioteki pomocnicze
- `lucide-react` – ikony
- `react-datepicker` – obsługa kalendarza
- `date-fns` – operacje na datach

## 3. Przygotowanie projektu

### Wymagania wstępne
- **Node.js** ≥ `20.x`
- **Docker** ≥ `24.0`
- Wolne porty:
  - `3000` – aplikacja
  - `3005` – baza danych

---

## 4. Instalacja i uruchomienie

### Krok 1: Konfiguracja środowiska
W katalogu głównym projektu należy utworzyć plik `.env`:

```env
DATABASE_URL="postgresql://postgres:haslo!@db:5432/Bnb_service?schema=public"
```

### Krok 2: Uruchomienie projektu z seedowaniem

Projekt korzysta z **Docker Compose**, który automatycznie:
- tworzy kontener z bazą danych PostgreSQL,
- inicjalizuje bazę danych wraz z przykładowymi danymi (seed) z pliku `init.sql`,
- uruchamia aplikację Next.js.

#### Uruchomienie:
```bash
docker compose up --build
```

Podczas pierwszego uruchomienia:
- Baza danych zostanie utworzona automatycznie.
- Plik `init.sql` załaduje początkową strukturę tabel oraz **przykładowe dane** (seedowanie).
- Aplikacja będzie dostępna pod adresem: [http://localhost:3000](http://localhost:3000)

#### Zatrzymanie aplikacji:
```bash
docker compose down
```

#### Całkowite usunięcie wraz z danymi bazy:
```bash
docker compose down -v
```

> **Uwaga:** Polecenie `docker compose down -v` usuwa wolumen `db_data`, co skutkuje utratą wszystkich danych w bazie.

### Krok 3: Weryfikacja działania

Po uruchomieniu aplikacji:
1. Otwórz przeglądarkę i przejdź do [http://localhost:3000](http://localhost:3000)
2. Sprawdź dostępność przykładowych ofert mieszkań
3. Przetestuj funkcje filtrowania i rezerwacji

## 5. Kod i konfiguracja

### Zarządzanie danymi (seed)

Plik `init.sql` zawiera:
- **Definicje tabel:** `Room`, `Customers`, `Booking`, `Payment`
- **Przykładowe dane:**
  - 8 pokoi z różnymi typami (VIP, Standard, Economy, Family)
  - 6 klientów
  - 9 przykładowych rezerwacji
  - 5 płatności

Plik `init.sql` jest **automatycznie wykonywany** podczas pierwszego uruchomienia kontenera bazy danych dzięki montowaniu wolumenu w `docker-compose.yml`:

```yaml
volumes:
  - ./init.sql:/docker-entrypoint-initdb.d/init.sql
```

### Trwałość danych
Dane PostgreSQL przechowywane są w wolumenie: **db_data**.
Dzięki temu usunięcie kontenerów nie powoduje utraty zapisanych danych.

### Porty
- **Aplikacja:** port `3000` (dostępna w przeglądarce)
- **Baza danych:** port `3005` (mapowany z wewnętrznego `5432`) 


## 6. Funkcjonalności

### Filtrowanie i sortowanie
- wyszukiwanie tekstowe ofert,
- filtrowanie po liczbie gości,
- sortowanie według ceny oraz ocen.

### Zarządzanie rezerwacjami
- wykorzystanie transakcji bazodanowych (`prisma.$transaction`),
- zapewnienie atomowości procesu rezerwacji,
- blokowanie konfliktowych terminów.

### Interaktywny kalendarz
- integracja z biblioteką `react-datepicker`,
- blokowanie zajętych terminów pobieranych bezpośrednio z API.

### Kalkulator kosztów
- obliczanie kosztu pobytu w czasie rzeczywistym,
- uwzględnienie liczby noclegów oraz ceny pokoju.


## 7. Struktura kodu

### Model danych
Baza danych oparta jest na następujących modelach:
- `Room`
- `Customer`
- `Booking`
- `Payment`

Modele są powiązane relacjami logicznymi, zapewniającymi spójność danych.

### Struktura katalogów

#### /app/api/ – endpointy REST API
#### /prisma/ – schema.prisma (modele i konfiguracja ORM)
#### /main – stabilna wersja kodu źródłowego


## 8. Wdrożenie

### Środowisko skonteneryzowane
- Aplikacja przystosowana do pracy w środowisku skonteneryzowanym.
- Eliminacja różnic pomiędzy systemami operacyjnymi.
- Kontenery posiadają politykę restartu: `restart: always`.

### Czyszczenie środowiska

Aby całkowicie usunąć kontenery wraz z danymi bazy danych, należy wykonać:

```bash
docker compose down -v
```
